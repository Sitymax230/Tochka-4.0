'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Gift,
  Flame,
  Star,
  Zap,
  Crown,
  Check,
  ChevronRight,
  Sparkles,
  Trophy,
  Calendar,
  Coins,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

// ============================================
// Daily Check-in Data
// ============================================

const CHECKIN_REWARDS = [
  { day: 1, reward: 10, icon: '⭐', type: 'points' as const },
  { day: 2, reward: 15, icon: '⭐', type: 'points' as const },
  { day: 3, reward: 20, icon: '⭐', type: 'points' as const },
  { day: 4, reward: 30, icon: '🌟', type: 'points' as const },
  { day: 5, reward: 40, icon: '🌟', type: 'points' as const },
  { day: 6, reward: 50, icon: '💫', type: 'points' as const },
  { day: 7, reward: 100, icon: '🏆', type: 'bonus' as const },
]

const BONUS_TASKS = [
  { id: 'bt1', title: 'Опубликовать пост', reward: 25, icon: '📝', completed: false },
  { id: 'bt2', title: 'Поставить 5 реакций', reward: 10, icon: '🔥', completed: true },
  { id: 'bt3', title: 'Посмотреть 3 клипа', reward: 15, icon: '🎬', completed: false },
  { id: 'bt4', title: 'Написать комментарий', reward: 20, icon: '💬', completed: true },
  { id: 'bt5', title: 'Пригласить друга', reward: 50, icon: '👥', completed: false },
]

const STREAK_BONUSES = [
  { streak: 3, bonus: 50, label: '3 дня подряд' },
  { streak: 7, bonus: 150, label: '7 дней подряд' },
  { streak: 14, bonus: 300, label: '14 дней подряд' },
  { streak: 30, bonus: 1000, label: '30 дней подряд' },
]

const STORAGE_KEY = 'tochka_checkin_data'

interface CheckinData {
  lastCheckin: string | null
  streak: number
  totalDays: number
  checkedToday: boolean
}

function getCheckinData(): CheckinData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored) as CheckinData
      const today = new Date().toDateString()
      if (data.lastCheckin === today) {
        return data
      }
      // Check if streak is broken (more than 1 day gap)
      if (data.lastCheckin) {
        const lastDate = new Date(data.lastCheckin)
        const todayDate = new Date(today)
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
        if (diffDays > 1) {
          return { ...data, streak: 0, checkedToday: false }
        }
      }
      return { ...data, checkedToday: false }
    }
  } catch {
    // ignore
  }
  return { lastCheckin: null, streak: 0, totalDays: 0, checkedToday: false }
}

function saveCheckinData(data: CheckinData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

// ============================================
// Daily Check-in Screen
// ============================================

export function DailyCheckInScreen() {
  const { checkinOpen, setCheckinOpen } = useAppStore()
  const [checkinData, setCheckinData] = useState<CheckinData>(() => getCheckinData())
  const [showReward, setShowReward] = useState(false)
  const [rewardAmount, setRewardAmount] = useState(0)

  // Refresh data when the screen opens
  const freshData = checkinOpen ? getCheckinData() : checkinData

  const handleCheckin = () => {
    const today = new Date().toDateString()
    const currentStreak = freshData.streak
    const newStreak = currentStreak + 1
    const dayOfWeek = ((newStreak - 1) % 7) + 1
    const reward = CHECKIN_REWARDS[dayOfWeek - 1].reward

    const newData: CheckinData = {
      lastCheckin: today,
      streak: newStreak,
      totalDays: freshData.totalDays + 1,
      checkedToday: true,
    }

    setCheckinData(newData)
    saveCheckinData(newData)
    setRewardAmount(reward)
    setShowReward(true)

    toast.success(`+${reward} очков Кодекса!`, {
      description: `День ${newStreak} подряд 🔥`,
    })

    setTimeout(() => setShowReward(false), 2000)
  }

  const currentDay = ((freshData.streak) % 7) + 1
  const nextStreakDay = freshData.checkedToday ? currentDay + 1 : currentDay

  return (
    <AnimatePresence>
      {checkinOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Ежедневная награда</h1>
              </div>
              <button
                onClick={() => setCheckinOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-56px)] pb-8">
            {/* Reward animation overlay */}
            <AnimatePresence>
              {showReward && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 2, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, repeat: 2 }}
                      className="text-6xl mb-4"
                    >
                      🎁
                    </motion.div>
                    <div className="bg-card rounded-2xl p-6 shadow-2xl text-center">
                      <p className="text-3xl font-black text-[#6C5CE7]">+{rewardAmount}</p>
                      <p className="text-sm text-muted-foreground mt-1">очков Кодекса</p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Streak Card */}
            <div className="px-4 pt-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl p-5 text-white"
                style={{
                  background: 'linear-gradient(135deg, #6C5CE7 0%, #a29bfe 50%, #fd79a8 100%)',
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame className="w-6 h-6" />
                    <span className="text-lg font-bold">Серия: {freshData.streak} дней</span>
                  </div>
                  <p className="text-white/80 text-sm mb-4">
                    Всего посещений: {freshData.totalDays} дней
                  </p>

                  {/* Check-in button */}
                  {!freshData.checkedToday ? (
                    <Button
                      onClick={handleCheckin}
                      className="w-full h-12 bg-white text-[#6C5CE7] hover:bg-white/90 font-bold text-base"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Забрать награду
                    </Button>
                  ) : (
                    <div className="flex items-center justify-center gap-2 h-12 bg-white/20 rounded-xl">
                      <Check className="w-5 h-5" />
                      <span className="font-semibold">Сегодня забрано!</span>
                    </div>
                  )}
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5" />
                <div className="absolute top-3 right-3">
                  <Calendar className="w-5 h-5 text-white/30" />
                </div>
              </motion.div>
            </div>

            {/* Weekly Rewards Grid */}
            <div className="px-4 pt-5">
              <h2 className="text-sm font-bold mb-3 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                Награды недели
              </h2>
              <div className="grid grid-cols-7 gap-1.5">
                {CHECKIN_REWARDS.map((day, idx) => {
                  const isCurrentDay = !freshData.checkedToday && idx === (freshData.streak % 7)
                  const isCompleted = idx < (freshData.checkedToday ? (freshData.streak % 7) : (freshData.streak % 7))
                  const isBonus = day.type === 'bonus'

                  return (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className={cn(
                        'flex flex-col items-center gap-1 p-2 rounded-xl border transition-all',
                        isBonus
                          ? 'border-amber-300 bg-amber-50'
                          : isCurrentDay
                            ? 'border-[#6C5CE7] bg-[#6C5CE7]/10 ring-2 ring-[#6C5CE7]/20'
                            : isCompleted
                              ? 'border-green-200 bg-green-50'
                              : 'border-border bg-card'
                      )}
                    >
                      <span className="text-base">{day.icon}</span>
                      <span className="text-[9px] font-bold text-muted-foreground">Д{day.day}</span>
                      <span className={cn(
                        'text-[10px] font-bold',
                        isBonus ? 'text-amber-600' : 'text-[#6C5CE7]'
                      )}>
                        +{day.reward}
                      </span>
                      {isCompleted && (
                        <Check className="w-3 h-3 text-green-500" />
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Bonus Tasks */}
            <div className="px-4 pt-5">
              <h2 className="text-sm font-bold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#6C5CE7]" />
                Бонусные задания
              </h2>
              <div className="space-y-2">
                {BONUS_TASKS.map((task, idx) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-xl border transition-all',
                      task.completed
                        ? 'border-green-200 bg-green-50/50'
                        : 'border-border bg-card'
                    )}
                  >
                    <span className="text-xl w-8 text-center">{task.icon}</span>
                    <div className="flex-1">
                      <p className={cn('text-sm font-medium', task.completed && 'line-through text-muted-foreground')}>
                        {task.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={cn(
                        'text-[10px]',
                        task.completed
                          ? 'bg-green-500/10 text-green-600'
                          : 'bg-[#6C5CE7]/10 text-[#6C5CE7]'
                      )}>
                        +{task.reward}
                      </Badge>
                      {task.completed ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Streak Milestones */}
            <div className="px-4 pt-5 pb-4">
              <h2 className="text-sm font-bold mb-3 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                Бонусы за серию
              </h2>
              <div className="space-y-2">
                {STREAK_BONUSES.map((milestone, idx) => {
                  const achieved = freshData.streak >= milestone.streak
                  const progress = Math.min(100, (freshData.streak / milestone.streak) * 100)

                  return (
                    <motion.div
                      key={milestone.streak}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className={cn(
                        'p-3 rounded-xl border transition-all',
                        achieved ? 'border-amber-200 bg-amber-50/50' : 'border-border bg-card'
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {achieved ? (
                            <Crown className="w-4 h-4 text-amber-500" />
                          ) : (
                            <Coins className="w-4 h-4 text-muted-foreground" />
                          )}
                          <span className={cn('text-sm font-medium', achieved && 'text-amber-700')}>
                            {milestone.label}
                          </span>
                        </div>
                        <Badge className={cn(
                          'text-[10px]',
                          achieved
                            ? 'bg-amber-500/10 text-amber-600'
                            : 'bg-muted text-muted-foreground'
                        )}>
                          +{milestone.bonus}
                        </Badge>
                      </div>
                      {/* Progress bar */}
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className={cn(
                            'h-full rounded-full',
                            achieved
                              ? 'bg-gradient-to-r from-amber-400 to-amber-600'
                              : 'bg-[#6C5CE7]'
                          )}
                        />
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
