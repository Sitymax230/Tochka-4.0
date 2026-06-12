'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion'
import { X, Heart, MessageCircle, UserPlus, Swords, Share2, AtSign, MapPin, RefreshCw, Gift, Target, Zap, CheckCheck } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { notifications as mockNotifications, type Notification } from '@/lib/mock-data'
import { useNotifications, useMarkAllNotificationsRead } from '@/hooks/use-api'
import { formatRelativeTime, cn } from '@/lib/utils-tochka'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

// Notification icon mapping with colored backgrounds
function getNotificationIcon(icon: string, type: Notification['type']) {
  const iconClass = 'size-5'

  switch (icon) {
    case 'heart':
    case 'reaction':
      return <Heart className={cn(iconClass, 'text-red-500 fill-red-500')} />
    case 'comment':
      return <MessageCircle className={cn(iconClass, 'text-blue-500')} />
    case 'follow':
      return <UserPlus className={cn(iconClass, 'text-green-500')} />
    case 'duel':
      return <Swords className={cn(iconClass, 'text-orange-500')} />
    case 'share':
      return <Share2 className={cn(iconClass, 'text-cyan-500')} />
    case 'mention':
      return <AtSign className={cn(iconClass, 'text-purple-500')} />
    case 'kodex':
      return <Zap className={cn(iconClass, 'text-yellow-500')} />
    case 'beacon':
      return <MapPin className={cn(iconClass, 'text-blue-500')} />
    case 'update':
      return <RefreshCw className={cn(iconClass, 'text-gray-500')} />
    case 'sale':
      return <Gift className={cn(iconClass, 'text-pink-500')} />
    case 'challenge':
      return <Target className={cn(iconClass, 'text-emerald-500')} />
    default:
      if (type === 'social') return <Heart className={cn(iconClass, 'text-red-500')} />
      if (type === 'system') return <RefreshCw className={cn(iconClass, 'text-gray-500')} />
      return <Gift className={cn(iconClass, 'text-pink-500')} />
  }
}

// Get icon background color (more vibrant)
function getIconBg(icon: string, type: Notification['type']) {
  switch (icon) {
    case 'heart':
    case 'reaction':
      return 'bg-red-500/15'
    case 'comment':
      return 'bg-blue-500/15'
    case 'follow':
      return 'bg-green-500/15'
    case 'duel':
      return 'bg-orange-500/15'
    case 'share':
      return 'bg-cyan-500/15'
    case 'mention':
      return 'bg-purple-500/15'
    case 'kodex':
      return 'bg-yellow-500/15'
    case 'beacon':
      return 'bg-blue-500/15'
    case 'update':
      return 'bg-gray-500/15'
    case 'sale':
      return 'bg-pink-500/15'
    case 'challenge':
      return 'bg-emerald-500/15'
    default:
      if (type === 'social') return 'bg-red-500/15'
      if (type === 'system') return 'bg-blue-500/15'
      return 'bg-pink-500/15'
  }
}

// Filter type
type NotifFilter = 'all' | 'social' | 'system' | 'promo'

const filterTabs: { id: NotifFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'social', label: 'Социальные' },
  { id: 'system', label: 'Системные' },
  { id: 'promo', label: 'Промо' },
]

// ============================================
// Grouped Notification Item
// ============================================

interface GroupedNotification {
  id: string
  icon: string
  type: Notification['type']
  text: string
  count: number
  timestamp: string
  read: boolean
  originalIds: string[]
}

function groupNotifications(notifications: Notification[]): (Notification | GroupedNotification)[] {
  const groups: Map<string, GroupedNotification> = new Map()
  const result: (Notification | GroupedNotification)[] = []

  for (const notif of notifications) {
    // Group by icon+type for social notifications
    if (notif.type === 'social' && (notif.icon === 'heart' || notif.icon === 'reaction')) {
      const key = `${notif.icon}-${notif.type}`
      if (groups.has(key)) {
        const group = groups.get(key)!
        group.count += 1
        group.text = notif.text.replace(/.+(?=(поставил|поставила|оценил|оценила|нравится))/, '') || notif.text
        group.originalIds.push(notif.id)
        // Update to a grouped text
        const firstUser = notif.text.split(' ')[0]
        group.text = `${firstUser} и ещё ${group.count - 1} человек поставили ❤️`
      } else {
        groups.set(key, {
          id: `group-${key}`,
          icon: notif.icon,
          type: notif.type,
          text: notif.text,
          count: 1,
          timestamp: notif.timestamp,
          read: notif.read,
          originalIds: [notif.id],
        })
      }
    } else {
      result.push(notif)
    }
  }

  // Add grouped items at the beginning
  const groupedItems = Array.from(groups.values())
  return [...groupedItems, ...result]
}

// ============================================
// Notification Item with Swipe-to-Dismiss
// ============================================

function NotificationItem({
  notification,
  onDismiss,
  isGrouped = false,
  count,
}: {
  notification: Notification | GroupedNotification
  onDismiss: (id: string) => void
  isGrouped?: boolean
  count?: number
}) {
  const [dismissed, setDismissed] = useState(false)
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-100, 0], [0.5, 1])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -80) {
      setDismissed(true)
      const id = isGrouped ? (notification as GroupedNotification).originalIds[0] : notification.id
      setTimeout(() => onDismiss(id), 300)
    }
  }

  const handleDismiss = () => {
    setDismissed(true)
    setTimeout(() => onDismiss(notification.id), 300)
  }

  const icon = isGrouped ? (notification as GroupedNotification).icon : (notification as Notification).icon
  const type = notification.type

  return (
    <motion.div
      layout
      initial={{ opacity: 1, x: 0 }}
      animate={dismissed ? { opacity: 0, x: -100, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-xl"
    >
      {/* Swipe background */}
      <div className="absolute inset-0 swipe-dismiss-bg flex items-center justify-end pr-4">
        <X className="size-5 text-destructive/60" />
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.3, right: 0 }}
        onDragEnd={handleDragEnd}
        style={{ x, opacity }}
        className={cn(
          'relative flex gap-3 p-3 rounded-xl transition-colors cursor-grab active:cursor-grabbing',
          !notification.read ? 'bg-primary/5' : 'hover:bg-muted/30'
        )}
      >
        {/* Unread Indicator */}
        {!notification.read && (
          <div className="absolute left-1 top-1/2 -translate-y-1/2 size-2 rounded-full bg-primary" />
        )}

        {/* Icon with colored background */}
        <div
          className={cn(
            'size-10 rounded-full flex items-center justify-center flex-shrink-0',
            getIconBg(icon, type)
          )}
        >
          {getNotificationIcon(icon, type)}
          {/* Count badge for grouped */}
          {isGrouped && count && count > 1 && (
            <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-primary text-primary-foreground text-[9px] font-bold flex items-center justify-center">
              {count}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className={cn(
              'text-sm leading-snug',
              !notification.read ? 'font-semibold' : 'text-foreground'
            )}
          >
            {notification.text}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {formatRelativeTime(notification.timestamp)}
          </p>
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleDismiss}
          className="p-1.5 rounded-full hover:bg-muted transition-colors self-start flex-shrink-0"
          aria-label="Удалить"
        >
          <X className="size-3.5 text-muted-foreground" />
        </button>
      </motion.div>
    </motion.div>
  )
}

export function NotificationsScreen() {
  const { notificationsOpen, setNotificationsOpen, unreadNotifications, currentUserId } = useAppStore()
  const [activeFilter, setActiveFilter] = useState<NotifFilter>('all')
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())
  const [readIds, setReadIds] = useState<Set<string>>(new Set())

  // Fetch notifications from API, fallback to mock
  const notificationsQuery = useNotifications(currentUserId || 'user-1')
  const markAllReadMutation = useMarkAllNotificationsRead()

  const allNotifications: Notification[] = notificationsQuery.data?.notifications?.length
    ? notificationsQuery.data.notifications.map((n): Notification => ({
        id: n.id,
        type: n.type as Notification['type'],
        icon: n.icon,
        text: n.text,
        timestamp: n.timestamp,
        read: n.read,
        userId: n.userId,
      }))
    : mockNotifications

  // Filter notifications
  const filteredNotifications = useMemo(() =>
    allNotifications
      .filter((n) => !dismissedIds.has(n.id))
      .filter((n) => activeFilter === 'all' || n.type === activeFilter),
    [allNotifications, dismissedIds, activeFilter]
  )

  // Group notifications
  const displayItems = useMemo(() => groupNotifications(filteredNotifications), [filteredNotifications])

  const unreadCount = filteredNotifications.filter((n) => !n.read && !readIds.has(n.id)).length

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]))
  }

  const handleMarkAllRead = () => {
    const newReadIds = new Set(readIds)
    filteredNotifications.forEach((n) => {
      if (!n.read) newReadIds.add(n.id)
    })
    setReadIds(newReadIds)
    // Also mark as read on the server
    if (currentUserId) {
      markAllReadMutation.mutate(currentUserId)
    }
  }

  return (
    <AnimatePresence>
      {notificationsOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-50 bg-background flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 h-14 border-b border-border">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg">Уведомления</h1>
              {unreadCount > 0 && (
                <motion.div
                  key={unreadCount}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                >
                  <Badge className="text-[10px] px-1.5 bg-primary">
                    {unreadCount}
                  </Badge>
                </motion.div>
              )}
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-primary h-7"
                  onClick={handleMarkAllRead}
                >
                  <CheckCheck className="size-3.5 mr-1" />
                  Прочитать все
                </Button>
              )}
              <button
                onClick={() => setNotificationsOpen(false)}
                className="p-2 rounded-full hover:bg-accent transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Tab Filters */}
          <div className="flex gap-1 px-4 py-3 border-b border-border">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={cn(
                  'flex-1 h-8 rounded-lg text-xs font-medium transition-all',
                  activeFilter === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Notification List */}
          <div className="flex-1 overflow-y-auto p-3">
            {displayItems.length > 0 ? (
              <div className="space-y-1">
                <AnimatePresence>
                  {displayItems.map((item, idx) => {
                    const isGrouped = 'originalIds' in item
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                      >
                        <NotificationItem
                          notification={item}
                          onDismiss={handleDismiss}
                          isGrouped={isGrouped}
                          count={isGrouped ? (item as GroupedNotification).count : undefined}
                        />
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="size-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  {activeFilter === 'social' && (
                    <Heart className="size-7 text-muted-foreground/30" />
                  )}
                  {activeFilter === 'system' && (
                    <RefreshCw className="size-7 text-muted-foreground/30" />
                  )}
                  {activeFilter === 'promo' && (
                    <Gift className="size-7 text-muted-foreground/30" />
                  )}
                  {activeFilter === 'all' && (
                    <Heart className="size-7 text-muted-foreground/30" />
                  )}
                </div>
                <p className="text-muted-foreground font-medium">
                  Нет уведомлений
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activeFilter === 'all'
                    ? 'У вас нет новых уведомлений'
                    : `Нет уведомлений в категории "${filterTabs.find((t) => t.id === activeFilter)?.label}"`}
                </p>
              </div>
            )}

            {/* Swipe hint */}
            {displayItems.length > 0 && (
              <p className="text-center text-xs text-muted-foreground/50 mt-4 pb-4">
                Свайп влево или нажмите ✕ чтобы удалить
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
