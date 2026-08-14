/**
 * Trash plugin: displays archived sessions and provides restore/delete actions.
 * Registers the `sidebar.trash` occupant.
 */
import type { ClientContext, SessionId } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the sidebar slot declarations plus ctx.locale Context merge.
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { TrashRoot } from './TrashRoot.tsx'
import { en, zh, type TrashKey } from './locales.ts'

export type { TrashKey } from './locales.ts'
export type { TrashRootProps } from './TrashRoot.tsx'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** Trash panel copy. */
    trash: TrashKey
  }
}

/** Dictionary namespace owned by this plugin. */
const NS = 'trash'

/**
 * Required services (cordis fiber inject). The target slot is declared by
 * ui-sidebar's apply, whose activation order relative to this one is NOT
 * constrained; registration depends on the slot through `slots.inject()`.
 */
export const inject = ['slots', 'locale', 'workspaces', 'sessions']

/**
 * Register the trash trigger and panel once the slot declaration is on the
 * ledger.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-trash: dictionaries')

  const t = ctx.locale.bind(NS)

  ctx.slots.inject('sidebar.trash', () =>
    ctx.slots.register({
      name: 'sidebar.trash',
      locale: NS,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      inject: (): any => {
        // Get archived sessions
        const workspaceState = ctx.workspaces.list.getSnapshot()
        const sessionState = ctx.sessions.list.getSnapshot()
        const archivedIds = new Set(workspaceState.archivedSessionIds)

        const archivedSessions = sessionState.ids
          .filter(id => archivedIds.has(id))
          .map((id) => {
            const session = sessionState.byId[id]
            return session ? { id, title: session.title, updatedAt: session.updatedAt } : null
          })
          .filter((s): s is NonNullable<typeof s> => s !== null)

        return {
          t,
          archivedSessions,
          onRestore: (sessionId: SessionId) => {
            // TODO: requires host API for restoreSession
            console.warn('Restore session not yet implemented:', sessionId)
            alert('Restore functionality will be available in a future update')
            return Promise.resolve()
          },
          onDelete: (sessionId: SessionId) => {
            // TODO: requires host API for deleteSession
            console.warn('Delete session not yet implemented:', sessionId)
            alert('Delete functionality will be available in a future update')
            return Promise.resolve()
          },
          onClearAll: () => {
            // TODO: requires host API for deleteSession
            console.warn('Clear all not yet implemented')
            alert('Clear all functionality will be available in a future update')
            return Promise.resolve()
          },
        }
      },
    }, TrashRoot),
  )
}
