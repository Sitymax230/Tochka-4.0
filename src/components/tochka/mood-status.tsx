'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, Check } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

// ============================================
// Mood Data
// ============================================

const MOODS = [
  { emoji: '😊', name: 'Радость', color: 'from-yellow-400 to-amber-500' },
  { emoji: '😢', name: 'Грусть', color: 'from-blue-400 to-indigo-500' },
  { emoji: '🤔', name: 'Задумчивость', color: 'from-purple-400 to-violet-500' },
  { emoji: '😡', name: 'Злость', color: 'from-red-400 to-rose-500' },
  { emoji: '🥳', name: 'Вечеринка', color: 'from-pink-400 to-fuchsia-500' },
  { emoji: '😴', name: 'Усталость', color: 'from-slate-400 to-gray-500' },
  { emoji: '💪', name: 'Мотивация', color: 'from-emerald-400 to-green-500' },
  { emoji: '🎯', name: 'Фокус', color: 'from-cyan-400 to-teal-500' },
  { emoji: '🏖️', name: 'Отдых', color: 'from-sky-400 to-blue-500' },
  { emoji: '🎨', name: 'Творчество', color: 'from-orange-400 to-red-400' },
]

const DURATIONS = [
  { label: '1ч', value: 1 },
  { label: '4ч', value: 4 },
  { label: '12ч', value: 12 },
  { label: '24ч', value: 24 },
]

const MOOD_HISTORY = [
  { emoji: '😊', name: 'Радость', time: '2 часа назад' },
  { emoji: '💪', name: 'Мотивация', time: 'Вчера' },
  { emoji: '🤔', name: 'Задумчивость', time: '2 дня назад' },
]

// ============================================
// Mood Badge (for avatar overlay)
// ============================================

export function MoodBadge({ emoji, className }: { emoji: string; className?: string }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      className={cn(
        'absolute -bottom-0.5 -right-0.5 size-5 rounded-full bg-background border-2 border-background flex items-center justify-center text-xs',
        className
      )}
    >
      {emoji}
    </motion.div>
  )
}

// ============================================
// Mood Status Component
// ============================================

export function MoodStatus() {
  const { moodStatusOpen, setMoodStatusOpen, userMood, setUserMood } = useAppStore()
  const [selectedMood, setSelectedMood] = useState<string | null>(userMood)
  const [selectedDuration, setSelectedDuration] = useState(4)
  const [statusText, setStatusText] = useState('')

  const handleSetMood = () => {
    if (!selectedMood) return
    setUserMood(selectedMood)
    setMoodStatusOpen(false)
  }

  const handleRemoveMood = () => {
    setUserMood(null)
    setSelectedMood(null)
    setMoodStatusOpen(false)
  }

  return (
    <AnimatePresence>
      {moodStatusOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-background"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <h1 className="text-lg font-bold">Настроение 😊</h1>
              <button
                onClick={() => setMoodStatusOpen(false)}
                className="size-9 rounded-full bg-muted/60 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="px-4 py-4 space-y-6">
            {/* Current mood display */}
            {userMood && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="tochka-card p-4 flex items-center gap-3"
              >
                <span className="text-3xl">{userMood}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">Текущее настроение</p>
                  <p className="text-xs text-muted-foreground">
                    {MOODS.find((m) => m.emoji === userMood)?.name}
                  </p>
                </div>
                <button
                  onClick={handleRemoveMood}
                  className="text-xs text-destructive font-medium"
                >
                  Убрать
                </button>
              </motion.div>
            )}

            {/* Mood Grid */}
            <div>
              <h3 className="text-sm font-bold mb-3">Выберите настроение</h3>
              <div className="grid grid-cols-5 gap-2">
                {MOODS.map((mood) => {
                  const isSelected = selectedMood === mood.emoji
                  return (
                    <motion.button
                      key={mood.emoji}
                      onClick={() => setSelectedMood(mood.emoji)}
                      whileTap={{ scale: 0.9 }}
                      className={cn(
                        'flex flex-col items-center gap-1 p-2 rounded-xl transition-all',
                        isSelected
                          ? 'bg-primary/15 ring-2 ring-primary'
                          : 'hover:bg-muted/50'
                      )}
                    >
                      <motion.span
                        className="text-2xl"
                        animate={isSelected ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                      >
                        {mood.emoji}
                      </motion.span>
                      <span className="text-[9px] text-muted-foreground text-center leading-tight">
                        {mood.name}
                      </span>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                          className="size-3 rounded-full bg-primary flex items-center justify-center"
                        >
                          <Check className="size-2 text-primary-foreground" />
                        </motion.div>
                      )}
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Duration Selector */}
            <div>
              <h3 className="text-sm font-bold mb-2 flex items-center gap-1.5">
                <Clock className="size-4 text-muted-foreground" />
                Длительность
              </h3>
              <div className="flex gap-2">
                {DURATIONS.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setSelectedDuration(d.value)}
                    className={cn(
                      'flex-1 py-2 rounded-xl text-sm font-medium transition-all',
                      selectedDuration === d.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/60 text-muted-foreground hover:bg-muted'
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Status Input */}
            <div>
              <h3 className="text-sm font-bold mb-2">Статус</h3>
              <Input
                placeholder="Что у вас на уме?"
                value={statusText}
                onChange={(e) => setStatusText(e.target.value)}
                className="text-sm"
                maxLength={60}
              />
              <p className="text-[10px] text-muted-foreground mt-1 text-right">
                {statusText.length}/60
              </p>
            </div>

            {/* Set Mood Button */}
            <motion.button
              onClick={handleSetMood}
              disabled={!selectedMood}
              whileTap={selectedMood ? { scale: 0.97 } : undefined}
              className={cn(
                'w-full py-3 rounded-xl text-sm font-semibold transition-all',
                selectedMood
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              )}
            >
              Установить настроение
            </motion.button>

            {/* Mood History */}
            <div>
              <h3 className="text-sm font-bold mb-2">Недавние</h3>
              <div className="space-y-2">
                {MOOD_HISTORY.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    className="tochka-card p-3 flex items-center gap-3"
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-[11px] text-muted-foreground">{item.time}</p>
                    </div>
                    <button
                      onClick={() => setSelectedMood(item.emoji)}
                      className="text-xs text-primary font-medium"
                    >
                      Выбрать
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
