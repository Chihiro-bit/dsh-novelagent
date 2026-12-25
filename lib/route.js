import { NovelAgentError } from './store.js'
import { listNovelAgentModels } from './llm.js'
import {
  aiFillSection,
  continueText,
  generatePlotChain,
  polishText,
  refreshMemory,
} from './ai.js'

export const NOVELAGENT_API_PREFIX = '/novelagent-api'
const MAX_BODY_BYTES = 4 * 1024 * 1024
const FILL_ALL_SECTIONS = ['novel_basics', 'characters', 'worldbuilding', 'plot', 'style']

function sendJson(res, status, payload) {
  const body = `${JSON.stringify(payload)}\n`
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  res.end(body)
}

async function readJsonBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buffer.length
    if (size > MAX_BODY_BYTES) throw new NovelAgentError('请求体过大', 413, 'body-too-large')
    chunks.push(buffer)
  }
  if (size === 0) return {}
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not object')
    return parsed
  } catch {
    throw new NovelAgentError('请求体不是有效的 JSON 对象', 400, 'invalid-json')
  }
}

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment)
  } catch {
    throw new NovelAgentError('URL 编码无效', 400, 'invalid-url')
  }
}

function requireProjectId(store, id) {
  const value = String(id || '').trim()
  store.getProject(value)
  return value
}

function sseWrite(res, event, data) {
  if (res.writableEnded || res.destroyed) return
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
}

export function createNovelAgentRoute(store, llm, writer) {
  return {
    kind: 'prefix',
    path: NOVELAGENT_API_PREFIX,
    auth: 'required',
    async handler(req, res) {
      try {
        const method = String(req.method ?? 'GET').toUpperCase()
        const url = new URL(req.url ?? '/', 'http://127.0.0.1')
        if (!url.pathname.startsWith(NOVELAGENT_API_PREFIX)) throw new NovelAgentError('接口不存在', 404)
        const tail = url.pathname.slice(NOVELAGENT_API_PREFIX.length).replace(/^\/+|\/+$/g, '')
        const segments = tail === '' ? [] : tail.split('/').map(decodeSegment)

        if (segments.length === 0) {
          if (method !== 'GET') throw new NovelAgentError('不支持的请求方法', 405)
          sendJson(res, 200, { ok: true, model: llm.modelLabel(), library: store.libraryDir })
          return
        }
        if (segments.length === 1 && segments[0] === 'models') {
          if (method !== 'GET') throw new NovelAgentError('不支持的请求方法', 405)
          const providers = await listNovelAgentModels(llm.getService())
          sendJson(res, 200, {
            ok: true,
            providers,
            defaultSelection: llm.defaultSelection(),
            overrideSelection: llm.getOverrideSelection(),
            effectiveSelection: llm.effectiveSelection(),
            model: llm.modelLabel(),
          })
          return
        }
        if (segments.length === 1 && segments[0] === 'model') {
          if (method !== 'PUT') throw new NovelAgentError('不支持的请求方法', 405)
          const body = await readJsonBody(req)
          if (body.use_default === true || body.useDefault === true) {
            store.setModelSelection(null)
            sendJson(res, 200, {
              ok: true,
              overrideSelection: null,
              effectiveSelection: llm.effectiveSelection(),
              model: llm.modelLabel(),
            })
            return
          }
          if (typeof body.provider !== 'string' || body.provider.trim() === '' || typeof body.model !== 'string' || body.model.trim() === '') {
            throw new NovelAgentError('选择模型需要提供 provider 和 model。', 400, 'invalid-model-selection')
          }
          const selection = store.setModelSelection({
            provider: body.provider,
            model: body.model,
            reasoningEffort: typeof body.reasoningEffort === 'string' ? body.reasoningEffort.trim() : '',
          })
          sendJson(res, 200, {
            ok: true,
            overrideSelection: selection,
            effectiveSelection: llm.effectiveSelection(),
            model: llm.modelLabel(),
          })
          return
        }
        if (segments[0] !== 'projects') throw new NovelAgentError('接口不存在', 404)

        if (segments.length === 1) {
          if (method === 'GET') {
            sendJson(res, 200, { ok: true, projects: store.listProjects(), model: llm.modelLabel() })
            return
          }
          if (method === 'POST') {
            const body = await readJsonBody(req)
            const project = store.createProject(body)
            sendJson(res, 201, { ok: true, project, model: llm.modelLabel() })
            return
          }
          throw new NovelAgentError('不支持的请求方法', 405)
        }

        const id = requireProjectId(store, segments[1])
        if (segments.length === 2) {
          if (method === 'GET') {
            sendJson(res, 200, { ok: true, project: store.getProject(id), model: llm.modelLabel() })
            return
          }
          if (method === 'PATCH' || method === 'PUT') {
            const body = await readJsonBody(req)
            const project = store.updateProject(id, body)
            sendJson(res, 200, { ok: true, project })
            return
          }
          if (method === 'DELETE') {
            const result = store.deleteProject(id)
            sendJson(res, 200, { ok: true, ...result })
            return
          }
          throw new NovelAgentError('不支持的请求方法', 405)
        }

        const resource = segments[2]

        if (resource === 'ai-fill') {
          if (method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
          if (segments[3] === 'all') {
            const body = await readJsonBody(req)
            const project = store.getProject(id)
            llm._resolve()
            res.writeHead(200, {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache, no-transform',
              'Connection': 'keep-alive',
              'X-Accel-Buffering': 'no',
            })
            const controller = new AbortController()
            res.on('close', () => { if (!res.writableEnded) controller.abort() })
            try {
              sseWrite(res, 'progress', { section: 'all', status: 'started', message: `开始为《${project.novel.title || project.name}》生成全套设定…` })
              for (const section of FILL_ALL_SECTIONS) {
                if (controller.signal.aborted) break
                sseWrite(res, 'progress', { section, status: 'generating', message: `正在生成${section}…` })
                const result = await aiFillSection(store, id, section, llm, {
                  signal: controller.signal,
                  onProgress: async message => { sseWrite(res, 'progress', { section, status: 'generating', message }) },
                })
                sseWrite(res, 'section_done', { section, status: 'done', data: section === 'novel_basics' ? result.data : undefined, message: `${section} 已生成` })
              }
              if (controller.signal.aborted) {
                sseWrite(res, 'done', { stopped: true, message: '已停止生成。' })
              } else {
                store.updateProject(id, { name: store.getProject(id).novel.title || project.name })
                sseWrite(res, 'done', { message: '全部设定生成完成。' })
              }
            } catch (error) {
              sseWrite(res, 'error', { message: error && error.message ? error.message : String(error) })
            } finally {
              res.end()
            }
            return
          }
          const section = segments[3]
          if (!section || segments.length !== 4) throw new NovelAgentError('缺少 AI 补全分区', 400)
          const result = await aiFillSection(store, id, section, llm, {})
          sendJson(res, 200, { ok: true, project: result.project, data: result.data, section })
          return
        }

        if (resource === 'chapters') {
          if (segments.length === 3) {
            if (method === 'GET') {
              sendJson(res, 200, { ok: true, chapters: store.listChapters(id) })
              return
            }
            if (method === 'POST') {
              const body = await readJsonBody(req)
              const result = store.saveChapter(id, body.chapter_num, body)
              sendJson(res, 201, { ok: true, chapter: result.chapter, project: result.project })
              return
            }
            throw new NovelAgentError('不支持的请求方法', 405)
          }
          if (segments.length === 4) {
            const number = Number(segments[3])
            if (method === 'GET') {
              const version = url.searchParams.get('version')
              sendJson(res, 200, { ok: true, chapter: store.getChapter(id, number, version) })
              return
            }
            if (method === 'DELETE') {
              const result = store.deleteChapter(id, number)
              sendJson(res, 200, { ok: true, ...result })
              return
            }
            if (method === 'PUT' || method === 'PATCH' || method === 'POST') {
              const body = await readJsonBody(req)
              const result = store.saveChapter(id, number, body)
              sendJson(res, 200, { ok: true, chapter: result.chapter, project: result.project })
              return
            }
            throw new NovelAgentError('不支持的请求方法', 405)
          }
          throw new NovelAgentError('接口不存在', 404)
        }

        if (resource === 'memory') {
          if (segments.length === 3) {
            if (method === 'GET') {
              sendJson(res, 200, { ok: true, memory: store.getProject(id).memory })
              return
            }
            throw new NovelAgentError('不支持的请求方法', 405)
          }
          if (segments.length === 4 && segments[3] === 'refresh') {
            if (method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
            const project = store.getProject(id)
            const memory = await refreshMemory(project, llm, {})
            store.saveMemory(id, memory)
            const updated = store.getProject(id)
            sendJson(res, 200, { ok: true, project: updated, memory: updated.memory })
            return
          }
          if (segments.length === 6 && segments[3] === 'foreshadowing' && segments[5] === 'resolve') {
            if (method !== 'PUT' && method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
            const body = await readJsonBody(req)
            const project = store.getProject(id)
            const fid = String(segments[4])
            const item = project.memory.foreshadowing.find(entry => entry.id === fid)
            if (!item) throw new NovelAgentError('伏笔不存在', 404, 'foreshadowing-not-found')
            item.status = 'resolved'
            item.resolved_chapter = Number.isInteger(Number(body.resolved_chapter)) ? Number(body.resolved_chapter) : item.resolved_chapter
            store.saveMemory(id, project.memory)
            sendJson(res, 200, { ok: true, project: store.getProject(id) })
            return
          }
          throw new NovelAgentError('接口不存在', 404)
        }

        if (resource === 'plot-chain') {
          if (segments.length === 3) {
            if (method !== 'GET') throw new NovelAgentError('不支持的请求方法', 405)
            sendJson(res, 200, { ok: true, chains: store.getProject(id).plot_chains, chapters: store.listChapters(id) })
            return
          }
          if (segments.length === 4) {
            if (method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
            const number = Number(segments[3])
            const chapter = store.getChapter(id, number)
            if (!chapter.content.trim()) throw new NovelAgentError(`第 ${number} 章还没有正文。`, 400, 'no-content')
            const project = store.getProject(id)
            const nodes = await generatePlotChain(project, number, chapter.content, llm, {})
            const chain = store.savePlotChain(id, number, nodes)
            sendJson(res, 200, { ok: true, chain, nodes, project: store.getProject(id) })
            return
          }
          throw new NovelAgentError('接口不存在', 404)
        }

        if (resource === 'polish') {
          if (method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
          const body = await readJsonBody(req)
          if (typeof body.content !== 'string' || body.content.trim() === '') throw new NovelAgentError('请先输入需要润色的正文。', 400)
          const project = store.getProject(id)
          const content = await polishText(project, { content: body.content, title: body.title, outline: body.outline }, llm, {})
          sendJson(res, 200, { ok: true, content })
          return
        }

        if (resource === 'continue') {
          if (method !== 'POST') throw new NovelAgentError('不支持的请求方法', 405)
          const body = await readJsonBody(req)
          if (typeof body.content !== 'string' || body.content.trim() === '') throw new NovelAgentError('请先输入已有正文，再让 AI 续写。', 400)
          const project = store.getProject(id)
          const text = await continueText(project, { content: body.content, title: body.title, outline: body.outline, maxWords: Number(body.max_words) || 800 }, llm, {})
          sendJson(res, 200, { ok: true, text })
          return
        }

        if (resource === 'generate') {
          if (segments.length !== 3) throw new NovelAgentError('接口不存在', 404)
          if (method === 'GET') {
            sendJson(res, 200, { ok: true, job: writer.status(id), model: llm.modelLabel() })
            return
          }
          if (method === 'POST') {
            const body = await readJsonBody(req)
            const job = writer.start(id, body)
            sendJson(res, 202, { ok: true, job })
            return
          }
          if (method === 'DELETE') {
            const job = writer.cancel(id)
            sendJson(res, 200, { ok: true, job })
            return
          }
          throw new NovelAgentError('不支持的请求方法', 405)
        }

        if (resource === 'export' && segments.length === 3) {
          if (method !== 'GET') throw new NovelAgentError('不支持的请求方法', 405)
          const format = url.searchParams.get('format') || 'md'
          const exported = store.exportProject(id, format)
          res.writeHead(200, {
            'Content-Type': exported.content_type,
            'Content-Length': Buffer.byteLength(exported.content),
            'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(exported.filename)}`,
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          })
          res.end(exported.content)
          return
        }

        throw new NovelAgentError('接口不存在', 404)
      } catch (error) {
        if (res.headersSent) {
          try { res.end() } catch { /* response already closed */ }
          return
        }
        const status = error instanceof NovelAgentError ? error.status : 500
        if (status >= 500) console.error('[novelagent] API error:', error)
        sendJson(res, status, {
          ok: false,
          error: error instanceof Error && error.message ? error.message : '请求失败',
          ...(error instanceof NovelAgentError && error.code ? { code: error.code } : {}),
        })
      }
    },
  }
}
