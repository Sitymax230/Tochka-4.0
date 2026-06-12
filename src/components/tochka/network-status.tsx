'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WifiOff, Wifi, CloudUpload } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'

// ============================================
// Network Status Banner
// ============================================

export function NetworkStatus() {
  const { isOnline, setIsOnline, pendingActions } = useAppStore()
  const [showReconnected, setShowReconnected] = useState(false)
  const [wasOffline, setWasOffline] = useState(false)

  // Initialize online/offline detection
  useEffect(() => {
    // Set initial state
    setIsOnline(navigator.onLine)

    const handleOnline = () => {
      setIsOnline(true)
      if (wasOffline) {
        setShowReconnected(true)
        setTimeout(() => setShowReconnected(false), 2000)
      }
      setWasOffline(false)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setWasOffline(true)
      setShowReconnected(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [setIsOnline, wasOffline])

  const showBanner = !isOnline || showReconnected

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 32, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div
            className={`h-8 flex items-center justify-center gap-2 text-xs font-medium transition-colors duration-300 ${
              !isOnline
                ? 'bg-yellow-500/90 text-yellow-950'
                : 'bg-green-500/90 text-green-950'
            }`}
          >
            {!isOnline ? (
              <>
                <WifiOff className="size-3.5" />
                <span>Нет соединения с интернетом</span>
              </>
            ) : (
              <>
                <Wifi className="size-3.5" />
                <span>Соединение восстановлено</span>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Pending Upload Badge
// ============================================

export function PendingUploadBadge() {
  const { isOnline, pendingActions } = useAppStore()

  if (isOnline || pendingActions.length === 0) return null

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-[10px] font-medium"
    >
      <CloudUpload className="size-3" />
      <span>Ожидает отправки</span>
    </motion.div>
  )
}

// ============================================
// Unsent Message Label
// ============================================

export function UnsentMessageLabel({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
      <span className="italic">неотправленные</span>
      {onRetry && (
        <button
          onClick={onRetry}
          className="p-0.5 rounded hover:bg-muted transition-colors"
          aria-label="Повторить отправку"
        >
          <CloudUpload className="size-3 text-muted-foreground hover:text-primary" />
        </button>
      )}
    </div>
  )
}

// ============================================
// Offline Search Label
// ============================================

export function OfflineSearchLabel() {
  const { isOnline } = useAppStore()

  if (isOnline) return null

  return (
    <div className="flex items-center gap-1.5 px-4 py-2 bg-muted/50 text-xs text-muted-foreground">
      <WifiOff className="size-3" />
      <span>Поиск по кэшированным данным</span>
    </div>
  )
}
