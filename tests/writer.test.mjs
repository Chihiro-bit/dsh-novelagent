import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { NovelAgentStore } from '../lib/store.js'
import { NovelAgentLlm } from '../lib/llm.js'
import { NovelAgentWriter } from '../lib/writer.js'

function makeFakeLlm() {
  const fake = { calls: [], proseCalls: 0, evalCalls: 0, skillCalls: 0, summaryCalls: 0, memoryCalls: 0, chainCalls: 0 }
  fake.stream = async function* stream(request) {
    fake.calls.push(request)
    const prompt = request.messages.map(message => (message.content || []).map(part => part.text || '').join('\n')).join('\n')
    const system = request.system || ''
    if (prompt.startsWith('技能名称：')) {
      fake.skillCalls += 1
      yield { type: 'text-delta', text: `【大纲技能】${prompt}` }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('写一个章节标题')) {
      yield { type: 'text-delta', text: '标题：雨夜来客\n林夏在雨夜抵达旧码头，发现一封未寄出的信，并听见身后传来脚步声。' }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('文学评审专家')) {
      fake.evalCalls += 1
      const score = fake.evalCalls === 1 ? 6.2 : 8.6
      yield { type: 'text-delta', text: JSON.stringify({ score, scores_detail: { plot_coherence: score }, feedback: '加强悬念与结尾钩子。' }) }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('更新故事记忆')) {
      fake.memoryCalls += 1
      yield { type: 'text-delta', text: JSON.stringify({
        story_summary: '林夏在雨夜来到旧码头，发现神秘信件。',
        character_states: [{ character_name: '林夏', as_of_chapter: 1, location: '旧码头', mood: '警觉', status: '正在调查' }],
        foreshadowing: [{ description: '未寄出的信', planted_chapter: 1, resolved_chapter: null, related_characters: ['林夏'], status: 'active' }],
        key_chapters: [{ chapter_num: 1, importance: '关键', reason: '故事开端' }],
      }) }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('剧情事件节点')) {
      fake.chainCalls += 1
      yield { type: 'text-delta', text: JSON.stringify({ nodes: [{ event: '林夏抵达旧码头', characters: ['林夏'], type: '开场' }, { event: '发现未寄出的信', characters: ['林夏'], type: '转折' }] }) }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('章节摘要')) {
      fake.summaryCalls += 1
      yield { type: 'text-delta', text: '林夏在雨夜抵达旧码头，发现未寄出的信，并察觉到有人跟踪。' }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    if (prompt.includes('本次写作任务') || prompt.includes('请尽快')) {
      fake.proseCalls += 1
      if (prompt.includes('审稿反馈')) {
        yield { type: 'text-delta', text: '第1章正文（修订版）：雨水敲打铁皮棚，林夏握紧那封未寄出的信。' }
      } else {
        yield { type: 'text-delta', text: '第1章正文：雨水敲打旧码头的铁皮棚。' }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
      return
    }
    yield { type: 'text-delta', text: '默认返回文本。' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
  return fake
}

async function waitForJob(writer, projectId) {
  const deadline = Date.now() + 5000
  while (Date.now() < deadline) {
    const job = writer.status(projectId)
    if (job && job.status !== 'running') return job
    await new Promise(resolve => setTimeout(resolve, 5))
  }
  throw new Error('job did not settle')
}

test('writer generates a chapter with outline, skill triggers, harness revision, summary, memory, and plot chain', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-writer-test-'))
  try {
    const store = new NovelAgentStore(dir)
    const project = store.createProject({ title: '雨夜来客', genre: '悬疑', synopsis: '林夏调查旧码头的秘密。' })
    store.updateProject(project.id, {
      characters: [{ name: '林夏', role: '主角', personality: '冷静' }],
      skills: [{ id: 'skill-1', name: '大纲冲突强化', trigger: 'after_outline', prompt: '强化冲突：{input}', enabled: true }],
    })
    const fake = makeFakeLlm()
    const llm = new NovelAgentLlm({ getLlm: () => fake, getDefaultSelection: () => ({ provider: 'fake', model: 'fake-model' }) })
    const writer = new NovelAgentWriter(store, llm)
    const started = writer.start(project.id, {
      start_from: 1,
      num_chapters: 1,
      target_words: 2800,
      harness: true,
      max_rounds: 2,
      threshold: 7.5,
    })
    assert.equal(started.status, 'running')
    const job = await waitForJob(writer, project.id)
    assert.equal(job.status, 'completed', job.error || '')
    assert.equal(job.completedChapters, 1)
    assert.equal(fake.skillCalls, 1)
    assert.equal(fake.proseCalls, 2)
    assert.equal(fake.evalCalls, 2)
    assert.equal(fake.summaryCalls, 1)
    assert.equal(fake.memoryCalls, 1)
    assert.equal(fake.chainCalls, 1)
    assert.ok(job.logs.some(entry => /评估得分 6\.2/.test(entry.message)))
    assert.ok(job.logs.some(entry => /评估得分 8\.6/.test(entry.message)))

    const stored = store.getProject(project.id)
    assert.equal(stored.chapters.length, 1)
    const chapter = stored.chapters[0]
    assert.equal(chapter.chapter_num, 1)
    assert.equal(chapter.title, '雨夜来客')
    assert.match(chapter.outline, /大纲技能/)
    assert.match(chapter.content, /修订版/)
    assert.match(chapter.summary, /未寄出的信/)
    assert.equal(chapter.active_version, 1)
    assert.match(stored.memory.story_summary, /旧码头/)
    assert.equal(stored.memory.foreshadowing[0].status, 'active')
    assert.equal(stored.plot_chains[0].chapter_num, 1)
    assert.equal(stored.plot_chains[0].nodes.length, 2)
    assert.ok(fake.calls[0].sessionId.startsWith(`novelagent-${project.id}-`))
    for (const call of fake.calls) assert.equal(call.sessionId, fake.calls[0].sessionId)
    writer.dispose()
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('writer supports single-chapter rewrite and reports validation errors', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-writer-test-'))
  try {
    const store = new NovelAgentStore(dir)
    const project = store.createProject({ title: '逐章测试' })
    store.saveChapter(project.id, 2, { title: '第二章', content: '旧正文的内容。', outline: '旧大纲', summary: '旧摘要' })
    const fake = makeFakeLlm()
    const llm = new NovelAgentLlm({ getLlm: () => fake, getDefaultSelection: () => ({ provider: 'fake', model: 'fake-model' }) })
    const writer = new NovelAgentWriter(store, llm)
    writer.start(project.id, { start_from: 2, num_chapters: 1, target_words: 1000, harness: false })
    const job = await waitForJob(writer, project.id)
    assert.equal(job.status, 'completed')
    const chapter = store.getChapter(project.id, 2)
    assert.equal(chapter.active_version, 2)
    assert.equal(chapter.versions.length, 2)
    assert.match(chapter.content, /正文/)
    assert.equal(store.listChapters(project.id).length, 1)
    assert.throws(() => new NovelAgentWriter(store, new NovelAgentLlm({ getLlm: () => null, getDefaultSelection: () => null })).start(project.id), error => error.code === 'ai-unavailable' || error.code === 'novelagent-error')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
