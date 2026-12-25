import { randomUUID } from 'node:crypto'
import { NovelAgentError } from './store.js'
import { abortError, isAbort } from './llm.js'
import {
  applySkill,
  evaluateChapter,
  generateChapter,
  generateOutline,
  generatePlotChain,
  generateSummary,
  updateMemoryAfterChapter,
} from './ai.js'

const MAX_LOG_ENTRIES = 300

function now() {
  return new Date().toISOString()
}

function intOption(value, fallback, min, max) {
  const n = Number(value)
  return Number.isInteger(n) && n >= min && n <= max ? n : fallback
}

function snapshot(job) {
  return {
    projectId: job.projectId,
    status: job.status,
    phase: job.phase,
    totalChapters: job.totalChapters,
    completedChapters: job.completedChapters,
    currentChapter: job.currentChapter,
    startFrom: job.startFrom,
    numChapters: job.numChapters,
    targetWords: job.targetWords,
    harness: job.harness,
    model: job.model,
    lastScore: job.lastScore,
    error: job.error,
    logs: job.logs.slice(-100),
    startedAt: job.startedAt,
    updatedAt: job.updatedAt,
    finishedAt: job.finishedAt,
  }
}

export class NovelAgentWriter {
  constructor(store, llm, options = {}) {
    this.store = store
    this.llm = llm
    this.jobs = new Map()
  }

  isRunning(projectId) {
    const entry = this.jobs.get(String(projectId))
    return Boolean(entry && entry.job.status === 'running')
  }

  status(projectId) {
    const entry = this.jobs.get(String(projectId))
    return entry ? snapshot(entry.job) : null
  }

  start(projectId, options = {}) {
    const id = String(projectId || '').trim()
    if (this.isRunning(id)) throw new NovelAgentError('该项目已有生成任务正在运行，请等待完成或先停止。', 409, 'job-running')
    const project = this.store.getProject(id)
    const nextNum = project.chapters.reduce((max, item) => Math.max(max, item.chapter_num), 0) + 1
    const startFrom = intOption(options.start_from, nextNum, 1, 9999)
    const numChapters = intOption(options.num_chapters, 1, 1, 30)
    const targetWords = intOption(options.target_words, 3000, 500, 10000)
    const harness = {
      enabled: options.harness === true,
      max_rounds: intOption(options.max_rounds, 2, 0, 5),
      threshold: Number.isFinite(Number(options.threshold)) ? Math.max(1, Math.min(10, Number(options.threshold))) : 7.5,
    }
    let model = ''
    try {
      const resolved = this.llm._resolve()
      model = `${resolved.selection.provider}/${resolved.selection.model}${resolved.selection.reasoningEffort ? ' · ' + resolved.selection.reasoningEffort : ''}`
    } catch (error) {
      if (error instanceof NovelAgentError) throw error
      throw new NovelAgentError(error && error.message ? error.message : 'AI 写作服务未就绪', 503, 'ai-unavailable')
    }
    const timestamp = now()
    const job = {
      projectId: id,
      status: 'running',
      phase: 'queued',
      totalChapters: numChapters,
      completedChapters: 0,
      currentChapter: null,
      startFrom,
      numChapters,
      targetWords,
      harness,
      model,
      lastScore: null,
      error: null,
      logs: [],
      startedAt: timestamp,
      updatedAt: timestamp,
      finishedAt: null,
      llmSessionId: `novelagent-${id}-${randomUUID()}`,
    }
    const controller = new AbortController()
    this.jobs.set(id, { job, controller })
    void this._run(id, controller.signal, job)
    return snapshot(job)
  }

  cancel(projectId) {
    const entry = this.jobs.get(String(projectId))
    if (!entry) return null
    if (entry.job.status === 'running') entry.controller.abort()
    return snapshot(entry.job)
  }

  dispose() {
    for (const entry of this.jobs.values()) {
      if (entry.job.status === 'running') entry.controller.abort()
    }
  }

  _log(job, message, level = 'info') {
    job.logs.push({ time: now(), level, message: String(message).slice(0, 1500) })
    if (job.logs.length > MAX_LOG_ENTRIES) job.logs.splice(0, job.logs.length - MAX_LOG_ENTRIES)
    job.updatedAt = now()
  }

  async _run(projectId, signal, job) {
    try {
      this._log(job, `开始生成第 ${job.startFrom} 章起共 ${job.numChapters} 章，目标每章约 ${job.targetWords} 字${job.harness.enabled ? `，Harness ${job.harness.max_rounds} 轮 / 阈值 ${job.harness.threshold}` : ''}。`)
      for (let offset = 0; offset < job.numChapters; offset += 1) {
        if (signal.aborted) throw abortError()
        const number = job.startFrom + offset
        job.currentChapter = number
        job.lastScore = null
        let project = this.store.getProject(projectId)
        const existing = project.chapters.find(item => item.chapter_num === number)

        job.phase = 'outline'
        this._log(job, `第 ${number} 章：正在生成大纲…`)
        const outlineResult = await generateOutline(project, number, this.llm, { signal, sessionId: job.llmSessionId })
        let outline = outlineResult.outline
        let title = existing && existing.title && !new RegExp(`^第${number}章$`).test(existing.title)
          ? existing.title
          : (outlineResult.title || existing?.title || `第${number}章`)
        const enabledSkills = project.skills.filter(skill => skill.enabled && String(skill.prompt || skill.description || '').trim())
        for (const skill of enabledSkills.filter(item => item.trigger === 'after_outline')) {
          if (signal.aborted) throw abortError()
          this._log(job, `第 ${number} 章：执行大纲技能「${skill.name}」…`)
          outline = await applySkill(skill, outline, { title, chapter_num: number, outline, chapter_text: '', summary: '' }, this.llm, { signal, sessionId: job.llmSessionId })
        }
        if (signal.aborted) throw abortError()

        job.phase = 'chapter'
        this._log(job, `第 ${number} 章：正在撰写正文《${title}》…`)
        let chapterText = await generateChapter(project, number, outline, job.targetWords, this.llm, { signal, sessionId: job.llmSessionId })
        for (const skill of enabledSkills.filter(item => item.trigger === 'after_chapter')) {
          if (signal.aborted) throw abortError()
          this._log(job, `第 ${number} 章：执行正文技能「${skill.name}」…`)
          chapterText = await applySkill(skill, chapterText, { title, chapter_num: number, outline, chapter_text: chapterText, summary: '' }, this.llm, { signal, sessionId: job.llmSessionId })
        }

        if (job.harness.enabled) {
          for (let round = 0; ; round += 1) {
            if (signal.aborted) throw abortError()
            job.phase = 'harness'
            this._log(job, `第 ${number} 章：Harness 质量评估（第 ${round} 轮）…`)
            const evaluation = await evaluateChapter(project, number, outline, chapterText, this.llm, { signal, sessionId: job.llmSessionId })
            job.lastScore = evaluation.score
            this._log(job, `第 ${number} 章评估得分 ${evaluation.score.toFixed(1)}/10${evaluation.feedback ? `：${evaluation.feedback.slice(0, 240)}` : ''}`, evaluation.score >= job.harness.threshold ? 'success' : 'warn')
            if (evaluation.score >= job.harness.threshold || round >= job.harness.max_rounds) {
              if (evaluation.score < job.harness.threshold) {
                this._log(job, `第 ${number} 章达到最大优化轮数，仍采用当前版本。`, 'warn')
              }
              break
            }
            job.phase = 'revision'
            this._log(job, `第 ${number} 章：根据评审反馈重写（第 ${round + 1} 轮）…`)
            chapterText = await generateChapter(project, number, outline, job.targetWords, this.llm, {
              signal,
              sessionId: job.llmSessionId,
              feedback: `上一版评分 ${evaluation.score.toFixed(1)}/10。\n评审反馈：${evaluation.feedback}\n请保留优点，针对问题改进并输出改进后的完整正文。`,
              previous: chapterText,
            })
          }
        }
        if (signal.aborted) throw abortError()

        job.phase = 'summary'
        this._log(job, `第 ${number} 章：正在生成摘要…`)
        let summary = await generateSummary(chapterText, this.llm, { signal, sessionId: job.llmSessionId })
        for (const skill of enabledSkills.filter(item => item.trigger === 'after_summary')) {
          if (signal.aborted) throw abortError()
          this._log(job, `第 ${number} 章：执行摘要技能「${skill.name}」…`)
          summary = await applySkill(skill, summary, { title, chapter_num: number, outline, chapter_text: chapterText, summary }, this.llm, { signal, sessionId: job.llmSessionId })
        }
        if (signal.aborted) throw abortError()

        const saved = this.store.saveChapter(projectId, number, { title, content: chapterText, outline, summary })
        this._log(job, `第 ${number} 章已保存：v${saved.chapter.active_version}，${saved.chapter.word_count} 字。`, 'success')

        job.phase = 'memory'
        this._log(job, `第 ${number} 章：更新故事记忆…`)
        try {
          project = this.store.getProject(projectId)
          const memory = await updateMemoryAfterChapter(project, number, chapterText, this.llm, { signal, sessionId: job.llmSessionId })
          this.store.saveMemory(projectId, memory)
          this._log(job, `第 ${number} 章记忆已更新。`, 'success')
        } catch (error) {
          if (isAbort(error, signal)) throw abortError()
          this._log(job, `第 ${number} 章记忆更新失败（不影响章节保存）：${error.message || error}`, 'warn')
        }

        job.phase = 'plot_chain'
        this._log(job, `第 ${number} 章：生成剧情逻辑链…`)
        try {
          project = this.store.getProject(projectId)
          const nodes = await generatePlotChain(project, number, chapterText, this.llm, { signal, sessionId: job.llmSessionId })
          this.store.savePlotChain(projectId, number, nodes)
          this._log(job, `第 ${number} 章剧情链已生成（${nodes.length} 个节点）。`, 'success')
        } catch (error) {
          if (isAbort(error, signal)) throw abortError()
          this._log(job, `第 ${number} 章剧情链生成失败（不影响章节保存）：${error.message || error}`, 'warn')
        }

        job.completedChapters += 1
        job.updatedAt = now()
        if (signal.aborted) throw abortError()
      }
      job.status = 'completed'
      job.phase = 'completed'
      job.currentChapter = null
      job.finishedAt = now()
      job.updatedAt = now()
      this._log(job, `生成完成：共写入 ${job.completedChapters} 章。`, 'success')
    } catch (error) {
      job.currentChapter = null
      job.finishedAt = now()
      job.updatedAt = now()
      if (isAbort(error, signal)) {
        job.status = 'cancelled'
        job.phase = 'cancelled'
        job.error = null
        this._log(job, `已停止生成；已完成并保存的章节保持不变。`, 'warn')
      } else {
        job.status = 'failed'
        job.phase = 'failed'
        job.error = error && error.message ? error.message : String(error)
        this._log(job, `生成失败：${job.error}`, 'error')
      }
    }
  }
}
