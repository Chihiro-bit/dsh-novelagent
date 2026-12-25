import { NovelAgentError, countWords } from './store.js'
import { cleanModelText, extractJson } from './llm.js'

function clip(value, max) {
  const text = String(value ?? '')
  if (text.length <= max) return text
  return `${text.slice(0, Math.max(0, max - 1))}…`
}

function listLine(label, value) {
  return value ? `- ${label}：${value}` : ''
}

function compactLines(lines) {
  return lines.filter(Boolean).join('\n')
}

function styleLines(project) {
  return compactLines([
    listLine('叙事视角', project.style.narrative_voice),
    listLine('语言风格', project.style.language_style),
    listLine('对话风格', project.style.dialogue_style),
    listLine('句式节奏', project.style.sentence_rhythm),
    listLine('描写偏好', project.style.description_preference),
    listLine('文风备注', project.style.style_notes),
    listLine('自定义指令', project.style.custom_instructions),
  ])
}

function constraintLines(project) {
  const c = project.constraints
  return compactLines([
    listLine('内容分级', c.rating),
    listLine('单章字数范围', `${c.min_words || 0}–${c.max_words || 0}`),
    listLine('禁止主题', c.forbidden_topics.join('、')),
    listLine('一致性规则', c.consistency_rules.join('；')),
    listLine('自定义规则', c.custom_rules.join('；')),
  ])
}

export function buildStoryContext(project, chapterNum, { maxChars = 18000 } = {}) {
  const novel = project.novel
  const lines = []
  lines.push('# 小说信息', `书名：《${novel.title || project.name}》`, `类型：${[novel.genre, ...(novel.sub_genres || [])].filter(Boolean).join(' / ') || '未设定'}`, `基调：${novel.tone || '未设定'}`, `主题：${(novel.theme || []).join('、') || '未设定'}`)
  if (novel.synopsis) lines.push(`梗概：${clip(novel.synopsis, 1800)}`)
  if (novel.background) lines.push(`背景：${clip(novel.background, 1500)}`)
  lines.push(`目标：${novel.target_chapters || '未定'} 章 / ${novel.target_words || '未定'} 字`, '')
  if (project.idea) lines.push('# 创作想法', clip(project.idea, 1500), '')
  const st = styleLines(project)
  if (st) lines.push('# 文风与叙事要求', st, '')
  const ct = constraintLines(project)
  if (ct) lines.push('# 内容约束', ct, '')
  const plot = project.plot
  if (plot.premise || plot.central_conflict || plot.ending_hint || plot.arcs.length > 0) {
    lines.push('# 剧情主线', listLine('核心前提', plot.premise), listLine('核心冲突', plot.central_conflict), listLine('结局暗示', plot.ending_hint))
    for (const arc of plot.arcs) {
      lines.push(`- 弧线《${arc.name}》：${clip(arc.description, 800)}${arc.key_points.length ? `；节点：${clip(arc.key_points.join(' → '), 1000)}` : ''}`)
    }
    lines.push('')
  }
  const w = project.worldbuilding
  const worldText = compactLines([listLine('时代', w.era), listLine('地理', w.geography), listLine('历史', w.history), listLine('科技水平', w.tech_level), listLine('魔法/超凡体系', w.magic_system), listLine('社会结构', w.social_structure)])
  if (worldText) lines.push('# 世界观', worldText, '')
  if (project.factions.length > 0) {
    lines.push('# 势力', ...project.factions.map(f => `- ${f.name}${f.leader ? `（首领：${f.leader}）` : ''}：${clip(f.description, 500)}${f.goals ? `；目标：${clip(f.goals, 300)}` : ''}`), '')
  }
  if (project.locations.length > 0) {
    lines.push('# 重要地点', ...project.locations.map(l => `- ${l.name}：${clip(l.description, 500)}${l.significance ? `；意义：${clip(l.significance, 300)}` : ''}`), '')
  }
  if (project.characters.length > 0) {
    lines.push('# 人物设定')
    for (const ch of project.characters) {
      const rel = ch.relationships.length ? `；关系：${ch.relationships.map(r => `${r.target_name}(${r.relation})`).join('，')}` : ''
      lines.push(`- ${ch.name}${ch.role ? `（${ch.role}）` : ''}${ch.gender || ch.age ? ` [${[ch.gender, ch.age].filter(Boolean).join(' / ')}]` : ''}：${clip(ch.personality, 500)}${ch.background ? `；背景：${clip(ch.background, 400)}` : ''}${ch.goals.length ? `；目标：${ch.goals.join('、')}` : ''}${ch.arc ? `；弧光：${clip(ch.arc, 400)}` : ''}${rel}${ch.extra_tags.length ? `；标签：${ch.extra_tags.join('、')}` : ''}`)
    }
    lines.push('')
  }
  if (project.items.length > 0) {
    lines.push('# 重要道具', ...project.items.map(item => `- ${item.name}${item.category ? `（${item.category}）` : ''}${item.rarity ? ` [${item.rarity}]` : ''}：${clip(item.description, 500)}${item.effects ? `；效果：${clip(item.effects, 300)}` : ''}${item.owner ? `；持有者：${item.owner}` : ''}${item.status ? `；状态：${item.status}` : ''}`), '')
  }
  const mem = project.memory
  if (mem.story_summary || mem.character_states.length || mem.foreshadowing.length || mem.key_chapters.length) {
    lines.push('# 故事记忆')
    if (mem.story_summary) lines.push(`故事摘要：${clip(mem.story_summary, 3000)}`)
    const activeForeshadowing = mem.foreshadowing.filter(item => item.status === 'active')
    if (activeForeshadowing.length) {
      lines.push('活跃伏笔：', ...activeForeshadowing.map(item => `- 第${item.planted_chapter || '?'}章：${clip(item.description, 400)}`))
    }
    if (mem.character_states.length) {
      lines.push('角色当前状态：', ...mem.character_states.map(item => `- ${item.character_name}（截至第${item.as_of_chapter || '?'}章）：位置=${item.location || '未知'}；情绪=${item.mood || '未知'}；状态=${item.status || '未知'}${item.relationship_changes ? `；关系变化=${clip(item.relationship_changes, 300)}` : ''}${item.notes ? `；备注=${clip(item.notes, 300)}` : ''}`))
    }
    if (mem.key_chapters.length) {
      lines.push('关键章节：', ...mem.key_chapters.map(item => `- 第${item.chapter_num}章 [${item.importance || '关键'}]：${clip(item.reason, 300)}`))
    }
    lines.push('')
  }
  const prior = project.chapters.filter(ch => chapterNum === undefined || ch.chapter_num < chapterNum).sort((a, b) => a.chapter_num - b.chapter_num)
  if (prior.length > 0) {
    lines.push('# 已有章节回顾')
    const recent = chapterNum === undefined ? prior.slice(-12) : prior.slice(-6)
    for (const chapter of recent) {
      lines.push(`- 第${chapter.chapter_num}章《${chapter.title}》：${clip(chapter.summary || chapter.content, 600)}`)
    }
    const last = prior[prior.length - 1]
    if (last && last.content) {
      lines.push(`上一章（第${last.chapter_num}章）正文结尾：`, clip(last.content.slice(-1400), 1400))
    }
    lines.push('')
  }
  let output = lines.join('\n').trim()
  if (output.length > maxChars) output = `${output.slice(0, maxChars - 1)}…`
  return output
}

const SYSTEM_EDITOR = '你是资深中文小说策划编辑。严格按用户要求返回 JSON，只输出合法 JSON，不要输出解释、Markdown 代码块或额外文字。'
const SYSTEM_WRITER = '你是专业的中文长篇小说作家。只输出本章正文，不输出章节标题、章节号、说明、分析或 Markdown 代码块；严格遵循人物、设定、叙事视角、时态、文风与连续性，按大纲推进并留下本章钩子。'
const SYSTEM_PLAIN = '你是专业的中文小说编辑。严格按用户要求输出，只输出正文内容，不要解释、分析或 Markdown 代码块。'

function parseJsonResult(result, label) {
  const parsed = extractJson(result)
  if (parsed === null) throw new NovelAgentError(`AI 返回的${label}不是有效 JSON，请重试。`, 502, 'ai-invalid-json')
  return parsed
}

export async function aiFillSection(store, projectId, section, llm, { signal, onProgress } = {}) {
  const project = store.getProject(projectId)
  const report = async message => { if (typeof onProgress === 'function') await onProgress(message) }
  if (section === 'novel_basics') {
    await report('正在生成小说基本信息…')
    const prompt = [
      '请根据下面的已有项目资料，补全/优化小说基本信息。用户已填写的字段必须保留，不要改写书名和用户明确给出的梗概。',
      '只输出 JSON：{"title":"书名","genre":"类型","sub_genres":["细分类型"],"synopsis":"150-300字吸引人的故事梗概","background":"故事背景与时代","tone":"整体基调","theme":["主题"],"target_words":100000,"target_chapters":50}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 5000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '小说基本信息')
    const novel = project.novel
    const merged = {
      ...novel,
      title: novel.title || (typeof data.title === 'string' ? data.title : ''),
      genre: novel.genre || (typeof data.genre === 'string' ? data.genre : ''),
      sub_genres: novel.sub_genres.length ? novel.sub_genres : (Array.isArray(data.sub_genres) ? data.sub_genres : []),
      synopsis: novel.synopsis || (typeof data.synopsis === 'string' ? data.synopsis : ''),
      background: novel.background || (typeof data.background === 'string' ? data.background : ''),
      tone: novel.tone || (typeof data.tone === 'string' ? data.tone : ''),
      theme: novel.theme.length ? novel.theme : (Array.isArray(data.theme) ? data.theme : []),
    }
    const updated = store.updateProject(projectId, { novel: merged })
    return { project: updated, data: updated.novel, section }
  }
  if (section === 'characters') {
    await report('正在生成人物设定…')
    const prompt = [
      '请为这部小说设计 4–8 个核心人物。每个字段都要具体、可用于写作。',
      '只输出 JSON 数组，元素格式：{"name":"姓名","role":"定位/身份","gender":"性别","age":"年龄","personality":"性格特点与说话方式","background":"背景经历","goals":["目标或动机"],"arc":"人物弧光","relationships":[{"target_name":"相关人物","relation":"关系"}],"extra_tags":["标签"]}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 8000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '人物设定')
    const list = Array.isArray(data) ? data : data.characters
    if (!Array.isArray(list)) throw new NovelAgentError('AI 返回的人物设定不是数组。', 502, 'ai-invalid-json')
    const updated = store.updateProject(projectId, { characters: list })
    return { project: updated, data: updated.characters, section }
  }
  if (section === 'worldbuilding') {
    await report('正在生成世界观基础设定…')
    const prompt = [
      '请为这部小说补全世界观基础设定，所有字段都用中文。',
      '只输出 JSON 对象：{"era":"时代","geography":"地理格局","history":"历史","tech_level":"科技水平","magic_system":"魔法/超凡体系（如不适用写明无）","social_structure":"社会结构与势力格局"}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 8000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '世界观')
    const world = data.worldbuilding && typeof data.worldbuilding === 'object' ? data.worldbuilding : data
    const updated = store.updateProject(projectId, { worldbuilding: world })
    return { project: updated, data: updated.worldbuilding, section }
  }
  if (section === 'factions') {
    await report('正在生成势力组织…')
    const prompt = [
      '请为这部小说设计 2–5 个有特色的势力/组织，彼此之间要有利益或理念冲突。',
      '只输出 JSON 数组，元素格式：{"name":"势力名","description":"简介","goals":"目标","leader":"首领/核心人物","relationships":"与其他势力的关系"}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 7000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '势力设定')
    const list = Array.isArray(data) ? data : data.factions
    if (!Array.isArray(list)) throw new NovelAgentError('AI 返回的势力设定不是数组。', 502, 'ai-invalid-json')
    const updated = store.updateProject(projectId, { factions: list })
    return { project: updated, data: updated.factions, section }
  }
  if (section === 'locations') {
    await report('正在生成重要地点…')
    const prompt = [
      '请为这部小说设计 3–8 个重要地点，每个地点要能服务于剧情冲突或氛围。',
      '只输出 JSON 数组，元素格式：{"name":"地点名","description":"外观、氛围与功能","significance":"剧情意义"}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 7000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '地点设定')
    const list = Array.isArray(data) ? data : data.locations
    if (!Array.isArray(list)) throw new NovelAgentError('AI 返回的地点设定不是数组。', 502, 'ai-invalid-json')
    const updated = store.updateProject(projectId, { locations: list })
    return { project: updated, data: updated.locations, section }
  }
  if (section === 'plot') {
    await report('正在设计剧情主线与篇章弧线…')
    const prompt = [
      '请为这部小说设计完整剧情主线。premise 是故事前提，central_conflict 是贯穿全书的核心冲突，ending_hint 是结局走向；arcs 是 2–4 个篇章弧线，每个含名称、描述与 3–5 个剧情节点。',
      '只输出 JSON 对象：{"premise":"故事前提","central_conflict":"核心冲突","ending_hint":"结局暗示","arcs":[{"name":"弧线名","description":"弧线描述","key_points":["节点1","节点2"]}]}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 8000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '剧情主线')
    const updated = store.updateProject(projectId, { plot: data.plot && typeof data.plot === 'object' ? data.plot : data })
    return { project: updated, data: updated.plot, section }
  }
  if (section === 'style') {
    await report('正在生成文风与内容约束建议…')
    const prompt = [
      '请为这部小说推荐文风与内容约束。style 包含叙事视角、语言风格、对话风格、句式节奏、描写偏好、文风备注、自定义指令；constraints 包含内容分级、每章最低/最高字数、禁止主题、一致性规则、自定义规则。',
      '只输出 JSON 对象：{"style":{"narrative_voice":"叙事视角","language_style":"语言风格","dialogue_style":"对话风格","sentence_rhythm":"句式节奏","description_preference":"描写偏好","style_notes":"文风备注","custom_instructions":"写作时要遵守的自定义指令"},"constraints":{"rating":"内容分级","min_words":2000,"max_words":5000,"forbidden_topics":["禁止主题"],"consistency_rules":["一致性规则"],"custom_rules":["自定义规则"]}}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 8000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '文风设定')
    const patch = {}
    if (data.style && typeof data.style === 'object') patch.style = { ...project.style, ...data.style }
    if (data.constraints && typeof data.constraints === 'object') patch.constraints = { ...project.constraints, ...data.constraints }
    if (!patch.style && !patch.constraints) {
      patch.style = { ...project.style, ...data }
    }
    const updated = store.updateProject(projectId, patch)
    return { project: updated, data: { style: updated.style, constraints: updated.constraints }, section }
  }
  if (section === 'constraints') {
    await report('正在生成内容约束…')
    const prompt = [
      '请为这部小说推荐内容分级与写作约束。',
      '只输出 JSON 对象：{"rating":"内容分级","min_words":2000,"max_words":5000,"forbidden_topics":["禁止主题"],"consistency_rules":["一致性规则"],"custom_rules":["自定义规则"]}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 6000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '内容约束')
    const updated = store.updateProject(projectId, { constraints: { ...project.constraints, ...data } })
    return { project: updated, data: updated.constraints, section }
  }
  if (section === 'items') {
    await report('正在生成重要道具…')
    const prompt = [
      '请为这部小说设计 3–6 件关键道具。每件道具都要与人物、剧情或世界观有关联。',
      '只输出 JSON 数组，元素格式：{"name":"名称","category":"类别","rarity":"稀有度","significance":"重要程度","aliases":["别名"],"appearance":"外观","description":"描述","effects":"效果/用途","current_level":"当前等级/状态","status":"持有状态","growth_path":["成长阶段"],"evolution_conditions":"进化/变化条件","abilities":["能力"],"requirements":"使用条件","owner":"持有者","binding_type":"绑定方式","origin":"来历"}',
      '已有资料：',
      buildStoryContext(project, undefined, { maxChars: 8000 }),
    ].join('\n\n')
    const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal })
    const data = parseJsonResult(raw, '道具设定')
    const list = Array.isArray(data) ? data : data.items
    if (!Array.isArray(list)) throw new NovelAgentError('AI 返回的道具设定不是数组。', 502, 'ai-invalid-json')
    const updated = store.updateProject(projectId, { items: list })
    return { project: updated, data: updated.items, section }
  }
  throw new NovelAgentError(`未知的 AI 补全分区：${section}`, 400, 'invalid-section')
}

export async function generateOutline(project, chapterNum, llm, { signal, sessionId } = {}) {
  const prompt = [
    buildStoryContext(project, chapterNum),
    '',
    `# 任务`,
    `请为第 ${chapterNum} 章写一个章节标题和一份可直接用于正文写作的大纲。第一行只输出「标题：章节标题」，第二行起输出大纲正文（250–500 字），写清场景、人物行动、冲突转折、出场人物和结尾钩子。只输出标题行和大纲正文，不要解释或其他前缀。`,
  ].join('\n')
  const raw = await llm.complete({ system: SYSTEM_PLAIN, prompt, signal, sessionId })
  const cleaned = cleanModelText(raw).slice(0, 4500)
  const match = /^(?:标题|章节标题)[:：]\s*(.+)$/m.exec(cleaned)
  const title = match ? match[1].trim().replace(/^《|》$/g, '').slice(0, 80) : ''
  const outline = match ? cleaned.replace(match[0], '').trim() : cleaned
  return { title, outline: outline || cleaned }
}

export async function generateChapter(project, chapterNum, outline, targetWords, llm, { signal, sessionId, feedback, previous } = {}) {
  const context = buildStoryContext(project, chapterNum)
  const constraints = constraintLines(project)
  let prompt = [
    '# 小说创作上下文',
    context,
    '',
    '# 本次写作任务',
    `请写第 ${chapterNum} 章正文。`,
    `本章大纲：\n${outline || '（无大纲，请依据前文与主线自然推进）'}`,
    `目标篇幅：约 ${targetWords} 字，可上下浮动，但不要仓促收尾，不要为凑字重复。`,
    constraints ? `写作约束：\n${constraints}` : '',
    '要求：衔接前文，保持人物姓名、关系、世界观和叙事视角一致；不要提及“大纲”“任务”“章节”等元信息；结尾留下让读者继续读下一章的钩子。',
  ].filter(Boolean).join('\n')
  if (feedback) {
    prompt += `\n\n# 审稿反馈（请据此重写并改进）\n${feedback}\n\n上一版正文（供参考，不要照抄）：\n${clip(previous || '', 3000)}`
  }
  const raw = await llm.completeLong({ system: SYSTEM_WRITER, prompt, signal, sessionId })
  return cleanModelText(raw)
    .replace(/^第\s*\d+\s*章[^\n]*\n+/, '')
    .trim()
}

export async function evaluateChapter(project, chapterNum, outline, content, llm, { signal, sessionId } = {}) {
  const prompt = [
    '请作为严格的文学评审专家，对下面这一章小说进行评估。评分标准：7 分良好，8 分优秀，9 分以上卓越，不要轻易给高分。',
    '只输出 JSON 对象：{"score":综合评分1到10的数字,"scores_detail":{"plot_coherence":分数,"character_depth":分数,"writing_quality":分数,"pacing":分数,"creativity":分数},"feedback":"具体改进建议：哪些地方好、哪些需要改、怎么改"}',
    `章节：第${chapterNum}章`,
    `本章大纲：${clip(outline || '（无）', 3000)}`,
    `正文：\n${clip(content, 12000)}`,
  ].join('\n\n')
  const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal, sessionId })
  const data = extractJson(raw)
  if (!data || typeof data !== 'object') return { score: 6, feedback: '评审返回格式无法解析，已按默认通过。', scores_detail: {} }
  const score = Number(data.score)
  return {
    score: Number.isFinite(score) ? Math.max(1, Math.min(10, score)) : 6,
    feedback: typeof data.feedback === 'string' ? data.feedback : '',
    scores_detail: data.scores_detail && typeof data.scores_detail === 'object' ? data.scores_detail : {},
  }
}

export async function generateSummary(content, llm, { signal, sessionId } = {}) {
  const prompt = [
    '请为下面这一章小说生成一段 150–300 字的中文章节摘要，概括关键事件、人物互动、情绪变化、剧情推进和未解悬念。',
    '直接输出摘要正文，不要标题或解释。',
    '',
    clip(content, 12000),
  ].join('\n')
  return cleanModelText(await llm.complete({ system: SYSTEM_PLAIN, prompt, signal, sessionId })).slice(0, 2000)
}

export async function updateMemoryAfterChapter(project, chapterNum, chapterContent, llm, { signal, sessionId } = {}) {
  const previous = project.memory
  const prompt = [
    '请根据本章内容和已有故事记忆，更新故事记忆。保留仍然有效的信息；活跃伏笔若在本章解决则标记 resolved 并写 resolved_chapter；新出现的关键伏笔标记 active；关键章节只保留真正影响主线的章节。',
    '只输出 JSON 对象：{"story_summary":"截至本章的故事摘要","character_states":[{"character_name":"姓名","as_of_chapter":章号,"location":"当前位置","mood":"情绪/心态","status":"状态","power_level":"实力/资源变化","relationship_changes":"关系变化","notes":"其他备注"}],"foreshadowing":[{"description":"伏笔描述","planted_chapter":埋设章号,"resolved_chapter":null,"related_characters":["人物"],"status":"active或resolved"}],"key_chapters":[{"chapter_num":章号,"importance":"关键/转折/伏笔","reason":"原因"}]}',
    `# 已有故事记忆\n${clip(JSON.stringify(previous), 9000)}`,
    `# 第 ${chapterNum} 章正文\n${clip(chapterContent, 14000)}`,
  ].join('\n\n')
  const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal, sessionId })
  const data = extractJson(raw)
  if (!data || typeof data !== 'object') throw new NovelAgentError('记忆提取返回格式无法解析。', 502, 'ai-invalid-json')
  const memory = {
    story_summary: typeof data.story_summary === 'string' ? data.story_summary : previous.story_summary,
    character_states: Array.isArray(data.character_states) ? data.character_states : previous.character_states,
    foreshadowing: Array.isArray(data.foreshadowing) ? data.foreshadowing : previous.foreshadowing,
    key_chapters: Array.isArray(data.key_chapters) ? data.key_chapters : previous.key_chapters,
  }
  return memory
}

export async function refreshMemory(project, llm, { signal, sessionId } = {}) {
  if (project.chapters.length === 0) throw new NovelAgentError('还没有章节，无法刷新记忆。', 400, 'no-chapters')
  const digest = project.chapters.map(ch => `第${ch.chapter_num}章《${ch.title}》摘要：${ch.summary || clip(ch.content, 500)}\n正文节选：${clip(ch.content.slice(-800), 800)}`).join('\n\n')
  const prompt = [
    '请通读以下小说章节资料，重新整理故事记忆。',
    '只输出 JSON 对象：{"story_summary":"截至最新章的故事摘要","character_states":[{"character_name":"姓名","as_of_chapter":最新章号,"location":"位置","mood":"情绪","status":"状态","power_level":"实力/资源变化","relationship_changes":"关系变化","notes":"备注"}],"foreshadowing":[{"description":"伏笔描述","planted_chapter":章号,"resolved_chapter":null,"related_characters":["人物"],"status":"active或resolved"}],"key_chapters":[{"chapter_num":章号,"importance":"关键/转折/伏笔","reason":"原因"}]}',
    clip(digest, 16000),
  ].join('\n\n')
  const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal, sessionId })
  const data = extractJson(raw)
  if (!data || typeof data !== 'object') throw new NovelAgentError('记忆刷新返回格式无法解析。', 502, 'ai-invalid-json')
  return {
    story_summary: data.story_summary || '',
    character_states: Array.isArray(data.character_states) ? data.character_states : [],
    foreshadowing: Array.isArray(data.foreshadowing) ? data.foreshadowing : [],
    key_chapters: Array.isArray(data.key_chapters) ? data.key_chapters : [],
  }
}

export async function generatePlotChain(project, chapterNum, content, llm, { signal, sessionId } = {}) {
  const prompt = [
    `请分析第 ${chapterNum} 章正文，提取按时间顺序排列的剧情事件节点。每个节点一个事件，关键人物写入 characters。`,
    '只输出 JSON 对象：{"nodes":[{"event":"事件描述","characters":["人物"],"type":"铺垫/冲突/转折/高潮/收尾"}]}',
    clip(content, 14000),
  ].join('\n\n')
  const raw = await llm.complete({ system: SYSTEM_EDITOR, prompt, signal, sessionId })
  const data = extractJson(raw)
  const nodes = Array.isArray(data) ? data : (data && Array.isArray(data.nodes) ? data.nodes : null)
  if (!nodes) throw new NovelAgentError('剧情链返回格式无法解析。', 502, 'ai-invalid-json')
  return nodes.map(node => {
    if (typeof node === 'string') return { event: node.trim(), characters: [], type: '' }
    if (!node || typeof node !== 'object') return null
    return {
      event: typeof node.event === 'string' ? node.event.trim() : '',
      characters: Array.isArray(node.characters) ? node.characters.filter(item => typeof item === 'string') : [],
      type: typeof node.type === 'string' ? node.type : '',
    }
  }).filter(node => node && node.event)
}

export async function polishText(project, { content, title, outline }, llm, { signal, sessionId } = {}) {
  const prompt = [
    '请润色下面这段小说正文，保持原意、人物与视角不变，提升画面感、语言节奏和情绪张力；不要新增重要剧情，不要改变事实设定。',
    '只输出润色后的完整正文，不要解释、标题或代码块。',
    `小说：${project.novel.title || project.name}；标题：${title || '未命名'}`,
    outline ? `本章大纲：${outline}` : '',
    '原文：',
    content,
  ].filter(Boolean).join('\n\n')
  return cleanModelText(await llm.complete({ system: SYSTEM_WRITER, prompt, signal, sessionId }))
}

export async function continueText(project, { content, title, outline, maxWords }, llm, { signal, sessionId } = {}) {
  const prompt = [
    `请续写下面这段小说正文，延续同一场景、人物口吻和叙事节奏，大约续写 ${maxWords || 800} 字。`,
    '只输出新增的续写正文，不要重复已有内容，不要标题、解释或代码块。',
    `小说：${project.novel.title || project.name}；章节：${title || '未命名'}`,
    outline ? `本章大纲：${outline}` : '',
    '已有正文：',
    content,
  ].filter(Boolean).join('\n\n')
  return cleanModelText(await llm.completeLong({ system: SYSTEM_WRITER, prompt, signal, sessionId }))
}

function replaceSkillVars(template, vars) {
  let output = String(template || '')
  for (const [key, value] of Object.entries(vars)) output = output.split(`{${key}}`).join(String(value ?? ''))
  return output
}

export async function applySkill(skill, target, contextVars, llm, { signal, sessionId } = {}) {
  const instruction = String(skill.prompt || '').trim() || String(skill.description || '').trim()
  if (!instruction) return target
  const rendered = replaceSkillVars(instruction, { ...contextVars, input: target })
  const prompt = [
    `技能名称：${skill.name}`,
    skill.description ? `技能说明：${skill.description}` : '',
    rendered.includes(target) ? rendered : `请按以下技能要求处理输入内容，只输出处理后的完整结果，不要解释：\n${rendered}\n\n输入内容：\n${target}`,
  ].filter(Boolean).join('\n\n')
  const result = cleanModelText(await llm.complete({ system: SYSTEM_WRITER, prompt, signal, sessionId }))
  return result || target
}

export { clip, countWords }
