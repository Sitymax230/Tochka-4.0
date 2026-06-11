'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, MessageCircle, UserPlus, Swords, Share2, AtSign, MapPin, RefreshCw, Gift, Target, Zap } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { notifications as mockNotifications, type Notification } from '@/lib/mock-data'
import { formatRelativeTime, cn } from '@/lib/utils-tochka'
import { Badge } from '@/components/ui/badge'

// Notification icon mapping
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

// Get icon background color
function getIconBg(type: Notification['type']) {
  switch (type) {
    case 'social':
      return 'bg-red-500/10'
    case 'system':
      return 'bg-blue-500/10'
    case 'promo':
      return 'bg-pink-500/10'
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

// Notification Item Component
function NotificationItem({
  notification,
  onDismiss,
}: {
  notification: Notification
  onDismiss: (id: string) => void
}) {
  const [dismissed, setDismissed] = useState(false)

  const handleDismiss = () => {
    setDismissed(true)
    setTimeout(() => onDismiss(notification.id), 300)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 1, x: 0 }}
      animate={dismissed ? { opacity: 0, x: -100, height: 0, marginBottom: 0 } : { opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      <div
        className={cn(
          'flex gap-3 p-3 rounded-xl transition-colors',
          !notification.read ? 'bg-primary/5' : 'hover:bg-muted/30'
        )}
      >
        {/* Unread Indicator */}
        {!notification.read && (
          <div className="absolute left-1 top-1/2 -translate-y-1/2 size-2 rounded-full bg-primary" />
        )}

        {/* Icon */}
        <div
          className={cn(
            'size-10 rounded-full flex items-center justify-center flex-shrink-0',
            getIconBg(notification.type)
          )}
        >
          {getNotificationIcon(notification.icon, notification.type)}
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
      </div>
    </motion.div>
  )
}

export function NotificationsScreen() {
  const { notificationsOpen, setNotificationsOpen, unreadNotifications } = useAppStore()
  const [activeFilter, setActiveFilter] = useState<NotifFilter>('all')
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())

  // Filter notifications
  const filteredNotifications = mockNotifications
    .filter((n) => !dismissedIds.has(n.id))
    .filter((n) => activeFilter === 'all' || n.type === activeFilter)

  const unreadCount = filteredNotifications.filter((n) => !n.read).length

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]))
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
                <Badge className="text-[10px] px-1.5 bg-primary">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <button
              onClick={() => setNotificationsOpen(false)}
              className="p-2 rounded-full hover:bg-accent transition-colors"
            >
              <X className="size-5" />
            </button>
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
            {filteredNotifications.length > 0 ? (
              <div className="space-y-1">
                <AnimatePresence>
                  {filteredNotifications.map((notification, idx) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <NotificationItem
                        notification={notification}
                        onDismiss={handleDismiss}
                      />
                    </motion.div>
                  ))}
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
            {filteredNotifications.length > 0 && (
              <p className="text-center text-xs text-muted-foreground/50 mt-4 pb-4">
                Нажмите ✕ чтобы удалить уведомление
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
