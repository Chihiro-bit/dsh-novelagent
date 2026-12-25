import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { NovelAgentStore, countWords, resolveLibraryDir } from '../lib/store.js'

function setup() {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-store-test-'))
  return { dir, store: new NovelAgentStore(dir), cleanup: () => rmSync(dir, { recursive: true, force: true }) }
}

test('projects, sections, chapter versions, exports, and cleanup share one local library', () => {
  const { dir, store, cleanup } = setup()
  try {
    assert.equal(resolveLibraryDir({ libraryDir: dir }), dir)
    const project = store.createProject({ title: '雨夜来客', genre: '悬疑', synopsis: '一个雨夜的故事。', target_chapters: 12, target_words: 60000 })
    assert.equal(project.novel.title, '雨夜来客')
    assert.equal(project.chapters.length, 0)
    assert.equal(store.listProjects().length, 1)
    assert.equal(store.listProjects()[0].chapter_count, 0)
    assert.equal(store.getModelSelection(), null)
    const selection = store.setModelSelection({ provider: 'fake', model: 'fake-model', reasoningEffort: 'high' })
    assert.deepEqual(selection, { provider: 'fake', model: 'fake-model', reasoningEffort: 'high' })
    assert.deepEqual(new NovelAgentStore(dir).getModelSelection(), selection)
    assert.equal(store.setModelSelection(null), null)
    assert.equal(new NovelAgentStore(dir).getModelSelection(), null)

    const updated = store.updateProject(project.id, {
      characters: [{ name: '林夏', role: '主角', goals: ['查清真相'], relationships: [{ target_name: '周岸', relation: '搭档' }] }],
      items: [{ name: '旧怀表', category: '信物', status: '完好' }],
      worldbuilding: { era: '现代', geography: '海港城市' },
      factions: [{ name: '调查局', leader: '陈局' }],
      locations: [{ name: '旧码头', significance: '线索地点' }],
      plot: { premise: '雨夜发现秘密。', arcs: [{ name: '第一弧线', description: '调查开始', key_points: ['发现线索'] }] },
      style: { narrative_voice: '第三人称限知', language_style: '冷峻' },
      constraints: { rating: '全年龄', forbidden_topics: ['无意义暴力'] },
      skills: [{ name: '增强画面感', trigger: 'after_chapter', prompt: '{input}' }],
      volumes: [{ volume_num: 1, title: '第一卷', start_chapter: 1, end_chapter: 4 }],
    })
    assert.equal(updated.characters[0].name, '林夏')
    assert.equal(updated.items[0].name, '旧怀表')
    assert.equal(updated.factions[0].name, '调查局')
    assert.equal(updated.locations[0].name, '旧码头')
    assert.equal(updated.plot.arcs[0].name, '第一弧线')
    assert.equal(updated.style.narrative_voice, '第三人称限知')
    assert.equal(updated.constraints.forbidden_topics[0], '无意义暴力')
    assert.equal(updated.skills[0].enabled, true)
    assert.equal(updated.volumes[0].end_chapter, 4)

    const v1 = store.saveChapter(project.id, 1, { title: '雨夜', content: '雨一直下。', outline: '雨夜开场', summary: '' })
    assert.equal(v1.chapter.active_version, 1)
    assert.equal(v1.chapter.word_count, countWords('雨一直下。'))
    const v2 = store.saveChapter(project.id, 1, { title: '雨夜（修订）', content: '雨一直下，码头空无一人。', outline: '雨夜开场', summary: '雨夜在码头开场。' })
    assert.equal(v2.chapter.active_version, 2)
    assert.equal(v2.chapter.versions.length, 2)
    assert.equal(store.getChapter(project.id, 1).content, '雨一直下，码头空无一人。')
    assert.equal(store.getChapter(project.id, 1, 1).content, '雨一直下。')
    assert.equal(store.getChapter(project.id, 1, 1).selected_version, 1)
    assert.equal(store.nextChapterNumber(project.id), 2)
    assert.equal(store.listChapters(project.id)[0].preview.includes('码头'), true)

    store.saveMemory(project.id, {
      story_summary: '雨夜码头事件。',
      character_states: [{ character_name: '林夏', as_of_chapter: 1, location: '码头', mood: '警觉' }],
      foreshadowing: [{ description: '沾血的怀表', planted_chapter: 1, status: 'active' }],
      key_chapters: [{ chapter_num: 1, importance: '关键', reason: '案件开端' }],
    })
    store.savePlotChain(project.id, 1, [{ event: '林夏抵达码头', characters: ['林夏'], type: '开场' }])
    const stored = store.getProject(project.id)
    assert.equal(stored.memory.story_summary, '雨夜码头事件。')
    assert.equal(stored.memory.foreshadowing[0].status, 'active')
    assert.equal(stored.plot_chains[0].nodes[0].event, '林夏抵达码头')

    const md = store.exportProject(project.id, 'md')
    assert.match(md.content, /雨夜来客/)
    assert.match(md.content, /雨一直下，码头空无一人/)
    const json = store.exportProject(project.id, 'json')
    const parsed = JSON.parse(json.content)
    assert.equal(parsed.style.narrative_voice, '第三人称限知')
    assert.equal(parsed.characters[0].name, '林夏')

    assert.throws(() => store.saveChapter(project.id, 0, { content: 'x' }), error => error.code === 'novelagent-error' || error.status === 400 || error.status === 404)
    const removed = store.deleteChapter(project.id, 1)
    assert.equal(removed.deleted, true)
    assert.equal(store.listChapters(project.id).length, 0)
    store.deleteProject(project.id)
    assert.equal(store.listProjects().length, 0)
  } finally {
    cleanup()
  }
})
