import { randomUUID } from 'node:crypto'
import { NovelAgentError } from './store.js'

const NON_RETRYABLE = new Set([
  'MISSING_CREDENTIAL', 'INVALID_CREDENTIAL', 'AUTH', 'NO_ADAPTER', 'CONTEXT_WINDOW_EXCEEDED',
  'INVALID_MODEL_INFO', 'INVALID_CONFIG', 'BAD_REQUEST', 'HTTP_400', 'HTTP_401', 'HTTP_403',
  'HTTP_404', 'HTTP_422', 'QUOTA', 'ACCOUNT_QUOTA',
])

export function abortError(message = '生成已停止。') {
  const error = new Error(message)
  error.name = 'AbortError'
  return error
}

export function isAbort(error, signal) {
  return Boolean(signal && signal.aborted) || Boolean(error && error.name === 'AbortError')
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal && signal.aborted) return reject(abortError())
    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(abortError())
    }
    if (signal) signal.addEventListener('abort', onAbort, { once: true })
  })
}

export function cleanModelText(value) {
  return String(value ?? '')
    .replace(/^\uFEFF/, '')
    .trim()
    .replace(/^```[^\n]*\n?/, '')
    .replace(/\n?```$/, '')
    .trim()
}

export function appendContinuation(existing, addition) {
  let next = cleanModelText(addition)
  if (next === '') return existing
  const max = Math.min(600, existing.length, next.length)
  for (let length = max; length >= 24; length -= 1) {
    if (existing.slice(-length) === next.slice(0, length)) {
      next = next.slice(length)
      break
    }
  }
  return existing + next
}

export function extractJson(value) {
  const source = cleanModelText(value)
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(source)
  const text = fenced ? fenced[1] : source
  const starts = ['[', '{'].map(char => text.indexOf(char)).filter(index => index >= 0)
  if (starts.length === 0) return null
  const candidate = text.slice(Math.min(...starts))
  for (let end = candidate.length; end >= 1; end -= 1) {
    if (!/[\]}]$/.test(candidate.slice(0, end))) continue
    try {
      return JSON.parse(candidate.slice(0, end))
    } catch {
      // Try a shorter balanced prefix.
    }
  }
  return null
}

export class NovelAgentLlm {
  constructor(options = {}) {
    this.getLlm = typeof options.getLlm === 'function' ? options.getLlm : () => undefined
    this.getDefaultSelection = typeof options.getDefaultSelection === 'function' ? options.getDefaultSelection : () => undefined
    this.getOverride = typeof options.getOverride === 'function' ? options.getOverride : () => null
    this.retryDelays = Array.isArray(options.retryDelays) ? [...options.retryDelays] : [900, 2400]
  }

  getService() {
    return this.getLlm()
  }

  defaultSelection() {
    try {
      const selection = this.getDefaultSelection()
      if (!selection || typeof selection.provider !== 'string' || typeof selection.model !== 'string' || !selection.provider || !selection.model) return null
      return {
        provider: selection.provider,
        model: selection.model,
        reasoningEffort: typeof selection.reasoningEffort === 'string' ? selection.reasoningEffort : '',
      }
    } catch {
      return null
    }
  }

  getOverrideSelection() {
    try {
      const override = this.getOverride()
      if (!override || typeof override.provider !== 'string' || typeof override.model !== 'string' || !override.provider.trim() || !override.model.trim()) return null
      return {
        provider: override.provider.trim(),
        model: override.model.trim(),
        reasoningEffort: typeof override.reasoningEffort === 'string' ? override.reasoningEffort.trim() : '',
      }
    } catch {
      return null
    }
  }

  _resolve() {
    const llm = this.getLlm()
    if (!llm || typeof llm.stream !== 'function') {
      throw new NovelAgentError('AI 写作服务未就绪：请先在 DSH 中配置默认模型与可用凭据。', 503, 'ai-unavailable')
    }
    const defaults = this.getDefaultSelection() || {}
    const override = this.getOverrideSelection()
    const provider = override ? override.provider : defaults.provider
    const model = override ? override.model : defaults.model
    if (!provider || !model) {
      throw new NovelAgentError('AI 写作服务未就绪：请先在 DSH 中配置默认模型。', 503, 'ai-unavailable')
    }
    let reasoningEffort = ''
    if (override) reasoningEffort = override.reasoningEffort
    else if (typeof defaults.reasoningEffort === 'string') reasoningEffort = defaults.reasoningEffort.trim()
    return {
      llm,
      selection: {
        provider,
        model,
        ...(reasoningEffort ? { reasoningEffort } : {}),
      },
    }
  }

  effectiveSelection() {
    try {
      const { selection } = this._resolve()
      return {
        provider: selection.provider,
        model: selection.model,
        reasoningEffort: selection.reasoningEffort || '',
      }
    } catch {
      return null
    }
  }

  modelLabel() {
    try {
      const { selection } = this._resolve()
      return `${selection.provider}/${selection.model}${selection.reasoningEffort ? ' · ' + selection.reasoningEffort : ''}`
    } catch {
      return ''
    }
  }

  async _stream(llm, selection, system, messages, signal, sessionId) {
    let text = ''
    const blocks = []
    let finish = null
    for await (const chunk of llm.stream({
      provider: selection.provider,
      model: selection.model,
      sessionId,
      ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
      system,
      messages,
      ...(signal ? { signal } : {}),
    })) {
      if (signal && signal.aborted) throw abortError()
      if (!chunk || typeof chunk !== 'object') continue
      if (chunk.type === 'text-delta') text += chunk.text || ''
      else if (chunk.type === 'block-end' && chunk.block && chunk.block.type === 'text') blocks.push(chunk.block.text || '')
      else if (chunk.type === 'finish') finish = chunk.reason
    }
    if (signal && signal.aborted) throw abortError()
    if (!text && blocks.length > 0) text = blocks.join('')
    if (!finish) throw new NovelAgentError('模型流没有返回结束标记。', 502, 'ai-no-finish')
    if (finish.kind === 'error') {
      const code = finish.failure && finish.failure.code ? finish.failure.code : 'ai-model-error'
      const message = finish.failure && finish.failure.message ? finish.failure.message : `模型请求失败（${code}）。`
      const error = new NovelAgentError(`模型请求失败：${message}`, 502, code)
      error.retryable = !NON_RETRYABLE.has(code)
      throw error
    }
    if (finish.kind === 'aborted') throw abortError()
    return { text, finish: finish.kind }
  }

  async _call(system, messages, { signal, sessionId } = {}) {
    const { llm, selection } = this._resolve()
    const sid = sessionId || `novelagent-${randomUUID()}`
    const attempts = 1 + this.retryDelays.length
    let lastError = null
    for (let index = 0; index < attempts; index += 1) {
      if (signal && signal.aborted) throw abortError()
      try {
        return await this._stream(llm, selection, system, messages, signal, sid)
      } catch (error) {
        if (isAbort(error, signal)) throw abortError()
        lastError = error
        if (index >= attempts - 1 || error?.retryable === false) break
        await delay(this.retryDelays[index], signal)
      }
    }
    throw lastError || new NovelAgentError('模型请求失败。', 502, 'ai-model-error')
  }

  async complete({ system = '', prompt, signal, sessionId }) {
    const result = await this._call(system, [{ role: 'user', content: [{ type: 'text', text: String(prompt ?? '') }] }], { signal, sessionId })
    const output = cleanModelText(result.text)
    if (!output) throw new NovelAgentError('模型返回了空内容。', 502, 'ai-empty')
    return output
  }

  async completeLong({ system = '', prompt, signal, sessionId, maxContinuations = 5 }) {
    const sid = sessionId || `novelagent-${randomUUID()}`
    const firstMessages = [{ role: 'user', content: [{ type: 'text', text: String(prompt ?? '') }] }]
    let combined = ''
    for (let round = 0; round <= maxContinuations; round += 1) {
      if (signal && signal.aborted) throw abortError()
      let messages = firstMessages
      if (round > 0) {
        messages = [
          ...firstMessages,
          {
            role: 'user',
            content: [{
              type: 'text',
              text: [
                '请紧接着下面这段已写内容的末尾继续写。只输出新增内容，不要重复已有文字，不要输出说明、标题或代码块。',
                '',
                '已写内容末尾：',
                combined.slice(-1800),
              ].join('\n'),
            }],
          },
        ]
      }
      const result = await this._call(system, messages, { signal, sessionId: sid })
      const addition = cleanModelText(result.text)
      combined = round === 0 ? addition : appendContinuation(combined, addition)
      if (signal && signal.aborted) throw abortError()
      if (result.finish === 'stop') break
      if (result.finish === 'max-tokens') {
        if (round >= maxContinuations) throw new NovelAgentError('模型多次续写后仍未结束，请稍后重试。', 502, 'ai-truncated')
        continue
      }
      throw new NovelAgentError(`模型未能正常完成（结束原因：${result.finish}）。`, 502, 'ai-generation-failed')
    }
    const output = cleanModelText(combined)
    if (!output) throw new NovelAgentError('模型返回了空内容。', 502, 'ai-empty')
    return output
  }
}

/**
 * Build the provider/model/reasoning effort catalog available in this DSH profile.
 * Per-provider and per-model metadata failures are isolated.
 */
export async function listNovelAgentModels(llm) {
  if (!llm || typeof llm.listProviders !== 'function') return []
  let providers = []
  try {
    providers = llm.listProviders()
  } catch (error) {
    throw new NovelAgentError(`读取模型提供方失败：${error && error.message ? error.message : String(error)}`, 502, 'models-unavailable')
  }
  const result = []
  for (const provider of Array.isArray(providers) ? providers : []) {
    if (!provider || typeof provider.id !== 'string' || !provider.id.trim()) continue
    const id = provider.id.trim()
    const name = typeof provider.name === 'string' && provider.name.trim() ? provider.name.trim() : id
    let models = []
    try {
      models = typeof llm.listModels === 'function' ? await llm.listModels(id) : []
    } catch (error) {
      result.push({ id, name, models: [], error: error && error.message ? error.message : String(error) })
      continue
    }
    const normalized = []
    for (const model of Array.isArray(models) ? models : []) {
      if (!model || typeof model.id !== 'string' || !model.id.trim()) continue
      const modelId = model.id.trim()
      let reasoningEfforts = []
      let defaultReasoningEffort = null
      let reasoningError = null
      if (typeof llm.resolveModelInfo === 'function') {
        try {
          const info = await llm.resolveModelInfo(id, modelId)
          const efforts = info && info.reasoning && Array.isArray(info.reasoning.efforts) ? info.reasoning.efforts : []
          reasoningEfforts = efforts.map(effort => ({
            id: String(effort.id),
            name: typeof effort.name === 'string' && effort.name ? effort.name : String(effort.id),
            description: typeof effort.description === 'string' ? effort.description : '',
          }))
          if (info && info.reasoning && info.reasoning.defaultEffort) defaultReasoningEffort = String(info.reasoning.defaultEffort)
        } catch (error) {
          reasoningError = error && error.message ? error.message : String(error)
        }
      }
      normalized.push({
        id: modelId,
        name: typeof model.name === 'string' && model.name ? model.name : modelId,
        description: typeof model.description === 'string' ? model.description : '',
        reasoningEfforts,
        defaultReasoningEffort,
        ...(reasoningError ? { reasoningError } : {}),
      })
    }
    result.push({ id, name, models: normalized })
  }
  return result
}
