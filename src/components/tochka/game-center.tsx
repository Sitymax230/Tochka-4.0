'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, Trophy, Star, Users, ChevronRight, Flame, Zap } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils'

// ============================================
// Game Data
// ============================================

const GAMES = [
  { id: 'word', emoji: '📝', name: 'Угадай слово', desc: 'Угадай слово по подсказкам', players: 1243, rating: 4.8, color: 'from-emerald-500 to-teal-600' },
  { id: 'memory', emoji: '🧠', name: 'Мемори', desc: 'Найди все пары карточек', players: 892, rating: 4.6, color: 'from-violet-500 to-purple-600' },
  { id: 'quiz', emoji: '❓', name: 'Квиз', desc: 'Проверь свои знания', players: 2156, rating: 4.9, color: 'from-amber-500 to-orange-600' },
  { id: 'slots', emoji: '🎰', name: 'Слоты', desc: 'Крути барабан удачи', players: 3421, rating: 4.3, color: 'from-rose-500 to-pink-600' },
  { id: 'wheel', emoji: '🎡', name: 'Колесо удачи', desc: 'Испытай свою удачу', players: 1876, rating: 4.5, color: 'from-cyan-500 to-blue-600' },
  { id: 'tictactoe', emoji: '❌', name: 'Крестики-нолики', desc: 'Классика на двоих', players: 756, rating: 4.2, color: 'from-lime-500 to-green-600' },
  { id: '2048', emoji: '🔢', name: '2048', desc: 'Собери число 2048', players: 1543, rating: 4.7, color: 'from-fuchsia-500 to-purple-600' },
  { id: 'reaction', emoji: '⚡', name: 'Быстрая реакция', desc: 'Проверь скорость реакции', players: 2109, rating: 4.4, color: 'from-red-500 to-rose-600' },
]

const DAILY_CHALLENGES = [
  { id: 'd1', name: 'Выиграй 3 партии', progress: 2, total: 3, reward: 50 },
  { id: 'd2', name: 'Сыграй в 5 разных игр', progress: 3, total: 5, reward: 75 },
  { id: 'd3', name: 'Попади в топ-10', progress: 0, total: 1, reward: 100 },
]

const LEADERBOARD = [
  { rank: 1, name: 'Мария К.', score: 12850, avatar: 'М' },
  { rank: 2, name: 'Дмитрий В.', score: 11420, avatar: 'Д' },
  { rank: 3, name: 'Анна С.', score: 10980, avatar: 'А' },
  { rank: 4, name: 'Иван П.', score: 9740, avatar: 'И' },
  { rank: 5, name: 'Елена Р.', score: 8920, avatar: 'Е' },
]

const ACHIEVEMENTS = [
  { id: 'a1', emoji: '🏆', name: 'Первый побед', desc: 'Выиграй первую игру', unlocked: true },
  { id: 'a2', emoji: '🔥', name: 'Серия побед', desc: '5 побед подряд', unlocked: true },
  { id: 'a3', emoji: '⭐', name: 'Мастер игр', desc: 'Сыграй во все игры', unlocked: false },
  { id: 'a4', emoji: '💎', name: 'Легенда', desc: 'Набери 10000 очков', unlocked: false },
]

// ============================================
// Countdown Timer
// ============================================

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 15 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) { seconds = 59; minutes-- }
        if (minutes < 0) { minutes = 59; hours-- }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59 }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = (n: number) => n.toString().padStart(2, '0')

  return (
    <div className="flex items-center gap-1 text-sm font-mono">
      <span className="bg-primary/20 text-primary px-1.5 py-0.5 rounded">{pad(timeLeft.hours)}</span>
      <span className="text-muted-foreground">:</span>
      <span className="bg-primary/20 text-primary px-1.5 py-0.5 rounded">{pad(timeLeft.minutes)}</span>
      <span className="text-muted-foreground">:</span>
      <span className="bg-primary/20 text-primary px-1.5 py-0.5 rounded">{pad(timeLeft.seconds)}</span>
    </div>
  )
}

// ============================================
// Main Game Center Component
// ============================================

export function GameCenter() {
  const { gameCenterOpen, setGameCenterOpen } = useAppStore()

  return (
    <AnimatePresence>
      {gameCenterOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-background overflow-y-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <h1 className="text-lg font-bold">Игровой центр 🎮</h1>
              <button
                onClick={() => setGameCenterOpen(false)}
                className="size-9 rounded-full bg-muted/60 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="px-4 pb-8 space-y-6 pt-4">
            {/* Featured Game Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="tochka-card overflow-hidden"
            >
              <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-6 -translate-x-6" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="size-5 text-amber-300" />
                    <span className="text-xs font-semibold text-white/80 uppercase tracking-wide">Игра дня</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">Квиз: Знание России 🇷🇺</h2>
                  <p className="text-sm text-white/70 mb-3">Проверь свои знания о родной стране!</p>
                  <div className="flex items-center gap-4 text-xs text-white/60">
                    <span className="flex items-center gap-1"><Users className="size-3.5" /> 2.1K играют</span>
                    <span className="flex items-center gap-1"><Star className="size-3.5 text-amber-300" /> 4.9</span>
                  </div>
                  <button className="mt-3 bg-white text-violet-700 font-semibold text-sm px-4 py-2 rounded-full hover:bg-white/90 transition-colors">
                    Играть сейчас
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Games Grid */}
            <div>
              <h3 className="text-base font-bold mb-3">Мини-игры</h3>
              <div className="grid grid-cols-2 gap-3">
                {GAMES.map((game, idx) => (
                  <motion.button
                    key={game.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * idx }}
                    whileTap={{ scale: 0.95 }}
                    className="tochka-card p-3 text-left hover:shadow-md transition-shadow"
                  >
                    <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-lg mb-2', game.color)}>
                      {game.emoji}
                    </div>
                    <h4 className="text-sm font-semibold truncate">{game.name}</h4>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">{game.desc}</p>
                    <div className="flex items-center justify-between mt-2 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-0.5"><Users className="size-3" /> {game.players}</span>
                      <span className="flex items-center gap-0.5"><Star className="size-3 text-amber-400" /> {game.rating}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Daily Challenges */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Zap className="size-5 text-amber-500" />
                  Ежедневные задания
                </h3>
                <CountdownTimer />
              </div>
              <div className="space-y-2">
                {DAILY_CHALLENGES.map((challenge, idx) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="tochka-card p-3 flex items-center gap-3"
                  >
                    <div className="size-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <span className="text-lg">🎯</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{challenge.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                            transition={{ duration: 1, delay: 0.3 + idx * 0.1 }}
                          />
                        </div>
                        <span className="text-[11px] text-muted-foreground shrink-0">
                          {challenge.progress}/{challenge.total}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 shrink-0">
                      +{challenge.reward}
                      <span className="text-[10px]">XP</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Leaderboard Preview */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold flex items-center gap-2">
                  <Trophy className="size-5 text-amber-500" />
                  Таблица лидеров
                </h3>
                <button className="text-xs text-primary font-medium flex items-center gap-1">
                  Все <ChevronRight className="size-3.5" />
                </button>
              </div>
              <div className="tochka-card overflow-hidden">
                {LEADERBOARD.map((player, idx) => (
                  <motion.div
                    key={player.rank}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3',
                      idx < LEADERBOARD.length - 1 && 'border-b border-border'
                    )}
                  >
                    <span className={cn(
                      'size-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                      player.rank === 1 && 'bg-amber-500/20 text-amber-600 dark:text-amber-400',
                      player.rank === 2 && 'bg-gray-300/20 text-gray-600 dark:text-gray-400',
                      player.rank === 3 && 'bg-orange-500/20 text-orange-600 dark:text-orange-400',
                      player.rank > 3 && 'bg-muted text-muted-foreground'
                    )}>
                      {player.rank}
                    </span>
                    <div className="size-8 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 flex items-center justify-center text-xs font-semibold text-primary shrink-0">
                      {player.avatar}
                    </div>
                    <span className="flex-1 text-sm font-medium truncate">{player.name}</span>
                    <span className="text-sm font-semibold text-primary">{player.score.toLocaleString('ru-RU')}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* My Achievements */}
            <div>
              <h3 className="text-base font-bold mb-3 flex items-center gap-2">
                <Star className="size-5 text-amber-500" />
                Мои награды
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {ACHIEVEMENTS.map((achievement, idx) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * idx }}
                    className={cn(
                      'tochka-card p-3 text-center',
                      !achievement.unlocked && 'opacity-50'
                    )}
                  >
                    <span className="text-2xl">{achievement.emoji}</span>
                    <h4 className="text-sm font-semibold mt-1">{achievement.name}</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{achievement.desc}</p>
                    {achievement.unlocked && (
                      <span className="inline-block mt-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        Получено ✓
                      </span>
                    )}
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
