'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  Trophy,
  Lock,
  CheckCircle2,
  Star,
  Zap,
  BookOpen,
  Heart,
  MessageCircle,
  Users,
  Shield,
  Target,
  Flame,
  CalendarDays,
  MapPin,
  Palette,
  Sparkles,
  Swords,
  Film,
  Music,
  Camera,
  Pen,
  Award,
  Crown,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

// ============================================
// Types
// ============================================

type AchievementRarity = 'common' | 'rare' | 'legendary'
type AchievementCategory = 'content' | 'social' | 'kodex' | 'activity' | 'creative'

interface Achievement {
  id: string
  name: string
  description: string
  icon: React.ElementType
  emoji: string
  category: AchievementCategory
  rarity: AchievementRarity
  xpReward: number
  currentProgress: number
  targetProgress: number
  unlockedAt: string | null // ISO date or null
}

interface CategoryMeta {
  key: AchievementCategory
  label: string
  emoji: string
  color: string
}

// ============================================
// Category Metadata
// ============================================

const categories: CategoryMeta[] = [
  { key: 'content', label: 'Контент', emoji: '📝', color: '#6C5CE7' },
  { key: 'social', label: 'Социум', emoji: '💬', color: '#e84393' },
  { key: 'kodex', label: 'Кодекс', emoji: '🏆', color: '#fdcb6e' },
  { key: 'activity', label: 'Активность', emoji: '🎯', color: '#00b894' },
  { key: 'creative', label: 'Творчество', emoji: '🎨', color: '#e17055' },
]

// ============================================
// Mock Data — 24 achievements across 5 categories
// ============================================

const achievements: Achievement[] = [
  // 📝 Контент (5)
  {
    id: 'ach-1',
    name: 'Первый пост',
    description: 'Опубликуйте свой первый пост',
    icon: BookOpen,
    emoji: '✍️',
    category: 'content',
    rarity: 'common',
    xpReward: 50,
    currentProgress: 1,
    targetProgress: 1,
    unlockedAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'ach-2',
    name: 'Писатель',
    description: 'Опубликуйте 10 постов',
    icon: Pen,
    emoji: '📝',
    category: 'content',
    rarity: 'common',
    xpReward: 150,
    currentProgress: 7,
    targetProgress: 10,
    unlockedAt: null,
  },
  {
    id: 'ach-3',
    name: 'Видеомейкер',
    description: 'Загрузите 5 клипов',
    icon: Film,
    emoji: '🎬',
    category: 'content',
    rarity: 'rare',
    xpReward: 300,
    currentProgress: 5,
    targetProgress: 5,
    unlockedAt: '2025-02-20T14:30:00Z',
  },
  {
    id: 'ach-4',
    name: 'Фотограф',
    description: 'Опубликуйте 20 фото-постов',
    icon: Camera,
    emoji: '📸',
    category: 'content',
    rarity: 'common',
    xpReward: 200,
    currentProgress: 12,
    targetProgress: 20,
    unlockedAt: null,
  },
  {
    id: 'ach-5',
    name: 'Медиа-магнат',
    description: 'Наберите 10 000 просмотров на своих постах',
    icon: Sparkles,
    emoji: '🌟',
    category: 'content',
    rarity: 'legendary',
    xpReward: 1000,
    currentProgress: 6500,
    targetProgress: 10000,
    unlockedAt: null,
  },

  // 💬 Социум (5)
  {
    id: 'ach-6',
    name: 'Комментатор',
    description: 'Оставьте 50 комментариев',
    icon: MessageCircle,
    emoji: '💬',
    category: 'social',
    rarity: 'common',
    xpReward: 100,
    currentProgress: 50,
    targetProgress: 50,
    unlockedAt: '2025-02-10T09:00:00Z',
  },
  {
    id: 'ach-7',
    name: 'Душа компании',
    description: 'Получите 100 реакций на свои посты',
    icon: Heart,
    emoji: '❤️',
    category: 'social',
    rarity: 'rare',
    xpReward: 250,
    currentProgress: 78,
    targetProgress: 100,
    unlockedAt: null,
  },
  {
    id: 'ach-8',
    name: 'Наставник',
    description: 'Помогите 5 новичкам на платформе',
    icon: Users,
    emoji: '🤝',
    category: 'social',
    rarity: 'rare',
    xpReward: 400,
    currentProgress: 3,
    targetProgress: 5,
    unlockedAt: null,
  },
  {
    id: 'ach-9',
    name: 'Супер-фолловер',
    description: 'Подпишитесь на 100 пользователей',
    icon: Users,
    emoji: '👥',
    category: 'social',
    rarity: 'common',
    xpReward: 75,
    currentProgress: 100,
    targetProgress: 100,
    unlockedAt: '2025-01-28T16:00:00Z',
  },
  {
    id: 'ach-10',
    name: 'Легенда общения',
    description: 'Оставьте 500 комментариев и получите 500 реакций',
    icon: Crown,
    emoji: '👑',
    category: 'social',
    rarity: 'legendary',
    xpReward: 1500,
    currentProgress: 180,
    targetProgress: 500,
    unlockedAt: null,
  },

  // 🏆 Кодекс (5)
  {
    id: 'ach-11',
    name: 'Новичок',
    description: 'Достигните 2-го уровня Кодекс',
    icon: Shield,
    emoji: '🛡️',
    category: 'kodex',
    rarity: 'common',
    xpReward: 100,
    currentProgress: 2,
    targetProgress: 2,
    unlockedAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'ach-12',
    name: 'Мастер',
    description: 'Достигните 3-го уровня Кодекс',
    icon: Shield,
    emoji: '⚔️',
    category: 'kodex',
    rarity: 'common',
    xpReward: 200,
    currentProgress: 3,
    targetProgress: 3,
    unlockedAt: '2025-02-01T12:00:00Z',
  },
  {
    id: 'ach-13',
    name: 'Элита',
    description: 'Достигните 5-го уровня Кодекс',
    icon: Award,
    emoji: '🏅',
    category: 'kodex',
    rarity: 'rare',
    xpReward: 500,
    currentProgress: 3,
    targetProgress: 5,
    unlockedAt: null,
  },
  {
    id: 'ach-14',
    name: 'Сезонный воин',
    description: 'Войдите в топ-10 по итогам сезона',
    icon: Trophy,
    emoji: '🏆',
    category: 'kodex',
    rarity: 'rare',
    xpReward: 600,
    currentProgress: 12,
    targetProgress: 10,
    unlockedAt: '2025-02-28T20:00:00Z',
  },
  {
    id: 'ach-15',
    name: 'Легенда Кодекс',
    description: 'Достигните максимального уровня и войдите в топ-3',
    icon: Crown,
    emoji: '🔱',
    category: 'kodex',
    rarity: 'legendary',
    xpReward: 2000,
    currentProgress: 0,
    targetProgress: 1,
    unlockedAt: null,
  },

  // 🎯 Активность (5)
  {
    id: 'ach-16',
    name: 'Первый вход',
    description: 'Войдите в приложение впервые',
    icon: CalendarDays,
    emoji: '👋',
    category: 'activity',
    rarity: 'common',
    xpReward: 25,
    currentProgress: 1,
    targetProgress: 1,
    unlockedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'ach-17',
    name: 'Постоянство',
    description: 'Входите в приложение 7 дней подряд',
    icon: Flame,
    emoji: '🔥',
    category: 'activity',
    rarity: 'common',
    xpReward: 100,
    currentProgress: 7,
    targetProgress: 7,
    unlockedAt: '2025-01-08T09:00:00Z',
  },
  {
    id: 'ach-18',
    name: 'Маяк',
    description: 'Активируйте маяк 10 раз',
    icon: MapPin,
    emoji: '📍',
    category: 'activity',
    rarity: 'rare',
    xpReward: 300,
    currentProgress: 6,
    targetProgress: 10,
    unlockedAt: null,
  },
  {
    id: 'ach-19',
    name: 'Марафонец',
    description: 'Входите в приложение 30 дней подряд',
    icon: Target,
    emoji: '🎯',
    category: 'activity',
    rarity: 'rare',
    xpReward: 500,
    currentProgress: 14,
    targetProgress: 30,
    unlockedAt: null,
  },
  {
    id: 'ach-20',
    name: 'Неутомимый',
    description: 'Входите в приложение 100 дней подряд без пропусков',
    icon: Flame,
    emoji: '💎',
    category: 'activity',
    rarity: 'legendary',
    xpReward: 2000,
    currentProgress: 14,
    targetProgress: 100,
    unlockedAt: null,
  },

  // 🎨 Творчество (4)
  {
    id: 'ach-21',
    name: 'Дуэлянт',
    description: 'Участвуйте в 5 творческих дуэлях',
    icon: Swords,
    emoji: '⚔️',
    category: 'creative',
    rarity: 'common',
    xpReward: 150,
    currentProgress: 5,
    targetProgress: 5,
    unlockedAt: '2025-02-14T18:00:00Z',
  },
  {
    id: 'ach-22',
    name: 'Ремикс-мастер',
    description: 'Создайте 3 ремикса на чужие посты',
    icon: Music,
    emoji: '🎵',
    category: 'creative',
    rarity: 'common',
    xpReward: 100,
    currentProgress: 1,
    targetProgress: 3,
    unlockedAt: null,
  },
  {
    id: 'ach-23',
    name: 'Сторителлер',
    description: 'Опубликуйте 10 историй',
    icon: Camera,
    emoji: '📱',
    category: 'creative',
    rarity: 'rare',
    xpReward: 250,
    currentProgress: 10,
    targetProgress: 10,
    unlockedAt: '2025-02-22T11:00:00Z',
  },
  {
    id: 'ach-24',
    name: 'Творческий гений',
    description: 'Выиграйте 10 дуэлей, создайте 10 ремиксов и 20 историй',
    icon: Palette,
    emoji: '🎨',
    category: 'creative',
    rarity: 'legendary',
    xpReward: 2500,
    currentProgress: 5,
    targetProgress: 40,
    unlockedAt: null,
  },
]

// ============================================
// Circular Progress Component
// ============================================

function CircularProgress({
  value,
  max,
  size = 120,
  strokeWidth = 8,
  color = '#6C5CE7',
}: {
  value: number
  max: number
  size?: number
  strokeWidth?: number
  color?: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = Math.min(value / max, 1)
  const offset = circumference - percentage * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted-foreground/20"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-2xl font-black"
          style={{ color }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {value}
        </motion.span>
        <span className="text-[11px] text-muted-foreground font-medium">из {max}</span>
      </div>
    </div>
  )
}

// ============================================
// Achievement Card Component
// ============================================

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const isUnlocked = achievement.unlockedAt !== null
  const isInProgress = !isUnlocked && achievement.currentProgress > 0
  const progressPercentage = Math.min(
    (achievement.currentProgress / achievement.targetProgress) * 100,
    100
  )

  const rarityBorder = {
    common: '',
    rare: 'border-amber-400 dark:border-amber-500',
    legendary: '',
  }

  const rarityGlow = {
    common: '',
    rare: 'shadow-[0_0_12px_rgba(251,191,36,0.25)]',
    legendary: 'shadow-[0_0_16px_rgba(168,85,247,0.35)]',
  }

  const legendaryGradient =
    'bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-purple-500'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.35, ease: 'easeOut' }}
      className={cn(
        'relative rounded-xl p-3 transition-all',
        isUnlocked
          ? 'bg-card border border-border'
          : 'bg-card/50 border border-border/50',
        rarityBorder[achievement.rarity],
        rarityGlow[achievement.rarity],
      )}
    >
      {/* Legendary rainbow border overlay */}
      {achievement.rarity === 'legendary' && (
        <div
          className={cn(
            'absolute inset-0 rounded-xl p-[1.5px]',
            legendaryGradient
          )}
          style={{
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      <div className="relative z-10 flex items-start gap-3">
        {/* Icon */}
        <div
          className={cn(
            'w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-lg relative',
            isUnlocked
              ? 'bg-primary/15'
              : 'bg-muted/50',
          )}
        >
          {isUnlocked ? (
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 + index * 0.03 }}
            >
              {achievement.emoji}
            </motion.span>
          ) : (
            <Lock className="size-4 text-muted-foreground/50" />
          )}

          {/* Rarity badge */}
          {achievement.rarity !== 'common' && (
            <div
              className={cn(
                'absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px]',
                achievement.rarity === 'rare' && 'bg-amber-400 text-amber-900',
                achievement.rarity === 'legendary' && 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
              )}
            >
              {achievement.rarity === 'rare' ? '★' : '✦'}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h4
              className={cn(
                'text-sm font-semibold leading-tight truncate',
                !isUnlocked && 'text-muted-foreground'
              )}
            >
              {achievement.name}
            </h4>
            {isUnlocked && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 + index * 0.03 }}
              >
                <CheckCircle2 className="size-3.5 text-green-500 shrink-0" />
              </motion.div>
            )}
          </div>

          <p
            className={cn(
              'text-[11px] leading-snug mt-0.5',
              isUnlocked ? 'text-muted-foreground' : 'text-muted-foreground/60'
            )}
          >
            {achievement.description}
          </p>

          {/* Progress bar for in-progress */}
          {isInProgress && (
            <div className="mt-2">
              <div className="flex justify-between items-center text-[10px] mb-1">
                <span className="text-muted-foreground">
                  {achievement.currentProgress}/{achievement.targetProgress}
                </span>
                <span className="text-muted-foreground">{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-1.5" />
            </div>
          )}

          {/* Bottom row: XP + date */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <Zap className="size-3 text-primary" />
              <span className={cn(
                'text-[11px] font-bold',
                isUnlocked ? 'text-primary' : 'text-muted-foreground/50'
              )}>
                +{achievement.xpReward} XP
              </span>
            </div>

            {isUnlocked && achievement.unlockedAt && (
              <span className="text-[10px] text-muted-foreground">
                {new Date(achievement.unlockedAt).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            )}

            {achievement.rarity !== 'common' && (
              <Badge
                className={cn(
                  'text-[8px] px-1.5 py-0 h-4 leading-none',
                  achievement.rarity === 'rare' &&
                    'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-amber-300',
                  achievement.rarity === 'legendary' &&
                    'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 border-purple-300',
                )}
              >
                {achievement.rarity === 'rare' ? 'Редкое' : 'Легенд.'}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Category Section Component
// ============================================

function CategorySection({
  category,
  items,
  sectionIndex,
}: {
  category: CategoryMeta
  items: Achievement[]
  sectionIndex: number
}) {
  const unlockedCount = items.filter((a) => a.unlockedAt !== null).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + sectionIndex * 0.1, duration: 0.4 }}
    >
      {/* Category Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{category.emoji}</span>
          <h3 className="font-bold text-base">{category.label}</h3>
          <Badge
            variant="secondary"
            className="text-[10px] px-1.5 py-0 h-5"
          >
            {unlockedCount}/{items.length}
          </Badge>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: category.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(unlockedCount / items.length) * 100}%` }}
              transition={{ duration: 0.8, delay: 0.3 + sectionIndex * 0.1 }}
            />
          </div>
        </div>
      </div>

      {/* Achievement Cards */}
      <div className="space-y-2">
        {items.map((achievement, idx) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            index={idx}
          />
        ))}
      </div>
    </motion.div>
  )
}

// ============================================
// Main Achievements Screen
// ============================================

export function AchievementsScreen() {
  const { achievementsOpen, setAchievementsOpen } = useAppStore()

  const totalAchievements = achievements.length
  const unlockedAchievements = achievements.filter((a) => a.unlockedAt !== null).length
  const totalXPFromUnlocked = achievements
    .filter((a) => a.unlockedAt !== null)
    .reduce((sum, a) => sum + a.xpReward, 0)

  const groupedByCategory = categories.map((cat) => ({
    category: cat,
    items: achievements.filter((a) => a.category === cat.key),
  }))

  return (
    <AnimatePresence>
      {achievementsOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-50 bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <button
                onClick={() => setAchievementsOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Trophy className="size-5" style={{ color: '#6C5CE7' }} />
                <h1 className="font-bold text-lg">Достижения</h1>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span className="font-bold" style={{ color: '#6C5CE7' }}>{unlockedAchievements}</span>
                <span className="text-muted-foreground">/</span>
                <span className="text-muted-foreground">{totalAchievements}</span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* Overall Progress Section */}
            <div className="p-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="tochka-card rounded-2xl p-6 flex flex-col items-center"
              >
                {/* Circular Progress */}
                <CircularProgress
                  value={unlockedAchievements}
                  max={totalAchievements}
                  size={130}
                  strokeWidth={10}
                  color="#6C5CE7"
                />

                <h3 className="font-bold text-base mt-3">Общий прогресс</h3>
                <p className="text-sm text-muted-foreground mt-0.5 text-center">
                  Открыто {unlockedAchievements} из {totalAchievements} достижений
                </p>

                {/* Stats row */}
                <div className="flex gap-6 mt-4">
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center">
                      <Zap className="size-3.5 text-primary" />
                      <span className="text-lg font-bold" style={{ color: '#6C5CE7' }}>
                        {totalXPFromUnlocked.toLocaleString('ru-RU')}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">XP получено</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center">
                      <Star className="size-3.5 text-amber-500" />
                      <span className="text-lg font-bold">
                        {achievements.filter((a) => a.rarity === 'rare' && a.unlockedAt).length}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">Редких</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 justify-center">
                      <Crown className="size-3.5 text-purple-500" />
                      <span className="text-lg font-bold">
                        {achievements.filter((a) => a.rarity === 'legendary' && a.unlockedAt).length}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">Легенд.</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Category Sections */}
            <div className="px-4 pb-6 space-y-6">
              {groupedByCategory.map(({ category, items }, idx) => (
                <CategorySection
                  key={category.key}
                  category={category}
                  items={items}
                  sectionIndex={idx}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
