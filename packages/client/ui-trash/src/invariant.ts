/**
 * Package-owned invariant companion for `@deepseek-ai/dsh-client-ui-trash`.
 * @module @deepseek-ai/dsh-client-ui-trash/invariant
 */

import type { Context } from '@deepseek-ai/cordis'
import type { InvariantInstaller } from '@deepseek-ai/dsh-invariants'

const PACKAGE_NAME = '@deepseek-ai/dsh-client-ui-trash'

/** Cordis companion plugin name. */
export const name = 'client-ui-trash-invariant'
/** Service required before the companion can reserve package ownership. */
export const inject = ['invariants']

/**
 * No runtime invariant: the trash panel is a pure viewer over the archive
 * set the workspace registry already projects (`archivedSessionIds` and the
 * session list). It owns no cross-plugin mutable state and emits no cordis
 * events; visibility is asserted directly by the package's component specs.
 */
const install: InvariantInstaller = () => {}

/**
 * Register this package's invariant companion.
 * @param ctx - Cordis context carrying the invariant service.
 * @returns the installed registration's disposer after setup succeeds.
 */
export const apply = (ctx: Context): Promise<() => void> =>
  Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install))
