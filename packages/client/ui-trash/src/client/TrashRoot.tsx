/**
 * Trash panel: displays archived sessions and provides restore/delete actions.
 */
import { useState } from 'react'
import clsx from 'clsx'
import { Modal, Button, Tooltip, IconTrashOutline16 } from '@deepseek-ai/dsh-client-ui-primitives'
import type { SessionId } from '@deepseek-ai/dsh-client-runtime/client'
import css from './TrashRoot.module.css'

export interface TrashRootProps {
  wide: boolean
  t: (key: string) => string
  archivedSessions: readonly { id: SessionId; title?: string; updatedAt: number }[]
  onRestore: (sessionId: SessionId) => Promise<void>
  onDelete: (sessionId: SessionId) => Promise<void>
  onClearAll: () => Promise<void>
}

export function TrashRoot({
  wide,
  t,
  archivedSessions,
  onRestore,
  onDelete,
  onClearAll,
}: TrashRootProps) {
  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState<SessionId | null>(null)
  const [restoring, setRestoring] = useState<SessionId | null>(null)
  const [clearing, setClearing] = useState(false)

  const handleRestore = async (sessionId: SessionId) => {
    setRestoring(sessionId)
    try {
      await onRestore(sessionId)
    } finally {
      setRestoring(null)
    }
  }

  const handleDelete = async (sessionId: SessionId) => {
    if (!confirm(t('trash.deleteConfirm'))) return
    setDeleting(sessionId)
    try {
      await onDelete(sessionId)
    } finally {
      setDeleting(null)
    }
  }

  const handleClearAll = async () => {
    if (archivedSessions.length === 0) return
    if (!confirm(t('trash.clearAllConfirm'))) return
    setClearing(true)
    try {
      await onClearAll()
    } finally {
      setClearing(false)
    }
  }

  return (
    <>
      <Tooltip label={t('trash.label')} delayMs={500} disabled={wide}>
        <button
          type="button"
          className={clsx(css.trigger, !wide && css.rail)}
          onClick={() => { setOpen(true) }}
        >
          <IconTrashOutline16 size={wide ? 16 : 18} />
          {wide && <span className={css.label}>{t('trash.label')}</span>}
        </button>
      </Tooltip>

      <Modal
        open={open}
        onClose={() => { setOpen(false) }}
        title={t('trash.title')}
      >
        <div className={css.content}>
          {archivedSessions.length === 0 ? (
            <div className={css.empty}>{t('trash.empty')}</div>
          ) : (
            <>
              <div className={css.header}>
                <span>{archivedSessions.length} sessions</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { void handleClearAll() }}
                  disabled={clearing}
                >
                  {t('trash.clearAll')}
                </Button>
              </div>
              <ul className={css.list}>
                {archivedSessions.map(session => (
                  <li key={session.id} className={css.item}>
                    <div className={css.sessionInfo}>
                      <div className={css.sessionTitle}>
                        {session.title || t('trash.sessionTitle')}
                      </div>
                      <div className={css.sessionMeta}>
                        {new Date(session.updatedAt).toLocaleString()}
                      </div>
                    </div>
                    <div className={css.actions}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { void handleRestore(session.id) }}
                        disabled={restoring === session.id || deleting === session.id}
                      >
                        {t('trash.restore')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { void handleDelete(session.id) }}
                        disabled={restoring === session.id || deleting === session.id}
                      >
                        {t('trash.delete')}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Modal>
    </>
  )
}
