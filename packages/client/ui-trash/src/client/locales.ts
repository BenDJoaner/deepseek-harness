export const en = {
  'trash.label': 'Trash',
  'trash.title': 'Archived Sessions',
  'trash.empty': 'No archived sessions',
  'trash.restore': 'Restore',
  'trash.delete': 'Delete',
  'trash.deleteConfirm': 'Delete this session permanently?',
  'trash.clearAll': 'Clear All',
  'trash.clearAllConfirm': 'Delete all archived sessions permanently? This cannot be undone.',
  'trash.sessionTitle': 'Untitled Session',
}

export const zh = {
  'trash.label': '回收站',
  'trash.title': '已归档会话',
  'trash.empty': '暂无归档会话',
  'trash.restore': '恢复',
  'trash.delete': '删除',
  'trash.deleteConfirm': '确定永久删除此会话？',
  'trash.clearAll': '清空回收站',
  'trash.clearAllConfirm': '确定永久删除所有归档会话？此操作不可恢复。',
  'trash.sessionTitle': '未命名会话',
}

export type TrashKey = keyof typeof en
