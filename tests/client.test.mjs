import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, mkdtempSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'
import { NovelAgentStore } from '../lib/store.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(join(root, 'client.js'), 'utf8')

function loadClientPluginWithReact(React) {
  let spec = null
  const fakeWindow = { __ModuleLoader__: { load(value) { spec = value } } }
  // eslint-disable-next-line no-new-func
  new Function('window', source)(fakeWindow)
  assert.ok(spec)
  const plugin = spec.factory(name => {
    if (name === 'react') return React
    throw new Error(`unexpected require: ${name}`)
  })
  return { spec, plugin }
}

function registerClient(plugin) {
  let dicts = null
  const slots = []
  const ctx = {
    effect(fn) { return fn() },
    locale: {
      register(ns, dictionaries) { dicts = dictionaries; return () => {} },
      bind() { return key => key },
    },
    slots: {
      inject(name, callback) { return callback() },
      register(meta, component) { slots.push({ meta, component }); return () => {} },
    },
  }
  plugin.apply(ctx)
  return { dicts, slots }
}

function loadClientPlugin() {
  return loadClientPluginWithReact({
    Fragment: 'Fragment',
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    useEffect: () => {},
    useRef: initial => ({ current: initial }),
    useCallback: fn => fn,
    useState: value => [typeof value === 'function' ? value() : value, () => {}],
  })
}

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-client-test-'))
  const store = new NovelAgentStore(dir)
  const project = store.createProject({ title: '雨夜来客', genre: '悬疑', synopsis: '林夏调查旧码头。', target_chapters: 12, target_words: 60000 })
  store.updateProject(project.id, {
    characters: [{ name: '林夏', role: '主角', personality: '冷静', goals: ['查清真相'], relationships: [{ target_name: '周岸', relation: '搭档' }] }],
    items: [{ name: '旧怀表', category: '信物', status: '完好' }],
    worldbuilding: { era: '现代', geography: '海港城市' },
    factions: [{ name: '调查局', leader: '陈局' }],
    locations: [{ name: '旧码头', significance: '线索地点' }],
    plot: { premise: '雨夜发现秘密。', central_conflict: '真相与掩盖', ending_hint: '黎明前的选择', arcs: [{ name: '第一弧线', description: '调查开始', key_points: ['发现线索'] }] },
    style: { narrative_voice: '第三人称限知', language_style: '冷峻' },
    constraints: { rating: '全年龄', forbidden_topics: ['无意义暴力'] },
    skills: [{ id: 'skill-1', name: '增强画面感', trigger: 'after_chapter', description: '增强描写', prompt: '{input}', enabled: true }],
  })
  store.saveChapter(project.id, 1, { title: '雨夜', content: '雨一直下。\n码头空无一人。', outline: '雨夜开场', summary: '林夏在雨夜抵达码头。' })
  store.saveMemory(project.id, { story_summary: '林夏在雨夜来到旧码头。', character_states: [{ character_name: '林夏', as_of_chapter: 1, location: '旧码头', mood: '警觉', status: '调查中' }], foreshadowing: [{ description: '未寄出的信', planted_chapter: 1, status: 'active' }], key_chapters: [{ chapter_num: 1, importance: '关键', reason: '故事开端' }] })
  store.savePlotChain(project.id, 1, [{ event: '林夏抵达码头', characters: ['林夏'], type: '开场' }])
  const full = store.getProject(project.id)
  return { dir, store, project: full, cleanup: () => rmSync(dir, { recursive: true, force: true }) }
}

function renderWithStates(baseStates, overrides, extraProps) {
  const states = baseStates.slice()
  for (const [index, value] of Object.entries(overrides)) states[Number(index)] = value
  let cursor = 0
  const React = {
    Fragment: 'Fragment',
    createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
    useEffect: () => {},
    useRef: initial => ({ current: initial }),
    useCallback: fn => fn,
    useState: initial => {
      const index = cursor
      cursor += 1
      return [index < states.length ? states[index] : initial, () => {}]
    },
  }
  const { plugin } = loadClientPluginWithReact(React)
  const { slots } = registerClient(plugin)
  const tree = slots[0].component(Object.assign({ t: key => key }, extraProps || {}))
  assert.equal(cursor, baseStates.length, 'state count should match the component')
  return JSON.stringify(tree)
}

test('client module registers locale, main panel, and sidebar entry without forbidden imports', () => {
  const { spec, plugin } = loadClientPlugin()
  assert.equal(spec.id, '@local/dsh-novelagent')
  assert.deepEqual(plugin.inject, ['slots', 'locale'])
  const { dicts, slots } = registerClient(plugin)
  assert.deepEqual(Object.keys(dicts.zh).sort(), Object.keys(dicts.en).sort())
  assert.equal(slots.length, 2)
  assert.deepEqual(slots[0].meta, { name: 'main', key: 'novelagent', locale: 'novelagent' })
  assert.equal(slots[1].meta.id, 'novelagent')
  assert.equal(slots[1].meta.order, 25)
  assert.equal(typeof slots[1].meta.label(), 'string')
  assert.doesNotMatch(source, /require\(['"]@deepseek-ai\//)
})

test('every literal translation key exists in both dictionaries', () => {
  const { plugin } = loadClientPlugin()
  const { dicts } = registerClient(plugin)
  const keys = new Set()
  for (const match of source.matchAll(/\bt\('([^']+)'/g)) keys.add(match[1])
  for (const key of keys) {
    assert.ok(Object.hasOwn(dicts.zh, key), `missing zh key: ${key}`)
    assert.ok(Object.hasOwn(dicts.en, key), `missing en key: ${key}`)
  }
})

test('all NovelAgent workspace pages render with project data', () => {
  const { project, cleanup } = fixture()
  try {
    const summary = { id: project.id, name: project.name, novel_title: project.novel.title, genre: project.novel.genre, chapter_count: 1, total_words: 12, character_count: 1, updated_at: project.updated_at }
    const cloned = value => JSON.parse(JSON.stringify(value))
    const reading = { chapter_num: 1, title: '雨夜', content: '雨一直下。\n码头空无一人。', outline: '雨夜开场', summary: '林夏在雨夜抵达码头。', word_count: 12, active_version: 1, selected_version: 1, versions: [{ version: 1, title: '雨夜', word_count: 12, created_at: new Date().toISOString(), active: true }] }
    const base = [
      false, [summary], project.id, project, 'projects', null, false, 'fake/fake-model', null, false, '', '', false, '', false,
      false, [], { title: '', genre: '', tone: '', synopsis: '', idea: '', target_words: '100000', target_chapters: '50' },
      '2', '第2章', '', '', '', '',
      null, null, '', false, null, false, { start_from: 2, num_chapters: 1, target_words: 3000, harness: false, max_rounds: 2, threshold: 7.5 }, false,
      { providers: [], defaultSelection: null, overrideSelection: null, loading: false, error: '' },
      { provider: '', model: '', reasoningEffort: '' },
      false, false,
    ]
    assert.match(renderWithStates(base, { 0: true }), /na-spinner/)
    assert.match(renderWithStates(base, { 1: [] }), /noProjects/)
    assert.match(renderWithStates(base, {}), /雨夜来客/)
    assert.match(renderWithStates(base, { 4: 'create' }), /aiFillAllBtn/)
    const modelTree = renderWithStates(base, {
      32: {
        providers: [{ id: 'p1', name: 'Provider One', models: [{ id: 'm1', name: 'Model One', reasoningEfforts: [{ id: 'low', name: 'Low', description: '' }, { id: 'high', name: 'High', description: '' }], defaultReasoningEffort: 'low' }] }],
        defaultSelection: { provider: 'p1', model: 'm1', reasoningEffort: 'low' },
        overrideSelection: null,
        loading: false,
        error: '',
      },
      33: { provider: 'p1', model: 'm1', reasoningEffort: 'high' },
      34: true,
    })
    assert.match(modelTree, /modelPanelTitle/)
    assert.match(modelTree, /Provider One/)
    assert.match(modelTree, /Model One/)
    assert.match(modelTree, /modelApply/)
    assert.match(modelTree, /High/)

    const pages = [
      ['dashboard', { 5: { novel: cloned(project.novel) } }, /dashboardTitle/],
      ['characters', { 5: cloned(project.characters) }, /charactersTitle/],
      ['items', { 5: cloned(project.items) }, /itemsTitle/],
      ['worldbuilding', { 5: { worldbuilding: cloned(project.worldbuilding), factions: cloned(project.factions), locations: cloned(project.locations) } }, /worldTitle/],
      ['plot', { 5: cloned(project.plot) }, /plotTitle/],
      ['style', { 5: { style: cloned(project.style), constraints: cloned(project.constraints) } }, /styleTitle/],
      ['skills', { 5: cloned(project.skills) }, /skillsTitle/],
      ['memory', {}, /memoryTitle/],
      ['freewrite', {}, /freeWriteTitle/],
      ['plotchain', {}, /plotChainTitle/],
      ['chapters', { 24: 1, 25: reading }, /chaptersTitle/],
      ['generate', { 28: { status: 'completed', phase: 'completed', totalChapters: 1, completedChapters: 1, currentChapter: null, lastScore: 8.6, logs: [{ time: new Date().toISOString(), level: 'success', message: '第 1 章已保存' }] } }, /generateTitle/],
    ]
    for (const [page, overrides, pattern] of pages) {
      const json = renderWithStates(base, { 4: page, ...overrides })
      assert.match(json, pattern, `${page} should render`)
    }
    const chars = renderWithStates(base, { 4: 'characters', 5: cloned(project.characters) })
    assert.match(chars, /林夏/)
    assert.match(chars, /周岸/)
    const memory = renderWithStates(base, { 4: 'memory' })
    assert.match(memory, /林夏在雨夜来到旧码头/)
    assert.match(memory, /未寄出的信/)
    const chapters = renderWithStates(base, { 4: 'chapters', 24: 1, 25: reading })
    assert.match(chapters, /码头空无一人/)
    assert.match(chapters, /chaptersVersion/)
    const chain = renderWithStates(base, { 4: 'plotchain' })
    assert.match(chain, /林夏抵达码头/)
    const generate = renderWithStates(base, { 4: 'generate', 28: { status: 'running', phase: 'chapter', totalChapters: 2, completedChapters: 1, currentChapter: 2, logs: [] } })
    assert.match(generate, /generateStop/)
    assert.match(generate, /phaseChapter/)
  } finally {
    cleanup()
  }
})
