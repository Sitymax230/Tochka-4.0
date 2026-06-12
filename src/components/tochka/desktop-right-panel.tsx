'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowLeft } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { MessagesScreen } from '@/components/tochka/messages-screen'
import { ProfileScreen } from '@/components/tochka/profile-screen'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

// --------------------------------------------
// Desktop Right Panel
// Shows chat or user profile in a side panel
// --------------------------------------------

export function DesktopRightPanel() {
  const {
    rightPanelOpen,
    setRightPanelOpen,
    activeChatId,
    setActiveChatId,
    viewingUserId,
    setViewingUserId,
    setUserProfileOpen,
  } = useAppStore()

  // Determine panel content
  const hasContent = activeChatId !== null || viewingUserId !== null
  const isOpen = rightPanelOpen && hasContent

  const handleClose = () => {
    setRightPanelOpen(false)
    setActiveChatId(null)
    setViewingUserId(null)
  }

  const handleBack = () => {
    setRightPanelOpen(false)
    setActiveChatId(null)
    setViewingUserId(null)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="hidden md:flex flex-col h-screen bg-card border-l border-border shrink-0 relative z-30 overflow-hidden"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 360, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between h-14 px-4 border-b border-border shrink-0">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="size-8 rounded-lg"
                onClick={handleBack}
                aria-label="Закрыть панель"
              >
                <ArrowLeft className="size-4" />
              </Button>
              <span className="text-sm font-semibold text-foreground">
                {activeChatId ? 'Чат' : viewingUserId ? 'Профиль' : ''}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg"
              onClick={handleClose}
              aria-label="Закрыть"
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Panel content */}
          <div className="flex-1 overflow-hidden">
            {activeChatId && (
              <div className="h-full">
                <MessagesScreen />
              </div>
            )}
            {viewingUserId && !activeChatId && (
              <div className="h-full overflow-y-auto">
                <ProfileScreen />
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
