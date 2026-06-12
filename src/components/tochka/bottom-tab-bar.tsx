'use client'

import { motion, AnimatePresence } from 'framer-motion'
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

// Ripple effect component for tab press
function TabRipple({ isActive }: { isActive: boolean }) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-primary/8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.2, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        />
      )}
    </AnimatePresence>
  )
}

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
                className="relative"
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {/* Enhanced outer glow ring */}
                <div className="create-btn-glow-enhanced">
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'conic-gradient(from 0deg, #6C5CE7, #a29bfe, #fd79a8, #6C5CE7)',
                      boxShadow: '0 0 20px 6px rgba(108, 92, 231, 0.4)',
                    }}
                    animate={{
                      scale: [1, 1.18, 1],
                      opacity: [0.3, 0.55, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  {/* Main button */}
                  <div className="create-btn-rotating relative">
                    <Plus className="size-6 text-white" style={{ position: 'relative', zIndex: 1 }} />
                  </div>
                </div>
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
            className={cn('bottom-tab-item relative overflow-hidden', isActive && 'active')}
            aria-label={tab.label}
            whileTap={{ scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            {/* Background ripple on active */}
            <TabRipple isActive={isActive} />

            <div className="relative">
              {/* Active dot above icon — using layoutId for smooth transition */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    layoutId="tab-active-dot"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  />
                )}
              </AnimatePresence>

              <motion.div
                animate={{
                  color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <tab.icon className="size-5" />
              </motion.div>

              {/* Glowing indicator line under active tab — using layoutId for smooth transition */}
              <AnimatePresence>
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
              </AnimatePresence>

              {tab.id === 'messages' && unreadMessages > 0 && (
                <motion.span
                  className="notification-badge-enhanced"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                >
                  {unreadMessages > 99 ? '99+' : unreadMessages}
                </motion.span>
              )}
            </div>
            <motion.span
              animate={{
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                fontWeight: isActive ? 700 : 500,
                y: isActive ? -1 : 0,
              }}
              transition={{ duration: 0.2, type: 'spring', stiffness: 400 }}
              className="text-[10px] mt-0.5"
            >
              {tab.label}
            </motion.span>
          </motion.button>
        )
      })}
    </div>
  )
}
