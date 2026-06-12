'use client'

import { motion } from 'framer-motion'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils'

// ============================================
// Quick Actions Data
// ============================================

const ACTIONS = [
  {
    id: 'rewards',
    emoji: '⚡',
    label: 'Проверить награды',
    gradient: 'from-amber-500 to-orange-600',
    badge: 3,
    action: 'checkin' as const,
  },
  {
    id: 'daily',
    emoji: '🎯',
    label: 'Ежедневная цель',
    gradient: 'from-emerald-500 to-green-600',
    badge: 0,
    action: 'checkin' as const,
  },
  {
    id: 'ai',
    emoji: '🤖',
    label: 'ИИ-помощник',
    gradient: 'from-indigo-500 to-violet-600',
    badge: 0,
    action: 'ai' as const,
  },
  {
    id: 'friends',
    emoji: '👥',
    label: 'Найти друзей',
    gradient: 'from-violet-500 to-purple-600',
    badge: 5,
    action: 'friends' as const,
  },
  {
    id: 'nearby',
    emoji: '📍',
    label: 'Активность рядом',
    gradient: 'from-cyan-500 to-blue-600',
    badge: 0,
    action: 'map' as const,
  },
  {
    id: 'games',
    emoji: '🎮',
    label: 'Играть',
    gradient: 'from-rose-500 to-pink-600',
    badge: 0,
    action: 'gameCenter' as const,
  },
  {
    id: 'music',
    emoji: '🎵',
    label: 'Музыка',
    gradient: 'from-fuchsia-500 to-purple-600',
    badge: 0,
    action: 'audio' as const,
  },
]

// ============================================
// Quick Actions Component
// ============================================

export function QuickActions() {
  const { setCheckinOpen, setFriendsOpen, setGameCenterOpen, setAudioPlayerOpen, setActiveTab, setAiAssistantOpen } = useAppStore()

  const handleAction = (actionId: string) => {
    switch (actionId) {
      case 'rewards':
      case 'daily':
        setCheckinOpen(true)
        break
      case 'friends':
        setFriendsOpen(true)
        break
      case 'nearby':
        setActiveTab('map')
        break
      case 'games':
        setGameCenterOpen(true)
        break
      case 'music':
        setAudioPlayerOpen(true)
        break
      case 'ai':
        setAiAssistantOpen(true)
        break
    }
  }

  return (
    <div className="px-4 mb-2">
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-snap-x pb-1">
        {ACTIONS.map((action, idx) => (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * idx }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleAction(action.id)}
            className="shrink-0 relative"
          >
            <div className={cn(
              'bg-gradient-to-br rounded-xl px-3.5 py-3 min-w-[108px] text-center shadow-md border border-white/20 backdrop-blur-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-200',
              action.gradient
            )}>
              <span className="text-lg block">{action.emoji}</span>
              <span className="text-[11px] font-medium text-white/90 block mt-0.5 leading-tight">
                {action.label}
              </span>
            </div>
            {/* Badge */}
            {action.badge > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                className="absolute -top-1 -right-1 size-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm"
              >
                {action.badge}
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
