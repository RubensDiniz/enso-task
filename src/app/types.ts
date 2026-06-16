export type TabType = 'Unread' | 'All' | 'Trash'

export type NotificationType = {
  id: string
  icon: 'mention' | 'comment' | 'lead' | 'assign' | 'task' | 'cal' | 'permit' | 'payment' | 'doc' | 'inspect' | 'done'
  temp: 'action' | 'done' | 'info'
  group: 'today' | 'week' | 'older'
  action: boolean
  slack?: boolean
  read: boolean
  timestamp: Date
  title: string
  sub: string
  mention: boolean
  domain: 'Leads' | 'Clients' | 'Projects' | 'System'
  trashed?: boolean
}

export type NotificationRowProps = {
  notification: NotificationType
  isSelected: boolean
  onToggleSelect: (id: string) => void
  onRead: (id: string) => void
  onTrash: (id: string) => void
  isTrash?: boolean
  onRestore?: (id: string) => void
}

export type FilterType = 'All' | 'Action needed' | '@Mentions' | 'Leads' | 'Clients' | 'Projects' | 'System'