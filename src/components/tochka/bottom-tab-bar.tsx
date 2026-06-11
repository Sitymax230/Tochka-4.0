'use client'

import { motion } from 'framer-motion'
import { Home, Map, Plus, MessageCircle, User } from 'lucide-react'
import { useAppStore, type ActiveTab } from '@/stores/app-store'
import { cn } from '@/lib/utils'

const tabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'map', label: 'Карта', icon: Map },
  { id: 'create', label: 'Создать', icon: Plus },
  { id: 'messages', label: 'Сообщения', icon: MessageCircle },
  { id: 'profile', label: 'Профиль', icon: User },
]

export function BottomTabBar() {
  const { activeTab, setActiveTab, setCreateModalOpen, unreadMessages, setActiveChatId } = useAppStore()

  return (
    <div className="bottom-tab-bar">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        const isCreate = tab.id === 'create'

        if (isCreate) {
          return (
            <button
              key={tab.id}
              onClick={() => setCreateModalOpen(true)}
              className="flex flex-col items-center justify-center gap-1 -mt-4"
              aria-label={tab.label}
            >
              <motion.div
                className="bottom-tab-create create-btn-glow"
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Plus className="size-6" />
              </motion.div>
              <span className="text-[10px] font-medium text-muted-foreground">
                {tab.label}
              </span>
            </button>
          )
        }

        return (
          <motion.button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); if (tab.id !== 'messages') setActiveChatId(null); }}
            className={cn('bottom-tab-item', isActive && 'active')}
            aria-label={tab.label}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <div className="relative">
              <motion.div
                animate={{ color: isActive ? 'var(--primary)' : 'var(--muted-foreground)' }}
                transition={{ duration: 0.2 }}
              >
                <tab.icon className="size-5" />
              </motion.div>
              {/* Active indicator dot above icon */}
              {isActive && (
                <motion.div
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                  layoutId="tab-dot"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              {tab.id === 'messages' && unreadMessages > 0 && (
                <span className="notification-badge notification-badge-pulse">
                  {unreadMessages > 99 ? '99+' : unreadMessages}
                </span>
              )}
            </div>
            <motion.span
              animate={{ color: isActive ? 'var(--primary)' : 'var(--muted-foreground)' }}
              transition={{ duration: 0.2 }}
            >
              {tab.label}
            </motion.span>
          </motion.button>
        )
      })}
    </div>
  )
}
