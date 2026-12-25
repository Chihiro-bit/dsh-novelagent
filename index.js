import { NovelAgentStore, resolveLibraryDir } from './lib/store.js'
import { NovelAgentLlm } from './lib/llm.js'
import { NovelAgentWriter } from './lib/writer.js'
import { createNovelAgentRoute } from './lib/route.js'

export const name = 'novelagent'

export function apply(ctx, config = {}) {
  const store = new NovelAgentStore(resolveLibraryDir(config))
  const llm = new NovelAgentLlm({
    getLlm: () => ctx.get('llm'),
    getOverride: () => store.getModelSelection(),
    getDefaultSelection: () => {
      const defaults = ctx.get('agentDefaultModel')
      return defaults ? defaults.currentSelection() : undefined
    },
  })
  const writer = new NovelAgentWriter(store, llm)
  ctx.effect(() => () => writer.dispose(), 'novelagent: writer')

  ctx.inject(['webServer'], webCtx => {
    webCtx.effect(
      () => webCtx.webServer.register(createNovelAgentRoute(store, llm, writer)),
      'novelagent: browser API',
    )
  })
}
