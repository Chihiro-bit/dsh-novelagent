import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { NovelAgentStore } from '../lib/store.js'
import { NovelAgentLlm } from '../lib/llm.js'
import { NovelAgentWriter } from '../lib/writer.js'
import { createNovelAgentRoute } from '../lib/route.js'
import { apply, name } from '../index.js'

function makeFakeLlm() {
  return {
    listProviders: () => [{ id: 'fake', name: 'Fake Provider' }],
    listModels: async () => [{ id: 'fake-model', name: 'Fake Model', description: 'A fake model' }],
    resolveModelInfo: async () => ({
      reasoning: {
        efforts: [{ id: 'low', name: 'Low', description: 'Fast' }, { id: 'high', name: 'High', description: 'Deep' }],
        defaultEffort: 'low',
      },
    }),
    async *stream(request) {
      const prompt = request.messages.map(m => (m.content || []).map(part => part.text || '').join('\n')).join('\n')
      const system = request.system || ''
      if (prompt.includes('核心人物')) {
        yield { type: 'text-delta', text: JSON.stringify([{ name: '林夏', role: '主角', personality: '冷静', goals: ['查清真相'], relationships: [] }]) }
      } else if (prompt.includes('请润色下面这段小说正文')) {
        yield { type: 'text-delta', text: '雨一直下，敲打着旧码头的铁皮棚，林夏在门口停住了脚步。' }
      } else if (prompt.includes('请续写下面这段小说正文')) {
        yield { type: 'text-delta', text: '她听见身后传来脚步声。' }
      } else if (prompt.includes('重新整理故事记忆')) {
        yield { type: 'text-delta', text: JSON.stringify({ story_summary: '林夏在雨夜来到旧码头。', character_states: [{ character_name: '林夏', as_of_chapter: 1, location: '旧码头', mood: '警觉' }], foreshadowing: [{ description: '门后的脚步声', planted_chapter: 1, related_characters: ['林夏'], status: 'active' }], key_chapters: [{ chapter_num: 1, importance: '关键', reason: '开端' }] }) }
      } else if (prompt.includes('剧情事件节点')) {
        yield { type: 'text-delta', text: JSON.stringify({ nodes: [{ event: '林夏到达旧码头', characters: ['林夏'], type: '开场' }, { event: '听见脚步声', characters: ['林夏'], type: '悬念' }] }) }
      } else {
        yield { type: 'text-delta', text: '默认文本' }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }
}

async function withServer(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-route-test-'))
  const store = new NovelAgentStore(dir)
  const llm = new NovelAgentLlm({ getLlm: () => makeFakeLlm(), getOverride: () => store.getModelSelection(), getDefaultSelection: () => ({ provider: 'fake', model: 'fake-model', reasoningEffort: 'low' }) })
  const writer = new NovelAgentWriter(store, llm)
  const route = createNovelAgentRoute(store, llm, writer)
  const server = createServer((req, res) => { void route.handler(req, res) })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port
  const call = async (path, { method = 'GET', body, raw = false } = {}) => {
    const response = await fetch(`http://127.0.0.1:${port}/novelagent-api/${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
    if (raw) return { status: response.status, headers: response.headers, text: await response.text() }
    const data = await response.json().catch(() => ({}))
    return { status: response.status, json: data, headers: response.headers }
  }
  try {
    await fn({ call, store, writer, dir })
  } finally {
    writer.dispose()
    await new Promise(resolve => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  }
}

test('plugin apply registers the NovelAgent browser API route for DSH 0.4', () => {
  const dir = mkdtempSync(join(tmpdir(), 'novelagent-plugin-test-'))
  let route = null
  let disposed = false
  const ctx = {
    effect(fn) { const d = fn(); return d },
    get() { return undefined },
    inject(names, callback) {
      assert.deepEqual(names, ['webServer'])
      callback({ webServer: { register(value) { route = value; return () => { disposed = true } } }, effect(fn) { fn() } })
    },
  }
  apply(ctx, { libraryDir: dir })
  assert.equal(name, 'novelagent')
  assert.ok(route)
  assert.equal(route.path, '/novelagent-api')
  assert.equal(route.kind, 'prefix')
  assert.equal(route.auth, 'required')
  rmSync(dir, { recursive: true, force: true })
})

test('route handles project setup, chapters, AI fill, polish, continue, memory, plot chain, and export', async () => {
  await withServer(async ({ call, store }) => {
    const models = await call('models')
    assert.equal(models.status, 200)
    assert.equal(models.json.providers[0].id, 'fake')
    assert.equal(models.json.providers[0].models[0].id, 'fake-model')
    assert.equal(models.json.providers[0].models[0].reasoningEfforts.length, 2)
    assert.equal(models.json.defaultSelection.provider, 'fake')
    assert.equal(models.json.overrideSelection, null)
    const selected = await call('model', { method: 'PUT', body: { provider: 'fake', model: 'fake-model', reasoningEffort: 'high' } })
    assert.equal(selected.status, 200)
    assert.equal(selected.json.overrideSelection.reasoningEffort, 'high')
    assert.equal(selected.json.effectiveSelection.reasoningEffort, 'high')
    assert.match(selected.json.model, /high/)
    const modelAfter = await call('models')
    assert.equal(modelAfter.json.overrideSelection.reasoningEffort, 'high')
    const restored = await call('model', { method: 'PUT', body: { use_default: true } })
    assert.equal(restored.status, 200)
    assert.equal(restored.json.overrideSelection, null)
    assert.equal(restored.json.effectiveSelection.reasoningEffort, 'low')

    const created = await call('projects', { method: 'POST', body: { title: '雨夜来客', genre: '悬疑', synopsis: '林夏调查旧码头。' } })
    assert.equal(created.status, 201)
    const projectId = created.json.project.id
    assert.match(projectId, /^[a-f0-9]{8}$/)

    const patched = await call(`projects/${projectId}`, { method: 'PATCH', body: { characters: [{ name: '林夏', role: '主角' }], style: { narrative_voice: '第三人称限知' } } })
    assert.equal(patched.status, 200)
    assert.equal(patched.json.project.style.narrative_voice, '第三人称限知')

    const filled = await call(`projects/${projectId}/ai-fill/characters`, { method: 'POST', body: {} })
    assert.equal(filled.status, 200)
    assert.equal(filled.json.project.characters[0].name, '林夏')
    assert.equal(filled.json.project.characters[0].goals[0], '查清真相')

    const saved1 = await call(`projects/${projectId}/chapters`, { method: 'POST', body: { chapter_num: 1, title: '第一章 雨夜', content: '雨一直下。', outline: '雨夜开场', summary: '' } })
    assert.equal(saved1.status, 201)
    assert.equal(saved1.json.chapter.active_version, 1)
    const saved2 = await call(`projects/${projectId}/chapters/1`, { method: 'PUT', body: { title: '第一章 雨夜', content: '雨一直下，码头空无一人。', outline: '雨夜开场', summary: '林夏来到码头。' } })
    assert.equal(saved2.status, 200)
    assert.equal(saved2.json.chapter.active_version, 2)
    assert.equal(saved2.json.chapter.versions.length, 2)
    const version1 = await call(`projects/${projectId}/chapters/1?version=1`)
    assert.equal(version1.json.chapter.content, '雨一直下。')
    assert.equal(version1.json.chapter.selected_version, 1)

    const polished = await call(`projects/${projectId}/polish`, { method: 'POST', body: { content: '雨一直下。', title: '第一章 雨夜', outline: '雨夜开场' } })
    assert.equal(polished.status, 200)
    assert.match(polished.json.content, /旧码头/)

    const continued = await call(`projects/${projectId}/continue`, { method: 'POST', body: { content: '雨一直下。', title: '第一章 雨夜', outline: '雨夜开场', max_words: 300 } })
    assert.equal(continued.status, 200)
    assert.match(continued.json.text, /脚步声/)

    const refreshed = await call(`projects/${projectId}/memory/refresh`, { method: 'POST', body: {} })
    assert.equal(refreshed.status, 200)
    assert.match(refreshed.json.memory.story_summary, /旧码头/)
    assert.equal(refreshed.json.memory.foreshadowing[0].status, 'active')
    const clueId = refreshed.json.memory.foreshadowing[0].id
    const resolved = await call(`projects/${projectId}/memory/foreshadowing/${clueId}/resolve`, { method: 'PUT', body: { resolved_chapter: 1 } })
    assert.equal(resolved.status, 200)
    assert.equal(resolved.json.project.memory.foreshadowing[0].status, 'resolved')

    const chain = await call(`projects/${projectId}/plot-chain/1`, { method: 'POST', body: {} })
    assert.equal(chain.status, 200)
    assert.equal(chain.json.nodes.length, 2)
    assert.equal(chain.json.chain.chapter_num, 1)

    const job = await call(`projects/${projectId}/generate`)
    assert.equal(job.status, 200)
    assert.equal(job.json.job, null)

    const exported = await call(`projects/${projectId}/export?format=md`, { raw: true })
    assert.equal(exported.status, 200)
    assert.match(exported.text, /雨夜来客/)
    assert.match(exported.text, /雨一直下，码头空无一人/)

    const deleted = await call(`projects/${projectId}`, { method: 'DELETE' })
    assert.equal(deleted.status, 200)
    assert.equal(store.listProjects().length, 0)

    const missing = await call(`projects/${projectId}`)
    assert.equal(missing.status, 404)
  })
})
