import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

export class NovelAgentError extends Error {
  constructor(message, status = 400, code = 'novelagent-error') {
    super(message)
    this.name = 'NovelAgentError'
    this.status = status
    this.code = code
  }
}

function now() {
  return new Date().toISOString()
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function normalizeNewlines(value) {
  return String(value ?? '').replace(/\r\n?/g, '\n')
}

function text(value, fallback = '') {
  return typeof value === 'string' ? value : fallback
}

function int(value, fallback, min = 0, max = 100000000) {
  const n = Number(value)
  return Number.isInteger(n) && n >= min && n <= max ? n : fallback
}

function stringList(value) {
  if (!Array.isArray(value)) return []
  return value.map(item => typeof item === 'string' ? item.trim() : '').filter(Boolean).slice(0, 200)
}

export function countWords(content) {
  const source = String(content ?? '')
  const cjk = source.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/g) || []
  const latin = source.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/g, ' ').match(/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*/g) || []
  return cjk.length + latin.length
}

export function normalizeNovelAgentId(id) {
  const value = String(id ?? '').trim()
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(value)) throw new NovelAgentError('项目 ID 无效', 400, 'invalid-id')
  return value
}

function randomId() {
  return randomBytes(4).toString('hex')
}

function defaultNovel() {
  return {
    title: '',
    genre: '',
    sub_genres: [],
    synopsis: '',
    background: '',
    tone: '',
    theme: [],
    target_words: 100000,
    target_chapters: 50,
  }
}

function defaultWorldbuilding() {
  return { era: '', geography: '', history: '', tech_level: '', magic_system: '', social_structure: '' }
}

function defaultPlot() {
  return { premise: '', central_conflict: '', ending_hint: '', arcs: [] }
}

function defaultStyle() {
  return {
    narrative_voice: '',
    language_style: '',
    dialogue_style: '',
    sentence_rhythm: '',
    description_preference: '',
    style_notes: '',
    custom_instructions: '',
  }
}

function defaultConstraints() {
  return { rating: '', min_words: 2000, max_words: 6000, forbidden_topics: [], consistency_rules: [], custom_rules: [] }
}

function defaultMemory() {
  return { story_summary: '', character_states: [], foreshadowing: [], key_chapters: [] }
}

function normalizeNovel(raw) {
  const base = defaultNovel()
  if (!isRecord(raw)) return base
  return {
    title: text(raw.title, base.title).trim().slice(0, 200),
    genre: text(raw.genre, base.genre).trim().slice(0, 120),
    sub_genres: stringList(raw.sub_genres).slice(0, 30),
    synopsis: text(raw.synopsis, base.synopsis).slice(0, 20000),
    background: text(raw.background, base.background).slice(0, 20000),
    tone: text(raw.tone, base.tone).slice(0, 200),
    theme: stringList(raw.theme).slice(0, 30),
    target_words: int(raw.target_words, base.target_words, 0, 1000000000),
    target_chapters: int(raw.target_chapters, base.target_chapters, 0, 9999),
  }
}

function normalizeWorldbuilding(raw) {
  const base = defaultWorldbuilding()
  const source = isRecord(raw) ? raw : {}
  return {
    era: text(source.era).slice(0, 4000),
    geography: text(source.geography).slice(0, 12000),
    history: text(source.history).slice(0, 12000),
    tech_level: text(source.tech_level).slice(0, 8000),
    magic_system: text(source.magic_system).slice(0, 12000),
    social_structure: text(source.social_structure).slice(0, 8000),
  }
}

function normalizeFactions(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    name: text(item.name).trim().slice(0, 200),
    description: text(item.description).slice(0, 8000),
    goals: text(item.goals).slice(0, 4000),
    leader: text(item.leader).slice(0, 200),
    relationships: text(item.relationships).slice(0, 6000),
  })).filter(item => item.name)
}

function normalizeLocations(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    name: text(item.name).trim().slice(0, 200),
    description: text(item.description).slice(0, 8000),
    significance: text(item.significance).slice(0, 4000),
  })).filter(item => item.name)
}

function normalizeCharacters(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    name: text(item.name).trim().slice(0, 120),
    role: text(item.role).trim().slice(0, 120),
    gender: text(item.gender).slice(0, 60),
    age: text(item.age).slice(0, 60),
    personality: text(item.personality).slice(0, 4000),
    background: text(item.background).slice(0, 6000),
    goals: stringList(item.goals).slice(0, 30),
    arc: text(item.arc).slice(0, 6000),
    relationships: (Array.isArray(item.relationships) ? item.relationships : []).filter(isRecord).map(rel => ({
      target_name: text(rel.target_name).trim().slice(0, 120),
      relation: text(rel.relation).slice(0, 1000),
    })).filter(rel => rel.target_name || rel.relation),
    extra_tags: stringList(item.extra_tags).slice(0, 30),
  })).filter(item => item.name)
}

function normalizeItems(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    name: text(item.name).trim().slice(0, 200),
    category: text(item.category).slice(0, 120),
    rarity: text(item.rarity).slice(0, 120),
    significance: text(item.significance).slice(0, 200),
    aliases: stringList(item.aliases).slice(0, 30),
    appearance: text(item.appearance).slice(0, 4000),
    description: text(item.description).slice(0, 8000),
    effects: text(item.effects).slice(0, 4000),
    current_level: text(item.current_level).slice(0, 200),
    status: text(item.status).slice(0, 200),
    growth_path: stringList(item.growth_path).slice(0, 30),
    evolution_conditions: text(item.evolution_conditions).slice(0, 4000),
    abilities: stringList(item.abilities).slice(0, 50),
    requirements: text(item.requirements).slice(0, 4000),
    owner: text(item.owner).slice(0, 200),
    binding_type: text(item.binding_type).slice(0, 200),
    origin: text(item.origin).slice(0, 2000),
  })).filter(item => item.name)
}

function normalizeArcs(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    name: text(item.name).trim().slice(0, 200),
    description: text(item.description).slice(0, 8000),
    key_points: Array.isArray(item.key_points) ? stringList(item.key_points) : normalizeNewlines(text(item.key_points)).split('\n').map(line => line.trim()).filter(Boolean),
  })).filter(item => item.name)
}

function normalizePlot(raw) {
  const base = defaultPlot()
  const source = isRecord(raw) ? raw : {}
  return {
    premise: text(source.premise, base.premise).slice(0, 20000),
    central_conflict: text(source.central_conflict, base.central_conflict).slice(0, 12000),
    ending_hint: text(source.ending_hint, base.ending_hint).slice(0, 12000),
    arcs: normalizeArcs(source.arcs),
  }
}

function normalizeStyle(raw) {
  const base = defaultStyle()
  const source = isRecord(raw) ? raw : {}
  return {
    narrative_voice: text(source.narrative_voice).slice(0, 500),
    language_style: text(source.language_style).slice(0, 4000),
    dialogue_style: text(source.dialogue_style).slice(0, 4000),
    sentence_rhythm: text(source.sentence_rhythm).slice(0, 4000),
    description_preference: text(source.description_preference).slice(0, 6000),
    style_notes: text(source.style_notes).slice(0, 8000),
    custom_instructions: text(source.custom_instructions ?? base.custom_instructions).slice(0, 12000),
  }
}

function normalizeConstraints(raw) {
  const base = defaultConstraints()
  const source = isRecord(raw) ? raw : {}
  return {
    rating: text(source.rating).slice(0, 100),
    min_words: int(source.min_words, base.min_words, 0, 1000000),
    max_words: int(source.max_words, base.max_words, 0, 1000000),
    forbidden_topics: stringList(source.forbidden_topics).slice(0, 100),
    consistency_rules: stringList(source.consistency_rules).slice(0, 100),
    custom_rules: stringList(source.custom_rules).slice(0, 100),
  }
}

function normalizeSkills(raw) {
  const triggers = ['after_outline', 'after_chapter', 'after_summary']
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map((item, index) => ({
    id: text(item.id).trim() || `skill-${index + 1}`,
    name: text(item.name).trim().slice(0, 120) || `技能 ${index + 1}`,
    trigger: triggers.includes(item.trigger) ? item.trigger : 'after_chapter',
    description: text(item.description).slice(0, 2000),
    prompt: text(item.prompt).slice(0, 12000),
    enabled: item.enabled !== false,
  }))
}

function normalizeMemory(raw) {
  const base = defaultMemory()
  const source = isRecord(raw) ? raw : {}
  return {
    story_summary: text(source.story_summary, base.story_summary).slice(0, 20000),
    character_states: (Array.isArray(source.character_states) ? source.character_states : []).filter(isRecord).map(item => ({
      character_name: text(item.character_name).trim().slice(0, 120),
      as_of_chapter: int(item.as_of_chapter, 0, 0, 9999),
      location: text(item.location).slice(0, 500),
      mood: text(item.mood).slice(0, 500),
      status: text(item.status).slice(0, 1000),
      power_level: text(item.power_level).slice(0, 500),
      relationship_changes: text(item.relationship_changes).slice(0, 2000),
      notes: text(item.notes).slice(0, 2000),
    })).filter(item => item.character_name),
    foreshadowing: (Array.isArray(source.foreshadowing) ? source.foreshadowing : []).filter(isRecord).map((item, index) => ({
      id: text(item.id) || `fs-${index + 1}`,
      description: text(item.description).slice(0, 2000),
      planted_chapter: int(item.planted_chapter, 0, 0, 9999),
      resolved_chapter: item.resolved_chapter === null || item.resolved_chapter === undefined ? null : int(item.resolved_chapter, 0, 0, 9999),
      related_characters: stringList(item.related_characters).slice(0, 20),
      status: item.status === 'resolved' ? 'resolved' : 'active',
    })).filter(item => item.description),
    key_chapters: (Array.isArray(source.key_chapters) ? source.key_chapters : []).filter(isRecord).map(item => ({
      chapter_num: int(item.chapter_num, 0, 0, 9999),
      importance: text(item.importance).slice(0, 200),
      reason: text(item.reason).slice(0, 2000),
    })).filter(item => item.chapter_num > 0),
  }
}

function normalizeVersion(raw, fallback = {}) {
  const source = isRecord(raw) ? raw : {}
  const content = normalizeNewlines(text(source.content))
  return {
    version: int(source.version ?? fallback.version, 1, 1, 9999),
    title: text(source.title, fallback.title || '未命名').trim().slice(0, 200) || '未命名',
    content,
    outline: normalizeNewlines(text(source.outline)),
    summary: normalizeNewlines(text(source.summary)).slice(0, 8000),
    word_count: countWords(content),
    created_at: text(source.created_at, now()),
  }
}

function normalizeChapter(raw) {
  const source = isRecord(raw) ? raw : {}
  const chapterNum = int(source.chapter_num ?? source.chapter_number, 1, 1, 9999)
  let versions = Array.isArray(source.versions) ? source.versions.map(v => normalizeVersion(v)).filter(v => v.version >= 1) : []
  if (versions.length === 0) {
    versions = [normalizeVersion({
      version: int(source.active_version, 1, 1, 9999),
      title: text(source.title, `第${chapterNum}章`),
      content: text(source.content),
      outline: text(source.outline),
      summary: text(source.summary),
      created_at: text(source.created_at, now()),
    })]
  }
  versions.sort((a, b) => a.version - b.version)
  const activeVersion = versions.some(v => v.version === Number(source.active_version))
    ? Number(source.active_version)
    : versions[versions.length - 1].version
  const active = versions.find(v => v.version === activeVersion)
  return {
    chapter_num: chapterNum,
    title: active.title,
    content: active.content,
    outline: active.outline,
    summary: active.summary,
    word_count: active.word_count,
    active_version: activeVersion,
    versions,
    created_at: text(source.created_at, versions[0].created_at || now()),
    updated_at: text(source.updated_at, active.created_at || now()),
  }
}

function normalizeVolumes(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map((item, index) => ({
    volume_num: int(item.volume_num, index + 1, 1, 9999),
    title: text(item.title).trim().slice(0, 200),
    start_chapter: int(item.start_chapter, 1, 1, 9999),
    end_chapter: item.end_chapter === '' || item.end_chapter === null || item.end_chapter === undefined ? null : int(item.end_chapter, null, 1, 9999),
    description: text(item.description).slice(0, 4000),
  })).filter(item => item.title)
}

function normalizeChains(raw) {
  return (Array.isArray(raw) ? raw : []).filter(isRecord).map(item => ({
    chapter_num: int(item.chapter_num, 0, 1, 9999),
    nodes: (Array.isArray(item.nodes) ? item.nodes : []).map(node => {
      if (typeof node === 'string') return { event: node.trim(), characters: [], type: '' }
      if (!isRecord(node)) return null
      return {
        event: text(node.event).trim().slice(0, 2000),
        characters: stringList(node.characters).slice(0, 20),
        type: text(node.type).slice(0, 100),
      }
    }).filter(node => node && node.event),
    updated_at: text(item.updated_at, now()),
  })).filter(item => item.chapter_num > 0)
}

export function normalizeProject(raw, fallbackId = '') {
  const source = isRecord(raw) ? raw : {}
  const id = normalizeNovelAgentId(text(source.id).trim() || fallbackId || randomId())
  const name = text(source.name).trim().slice(0, 200) || text(source.novel?.title).trim().slice(0, 200) || '未命名小说'
  return {
    schema_version: 1,
    id,
    name,
    idea: text(source.idea).slice(0, 8000),
    novel: normalizeNovel(source.novel),
    characters: normalizeCharacters(source.characters),
    items: normalizeItems(source.items),
    worldbuilding: normalizeWorldbuilding(source.worldbuilding),
    factions: normalizeFactions(source.factions),
    locations: normalizeLocations(source.locations),
    plot: normalizePlot(source.plot),
    style: normalizeStyle(source.style),
    constraints: normalizeConstraints(source.constraints),
    skills: normalizeSkills(source.skills),
    chapters: (Array.isArray(source.chapters) ? source.chapters : []).map(normalizeChapter).sort((a, b) => a.chapter_num - b.chapter_num),
    volumes: normalizeVolumes(source.volumes),
    memory: normalizeMemory(source.memory),
    plot_chains: normalizeChains(source.plot_chains),
    created_at: text(source.created_at, now()),
    updated_at: text(source.updated_at, now()),
  }
}

function projectSummary(project) {
  const words = project.chapters.reduce((sum, chapter) => sum + chapter.word_count, 0)
  return {
    id: project.id,
    name: project.name,
    novel_title: project.novel.title || project.name,
    genre: project.novel.genre,
    chapter_count: project.chapters.length,
    total_words: words,
    character_count: project.characters.length,
    updated_at: project.updated_at,
    created_at: project.created_at,
  }
}

export function resolveLibraryDir(config) {
  const configured = typeof config?.libraryDir === 'string' ? config.libraryDir.trim() : ''
  if (configured) return resolve(configured)
  const dshHome = process.env.DSH_HOME?.trim() || join(homedir(), '.dsh')
  return resolve(dshHome, 'novelagent')
}

export class NovelAgentStore {
  constructor(libraryDir) {
    this.libraryDir = resolve(libraryDir)
    this.projectsDir = join(this.libraryDir, 'projects')
    mkdirSync(this.projectsDir, { recursive: true })
  }

  _settingsFile() {
    return join(this.libraryDir, 'settings.json')
  }

  getModelSelection() {
    const file = this._settingsFile()
    if (!existsSync(file)) return null
    try {
      const raw = JSON.parse(readFileSync(file, 'utf8'))
      const model = raw && raw.model
      if (!model || typeof model.provider !== 'string' || typeof model.model !== 'string' || !model.provider.trim() || !model.model.trim()) return null
      return {
        provider: model.provider.trim(),
        model: model.model.trim(),
        reasoningEffort: typeof model.reasoningEffort === 'string' ? model.reasoningEffort.trim() : '',
      }
    } catch {
      return null
    }
  }

  setModelSelection(selection) {
    let settings = {}
    const file = this._settingsFile()
    if (existsSync(file)) {
      try {
        const raw = JSON.parse(readFileSync(file, 'utf8'))
        if (isRecord(raw)) settings = raw
      } catch {
        settings = {}
      }
    }
    if (selection === null || selection === undefined) {
      settings.model = null
      writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`, 'utf8')
      return null
    }
    if (!isRecord(selection) || typeof selection.provider !== 'string' || typeof selection.model !== 'string' || !selection.provider.trim() || !selection.model.trim()) {
      throw new NovelAgentError('模型选择需要提供 provider 和 model。', 400, 'invalid-model-selection')
    }
    const normalized = {
      provider: selection.provider.trim(),
      model: selection.model.trim(),
      reasoningEffort: typeof selection.reasoningEffort === 'string' ? selection.reasoningEffort.trim() : '',
    }
    settings.model = normalized
    writeFileSync(file, `${JSON.stringify(settings, null, 2)}\n`, 'utf8')
    return normalized
  }

  _dir(id) {
    const safe = normalizeNovelAgentId(id)
    return join(this.projectsDir, safe)
  }

  _file(id) {
    return join(this._dir(id), 'project.json')
  }

  _read(id) {
    const file = this._file(id)
    if (!existsSync(file)) throw new NovelAgentError(`项目不存在：${id}`, 404, 'project-not-found')
    let raw
    try {
      raw = JSON.parse(readFileSync(file, 'utf8'))
    } catch (error) {
      throw new NovelAgentError(`项目文件读取失败：${error.message}`, 500, 'project-corrupt')
    }
    return normalizeProject(raw, normalizeNovelAgentId(id))
  }

  _write(project) {
    const dir = this._dir(project.id)
    mkdirSync(dir, { recursive: true })
    const normalized = normalizeProject(project, project.id)
    writeFileSync(this._file(project.id), `${JSON.stringify(normalized, null, 2)}\n`, 'utf8')
    return normalized
  }

  _touch(project) {
    project.updated_at = now()
  }

  listProjects() {
    let entries = []
    try {
      entries = readdirSync(this.projectsDir, { withFileTypes: true })
    } catch {
      return []
    }
    const summaries = []
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      const file = join(this.projectsDir, entry.name, 'project.json')
      if (!existsSync(file)) continue
      try {
        const project = normalizeProject(JSON.parse(readFileSync(file, 'utf8')), entry.name)
        summaries.push(projectSummary(project))
      } catch {
        // Skip unreadable project files in the list; direct access still reports the error.
      }
    }
    return summaries.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)))
  }

  getProject(id) {
    return this._read(id)
  }

  createProject(input = {}) {
    const source = isRecord(input) ? input : {}
    let id = randomId()
    while (existsSync(this._dir(id))) id = randomId()
    const title = text(source.title).trim().slice(0, 200)
    const name = text(source.name).trim().slice(0, 200) || title || '未命名小说'
    const timestamp = now()
    const project = normalizeProject({
      id,
      name,
      idea: text(source.idea).slice(0, 8000),
      novel: {
        ...defaultNovel(),
        title: title || text(source.name).trim().slice(0, 200),
        genre: text(source.genre).trim().slice(0, 120),
        synopsis: text(source.synopsis || source.idea).trim().slice(0, 20000),
        tone: text(source.tone).trim().slice(0, 200),
        target_words: int(source.target_words, 100000, 0, 1000000000),
        target_chapters: int(source.target_chapters, 50, 0, 9999),
      },
      created_at: timestamp,
      updated_at: timestamp,
    }, id)
    this._write(project)
    return project
  }

  updateProject(id, patch = {}) {
    if (!isRecord(patch)) throw new NovelAgentError('更新内容格式无效')
    const project = this._read(id)
    if (patch.name !== undefined) project.name = text(patch.name).trim().slice(0, 200) || project.name
    if (patch.idea !== undefined) project.idea = text(patch.idea).slice(0, 8000)
    if (patch.novel !== undefined) project.novel = normalizeNovel({ ...project.novel, ...(isRecord(patch.novel) ? patch.novel : {}) })
    if (patch.characters !== undefined) project.characters = normalizeCharacters(patch.characters)
    if (patch.items !== undefined) project.items = normalizeItems(patch.items)
    if (patch.worldbuilding !== undefined) project.worldbuilding = normalizeWorldbuilding({ ...project.worldbuilding, ...(isRecord(patch.worldbuilding) ? patch.worldbuilding : {}) })
    if (patch.factions !== undefined) project.factions = normalizeFactions(patch.factions)
    if (patch.locations !== undefined) project.locations = normalizeLocations(patch.locations)
    if (patch.plot !== undefined) {
      const incoming = isRecord(patch.plot) ? patch.plot : {}
      project.plot = normalizePlot({
        ...project.plot,
        ...incoming,
        arcs: incoming.arcs !== undefined ? incoming.arcs : project.plot.arcs,
      })
    }
    if (patch.style !== undefined) project.style = normalizeStyle({ ...project.style, ...(isRecord(patch.style) ? patch.style : {}) })
    if (patch.constraints !== undefined) project.constraints = normalizeConstraints({ ...project.constraints, ...(isRecord(patch.constraints) ? patch.constraints : {}) })
    if (patch.skills !== undefined) project.skills = normalizeSkills(patch.skills)
    if (patch.volumes !== undefined) project.volumes = normalizeVolumes(patch.volumes)
    if (patch.memory !== undefined) project.memory = normalizeMemory({ ...project.memory, ...(isRecord(patch.memory) ? patch.memory : {}) })
    if (patch.plot_chains !== undefined) project.plot_chains = normalizeChains(patch.plot_chains)
    if (patch.chapters !== undefined) project.chapters = patch.chapters.map(normalizeChapter).sort((a, b) => a.chapter_num - b.chapter_num)
    if (project.novel.title && (!project.name || project.name === '未命名小说')) project.name = project.novel.title
    this._touch(project)
    return this._write(project)
  }

  deleteProject(id) {
    const dir = this._dir(id)
    if (!existsSync(dir)) throw new NovelAgentError(`项目不存在：${id}`, 404, 'project-not-found')
    rmSync(dir, { recursive: true, force: true })
    return { deleted: true, id }
  }

  listChapters(id) {
    const project = this._read(id)
    return project.chapters.map(chapter => ({
      id: chapter.chapter_num,
      chapter_num: chapter.chapter_num,
      title: chapter.title,
      word_count: chapter.word_count,
      active_version: chapter.active_version,
      summary: chapter.summary,
      preview: chapter.content.replace(/\s+/g, ' ').slice(0, 160),
      updated_at: chapter.updated_at,
    }))
  }

  getChapter(id, number, version) {
    const project = this._read(id)
    const n = int(number, 0, 1, 9999)
    const chapter = project.chapters.find(item => item.chapter_num === n)
    if (!chapter) throw new NovelAgentError(`第 ${n} 章不存在`, 404, 'chapter-not-found')
    if (version !== undefined && version !== null && version !== '') {
      const v = chapter.versions.find(item => item.version === Number(version))
      if (!v) throw new NovelAgentError(`第 ${n} 章没有版本 v${version}`, 404, 'version-not-found')
      return {
        chapter_num: n,
        active_version: chapter.active_version,
        selected_version: v.version,
        title: v.title,
        content: v.content,
        outline: v.outline,
        summary: v.summary,
        word_count: v.word_count,
        versions: chapter.versions.map(item => ({ version: item.version, title: item.title, word_count: item.word_count, created_at: item.created_at, active: item.version === chapter.active_version })),
        created_at: chapter.created_at,
        updated_at: chapter.updated_at,
      }
    }
    return {
      chapter_num: n,
      active_version: chapter.active_version,
      selected_version: chapter.active_version,
      title: chapter.title,
      content: chapter.content,
      outline: chapter.outline,
      summary: chapter.summary,
      word_count: chapter.word_count,
      versions: chapter.versions.map(item => ({ version: item.version, title: item.title, word_count: item.word_count, created_at: item.created_at, active: item.version === chapter.active_version })),
      created_at: chapter.created_at,
      updated_at: chapter.updated_at,
    }
  }

  saveChapter(id, number, fields = {}) {
    const project = this._read(id)
    const n = Number(number)
    if (!Number.isInteger(n) || n < 1 || n > 9999) {
      throw new NovelAgentError('章节号必须是 1–9999 的整数。', 400, 'invalid-chapter')
    }
    const existing = project.chapters.find(item => item.chapter_num === n) || null
    const timestamp = now()
    const title = text(fields.title, existing?.title || `第${n}章`).trim().slice(0, 200) || `第${n}章`
    const content = normalizeNewlines(text(fields.content, existing?.content || '')).trim()
    const outline = normalizeNewlines(text(fields.outline, existing?.outline || '')).trim()
    const summary = normalizeNewlines(text(fields.summary, existing?.summary || '')).trim().slice(0, 8000)
    const nextVersion = existing ? Math.max(...existing.versions.map(v => v.version)) + 1 : 1
    const version = normalizeVersion({
      version: nextVersion,
      title,
      content,
      outline,
      summary,
      created_at: timestamp,
    })
    const chapter = existing || {
      chapter_num: n,
      versions: [],
      created_at: timestamp,
    }
    chapter.versions.push(version)
    chapter.active_version = version.version
    chapter.title = version.title
    chapter.content = version.content
    chapter.outline = version.outline
    chapter.summary = version.summary
    chapter.word_count = version.word_count
    chapter.updated_at = timestamp
    if (!existing) project.chapters.push(chapter)
    project.chapters.sort((a, b) => a.chapter_num - b.chapter_num)
    this._touch(project)
    this._write(project)
    return { chapter: this.getChapter(id, n), project: this.getProject(id) }
  }

  deleteChapter(id, number) {
    const project = this._read(id)
    const n = int(number, 0, 1, 9999)
    const index = project.chapters.findIndex(item => item.chapter_num === n)
    if (index < 0) throw new NovelAgentError(`第 ${n} 章不存在`, 404, 'chapter-not-found')
    project.chapters.splice(index, 1)
    this._touch(project)
    this._write(project)
    return { deleted: true, chapter_num: n, project: this.getProject(id) }
  }

  nextChapterNumber(id) {
    const project = this._read(id)
    return project.chapters.reduce((max, chapter) => Math.max(max, chapter.chapter_num), 0) + 1
  }

  saveMemory(id, memory) {
    const project = this._read(id)
    project.memory = normalizeMemory({ ...project.memory, ...(isRecord(memory) ? memory : {}) })
    this._touch(project)
    return this._write(project).memory
  }

  savePlotChain(id, chapterNum, nodes) {
    const project = this._read(id)
    const n = int(chapterNum, 0, 1, 9999)
    const existing = project.plot_chains.find(item => item.chapter_num === n)
    const entry = { chapter_num: n, nodes, updated_at: now() }
    if (existing) Object.assign(existing, entry)
    else project.plot_chains.push(entry)
    project.plot_chains.sort((a, b) => a.chapter_num - b.chapter_num)
    this._touch(project)
    this._write(project)
    return project.plot_chains.find(item => item.chapter_num === n)
  }

  exportProject(id, format = 'md') {
    const project = this._read(id)
    const normalized = String(format || 'md').toLowerCase()
    if (!['md', 'txt', 'json'].includes(normalized)) throw new NovelAgentError('format 只能是 md / txt / json')
    let content = ''
    if (normalized === 'json') {
      content = `${JSON.stringify(project, null, 2)}\n`
    } else if (normalized === 'md') {
      const lines = [`# ${project.novel.title || project.name}`, '']
      if (project.novel.genre) lines.push(`类型：${project.novel.genre}`, '')
      if (project.novel.synopsis) lines.push('## 简介', '', project.novel.synopsis, '')
      for (const chapter of project.chapters) {
        lines.push(`## 第${chapter.chapter_num}章 ${chapter.title}`, '', chapter.content, '')
      }
      content = `${lines.join('\n').trimEnd()}\n`
    } else {
      const lines = [project.novel.title || project.name, '']
      if (project.novel.synopsis) lines.push(project.novel.synopsis, '')
      for (const chapter of project.chapters) {
        lines.push('', `第${chapter.chapter_num}章 ${chapter.title}`, '', chapter.content)
      }
      content = `${lines.join('\n').trimEnd()}\n`
    }
    const safeTitle = String(project.novel.title || project.name || '小说').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_').trim().slice(0, 80) || '小说'
    return {
      format: normalized,
      filename: `${safeTitle}.${normalized}`,
      content_type: normalized === 'json' ? 'application/json; charset=utf-8' : (normalized === 'txt' ? 'text/plain; charset=utf-8' : 'text/markdown; charset=utf-8'),
      content,
    }
  }
}
