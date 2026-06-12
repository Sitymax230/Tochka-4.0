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
    <div className="bottom-tab-bar frosted-tab-bar tab-bar-top-gradient">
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
                className="create-btn-rotating create-pulse-glow"
                whileTap={{ scale: 0.88 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                <Plus className="size-6 text-white" style={{ position: 'relative', zIndex: 1 }} />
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
            className={cn('bottom-tab-item press-scale', isActive && 'active')}
            aria-label={tab.label}
            whileTap={{ scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            <div className="relative">
              <motion.div
                animate={{
                  color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                  scale: isActive ? 1.08 : 1,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <tab.icon className="size-5" />
              </motion.div>
              {/* Glowing indicator line under active tab */}
              {isActive && (
                <motion.div
                  className="tab-glow-line"
                  layoutId="tab-glow"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  exit={{ scaleX: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              {tab.id === 'messages' && unreadMessages > 0 && (
                <span className="notification-badge-enhanced">
                  {unreadMessages > 99 ? '99+' : unreadMessages}
                </span>
              )}
            </div>
            <motion.span
              animate={{
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                fontWeight: isActive ? 600 : 500,
              }}
              transition={{ duration: 0.2 }}
              className="text-[10px]"
            >
              {tab.label}
            </motion.span>
          </motion.button>
        )
      })}
    </div>
  )
}
