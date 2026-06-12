'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  ChevronLeft,
  Trophy,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Gift,
  ShoppingBag,
  Star,
  Award,
  Zap,
  Target,
  Flame,
  BookOpen,
  Heart,
  Swords,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { users } from '@/lib/mock-data'
import {
  cn,
  formatNumber,
  getKodexLevelColor,
  getKodexLevelName,
  getKodexLevelProgress,
} from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'

// ============================================
// Mock Data
// ============================================

type KodexTab = 'leaderboard' | 'activity' | 'shop'

interface LeaderboardUser {
  id: string
  name: string
  avatar: string
  level: number
  points: number
  trend: 'up' | 'down' | 'same'
  rank: number
}

const leaderboardUsers: LeaderboardUser[] = [
  { id: 'lb-1', name: 'Виктория Федорова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория', level: 5, points: 15000, trend: 'same', rank: 1 },
  { id: 'lb-2', name: 'Елена Смирнова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена', level: 5, points: 12500, trend: 'up', rank: 2 },
  { id: 'lb-3', name: 'Игорь Новиков', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь', level: 4, points: 9800, trend: 'up', rank: 3 },
  { id: 'lb-4', name: 'Мария Иванова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', level: 4, points: 8200, trend: 'down', rank: 4 },
  { id: 'lb-5', name: 'Дарья Тарасова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья', level: 4, points: 7200, trend: 'up', rank: 5 },
  { id: 'lb-6', name: 'Артём Волков', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём', level: 3, points: 5100, trend: 'same', rank: 6 },
  { id: 'lb-7', name: 'Ольга Попова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга', level: 3, points: 4800, trend: 'up', rank: 7 },
  { id: 'lb-8', name: 'Наталья Лебедева', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья', level: 3, points: 4200, trend: 'down', rank: 8 },
  { id: 'lb-9', name: 'Руслан Гилязов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан', level: 3, points: 3900, trend: 'up', rank: 9 },
  { id: 'lb-10', name: 'Кирилл Соколов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл', level: 3, points: 3600, trend: 'same', rank: 10 },
  { id: 'lb-11', name: 'Валерия Орлова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Валерия', level: 2, points: 2800, trend: 'up', rank: 11 },
  { id: 'lb-12', name: 'Алексей Петров', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей', level: 3, points: 2450, trend: 'down', rank: 12 },
  { id: 'lb-13', name: 'Дмитрий Козлов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий', level: 2, points: 2100, trend: 'up', rank: 13 },
  { id: 'lb-14', name: 'Сергей Морозов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Сергей', level: 2, points: 1800, trend: 'same', rank: 14 },
  { id: 'lb-15', name: 'Павел Егоров', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Павел', level: 1, points: 950, trend: 'up', rank: 15 },
  { id: 'lb-16', name: 'Анна Кузнецова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна', level: 1, points: 730, trend: 'down', rank: 16 },
  { id: 'lb-17', name: 'Лена Васильева', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Лена', level: 2, points: 680, trend: 'up', rank: 17 },
  { id: 'lb-18', name: 'Максим Петров', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Максим', level: 1, points: 420, trend: 'same', rank: 18 },
  { id: 'lb-19', name: 'Тимур Рустамов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Тимур', level: 1, points: 280, trend: 'up', rank: 19 },
  { id: 'lb-20', name: 'Яна Белова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Яна', level: 1, points: 150, trend: 'down', rank: 20 },
]

interface ActivityItem {
  id: string
  type: 'post' | 'comment' | 'duel' | 'mentor' | 'clip' | 'beacon' | 'achievement' | 'season'
  text: string
  points: number
  timestamp: string
  icon: React.ElementType
}

const activities: ActivityItem[] = [
  { id: 'act-1', type: 'post', text: 'Публикация поста', points: 50, timestamp: '2025-03-04T10:30:00Z', icon: BookOpen },
  { id: 'act-2', type: 'comment', text: 'Комментарий к посту', points: 20, timestamp: '2025-03-04T09:15:00Z', icon: Heart },
  { id: 'act-3', type: 'duel', text: 'Победа в дуэли', points: 100, timestamp: '2025-03-04T08:00:00Z', icon: Swords },
  { id: 'act-4', type: 'mentor', text: 'Наставничество', points: 200, timestamp: '2025-03-03T16:00:00Z', icon: Award },
  { id: 'act-5', type: 'clip', text: 'Публикация клипа', points: 75, timestamp: '2025-03-03T14:00:00Z', icon: Flame },
  { id: 'act-6', type: 'beacon', text: 'Активация маяка', points: 30, timestamp: '2025-03-03T12:00:00Z', icon: Target },
  { id: 'act-7', type: 'achievement', text: 'Достижение «Комментатор»', points: 150, timestamp: '2025-03-03T10:00:00Z', icon: Zap },
  { id: 'act-8', type: 'season', text: 'Бонус за сезон 3', points: 500, timestamp: '2025-03-02T20:00:00Z', icon: Trophy },
  { id: 'act-9', type: 'post', text: 'Публикация поста с геометкой', points: 60, timestamp: '2025-03-02T18:00:00Z', icon: BookOpen },
  { id: 'act-10', type: 'duel', text: 'Участие в дуэли', points: 25, timestamp: '2025-03-02T16:00:00Z', icon: Swords },
  { id: 'act-11', type: 'comment', text: '3 комментария подряд', points: 60, timestamp: '2025-03-02T14:00:00Z', icon: Heart },
  { id: 'act-12', type: 'clip', text: 'Клип набрал 1000 просмотров', points: 100, timestamp: '2025-03-02T10:00:00Z', icon: Flame },
]

interface ShopOffer {
  id: string
  title: string
  description: string
  cost: number
  icon: string
  partner: string
}

const shopOffers: ShopOffer[] = [
  { id: 'off-1', title: 'Скидка 20% на кофе', description: 'В любой кофейне партнёра', cost: 100, icon: '☕', partner: 'Кофемания' },
  { id: 'off-2', title: 'Бесплатная доставка', description: 'На первый заказ в сервисе', cost: 200, icon: '🚚', partner: 'Достависта' },
  { id: 'off-3', title: 'Месяц музыки', description: 'Подписка на музыкальный сервис', cost: 500, icon: '🎵', partner: 'ЗвукоПоток' },
  { id: 'off-4', title: 'Скидка 15% на книги', description: 'В книжном магазине', cost: 150, icon: '📚', partner: 'Книгомир' },
  { id: 'off-5', title: 'Фитнес-тренировка', description: 'Разовое посещение зала', cost: 300, icon: '💪', partner: 'СпортЗона' },
  { id: 'off-6', title: 'Кино билет', description: 'Любой фильм в кинотеатре', cost: 400, icon: '🎬', partner: 'КиноМакс' },
  { id: 'off-7', title: 'Стикерпак Точка', description: 'Эксклюзивные стикеры', cost: 50, icon: '🎨', partner: 'Точка' },
  { id: 'off-8', title: 'Буст профиля', description: 'Продвижение на 24 часа', cost: 1000, icon: '🚀', partner: 'Точка' },
]

// ============================================
// Podium Component
// ============================================

function Podium({ top3 }: { top3: LeaderboardUser[] }) {
  const podiumOrder = [top3[1], top3[0], top3[2]] // 2nd, 1st, 3rd
  const heights = ['h-20', 'h-28', 'h-16']
  const medals = ['🥈', '🥇', '🥉']
  const bgColors = [
    'from-gray-300 to-gray-400',
    'from-yellow-400 to-amber-500',
    'from-amber-600 to-orange-700',
  ]

  return (
    <div className="flex items-end justify-center gap-3 pt-6 pb-4">
      {podiumOrder.map((user, idx) => (
        <motion.div
          key={`podium-${user.id}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-2">
            <Avatar className={cn('border-3', idx === 1 ? 'size-16' : 'size-12')} style={{ borderColor: getKodexLevelColor(user.level) }}>
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="absolute -top-2 -right-2 text-lg">{medals[idx]}</div>
          </div>
          <p className={cn('font-bold text-center leading-tight', idx === 1 ? 'text-xs' : 'text-[10px]')}>
            {user.name.split(' ')[0]}
          </p>
          <p className="text-[10px] text-muted-foreground">{formatNumber(user.points)} очков</p>
          <div
            className={cn(
              'w-20 mt-2 rounded-t-lg bg-gradient-to-t flex items-start justify-center pt-2',
              heights[idx],
              bgColors[idx]
            )}
          >
            <span className="text-white font-bold text-sm">{user.rank}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ============================================
// Leaderboard Row
// ============================================

function LeaderboardRow({ user, isCurrentUser }: { user: LeaderboardUser; isCurrentUser: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl transition-colors',
        isCurrentUser ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent'
      )}
    >
      {/* Rank */}
      <div
        className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
          user.rank === 1 && 'bg-yellow-400 text-yellow-900',
          user.rank === 2 && 'bg-gray-300 text-gray-700',
          user.rank === 3 && 'bg-amber-600 text-amber-100',
          user.rank > 3 && 'bg-accent text-muted-foreground'
        )}
      >
        {user.rank}
      </div>

      {/* Avatar */}
      <Avatar className="size-9 shrink-0">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>

      {/* Name & Level */}
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-medium truncate', isCurrentUser && 'text-primary')}>
          {user.name}
          {isCurrentUser && ' (Вы)'}
        </p>
        <div className="flex items-center gap-1.5">
          <Badge
            className="text-[9px] px-1.5 py-0"
            style={{ backgroundColor: getKodexLevelColor(user.level), color: '#fff' }}
          >
            {getKodexLevelName(user.level)}
          </Badge>
        </div>
      </div>

      {/* Trend */}
      <div className="flex items-center gap-1 shrink-0">
        {user.trend === 'up' && <TrendingUp className="size-3.5 text-green-500" />}
        {user.trend === 'down' && <TrendingDown className="size-3.5 text-red-500" />}
        {user.trend === 'same' && <Minus className="size-3.5 text-muted-foreground" />}
      </div>

      {/* Points */}
      <div className="text-right shrink-0">
        <p className="text-sm font-bold">{formatNumber(user.points)}</p>
        <p className="text-[10px] text-muted-foreground">очков</p>
      </div>
    </motion.div>
  )
}

// ============================================
// Main Kodex Screen
// ============================================

export function KodexScreen() {
  const { kodexOpen, setKodexOpen, currentUser, setAchievementsOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState<KodexTab>('leaderboard')

  if (!currentUser) return null

  const kodexProgress = getKodexLevelProgress(currentUser.kodexPoints)
  const currentRank = leaderboardUsers.findIndex((u) => u.id === 'lb-12') + 1 || 12

  const tabs: { key: KodexTab; label: string; icon: React.ElementType }[] = [
    { key: 'leaderboard', label: 'Рейтинг', icon: Trophy },
    { key: 'activity', label: 'Активность', icon: Zap },
    { key: 'shop', label: 'Магазин', icon: ShoppingBag },
  ]

  return (
    <AnimatePresence>
      {kodexOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-40 bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <button
                onClick={() => setKodexOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Кодекс 3.0</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* Current User Stats Card */}
            <div className="p-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative">
                    <Avatar className="size-14 border-2" style={{ borderColor: getKodexLevelColor(currentUser.kodexLevel) }}>
                      <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                      <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div
                      className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-background"
                      style={{ backgroundColor: getKodexLevelColor(currentUser.kodexLevel) }}
                    >
                      {currentUser.kodexLevel}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold">{currentUser.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge
                        className="text-[10px]"
                        style={{ backgroundColor: getKodexLevelColor(currentUser.kodexLevel), color: '#fff' }}
                      >
                        {currentUser.kodexLevelName}
                      </Badge>
                      <span className="text-xs text-muted-foreground">#{currentRank} в сезоне</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs h-7"
                    onClick={() => setAchievementsOpen(true)}
                  >
                    <Award className="size-3.5 mr-1" /> Мои достижения
                  </Button>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-muted-foreground">{formatNumber(currentUser.kodexPoints)} очков</span>
                    <span className="text-muted-foreground">{kodexProgress.percentage}% до уровня {currentUser.kodexLevel + 1}</span>
                  </div>
                  <Progress
                    value={kodexProgress.percentage}
                    className="h-2"
                    style={{ '--progress-foreground': getKodexLevelColor(currentUser.kodexLevel) } as React.CSSProperties}
                  />
                </div>

                {/* Stats Row */}
                <div className="flex gap-4 mt-3">
                  <div className="text-center flex-1">
                    <p className="text-lg font-bold text-primary">{formatNumber(currentUser.kodexPoints)}</p>
                    <p className="text-[10px] text-muted-foreground">Всего очков</p>
                  </div>
                  <div className="text-center flex-1">
                    <p className="text-lg font-bold">#{currentRank}</p>
                    <p className="text-[10px] text-muted-foreground">Ранг сезона</p>
                  </div>
                  <div className="text-center flex-1">
                    <p className="text-lg font-bold">12</p>
                    <p className="text-[10px] text-muted-foreground">Достижений</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Season Banner */}
            <div className="px-4 mb-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-4 text-white"
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-2 right-8 text-6xl opacity-30">🌸</div>
                  <div className="absolute bottom-1 left-12 text-4xl opacity-20">🌺</div>
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="size-4 fill-yellow-300 text-yellow-300" />
                    <span className="text-sm font-bold uppercase tracking-wider">Сезон 4</span>
                  </div>
                  <h2 className="text-xl font-bold mb-1">Весна 2025</h2>
                  <div className="flex items-center gap-1 text-sm text-white/80 mb-3">
                    <Clock className="size-3.5" />
                    <span>23 дня до конца сезона</span>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <span>🥇</span>
                      <span className="font-medium">100K очков</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>🥈</span>
                      <span className="font-medium">50K очков</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>🥉</span>
                      <span className="font-medium">25K очков</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Tab Switcher */}
            <div className="flex px-4 border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors relative',
                    activeTab === tab.key ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <tab.icon className="size-4" />
                  {tab.label}
                  {activeTab === tab.key && (
                    <motion.div
                      layoutId="kodex-tab"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-4">
              {/* Leaderboard */}
              {activeTab === 'leaderboard' && (
                <div>
                  {/* Podium for top 3 */}
                  <Podium top3={leaderboardUsers.slice(0, 3)} />

                  {/* Full List */}
                  <div className="space-y-1 mt-2">
                    {leaderboardUsers.map((user) => (
                      <LeaderboardRow
                        key={`lb-row-${user.id}`}
                        user={user}
                        isCurrentUser={user.id === 'lb-12'}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Activity Feed */}
              {activeTab === 'activity' && (
                <div className="space-y-2">
                  {activities.map((activity, idx) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <activity.icon className="size-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.text}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {new Date(activity.timestamp).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-green-500">+{activity.points}</p>
                        <p className="text-[10px] text-muted-foreground">очков</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Shop */}
              {activeTab === 'shop' && (
                <div>
                  {/* Points Balance */}
                  <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
                    <div className="flex items-center gap-2">
                      <Gift className="size-5 text-primary" />
                      <span className="text-sm font-medium">Ваш баланс</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{formatNumber(currentUser.kodexPoints)}</p>
                      <p className="text-[10px] text-muted-foreground">очков Кодекс</p>
                    </div>
                  </div>

                  {/* Offers Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {shopOffers.map((offer, idx) => (
                      <motion.div
                        key={offer.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.03 }}
                        className="bg-card rounded-xl border border-border p-3 flex flex-col"
                      >
                        <div className="text-3xl mb-2">{offer.icon}</div>
                        <h4 className="font-bold text-sm leading-tight">{offer.title}</h4>
                        <p className="text-[11px] text-muted-foreground mt-0.5 flex-1">{offer.description}</p>
                        <p className="text-[10px] text-primary mt-1">{offer.partner}</p>
                        <Button
                          onClick={() => {
                            if (currentUser.kodexPoints >= offer.cost) {
                              toast.success('Обмен совершен!', { description: offer.title })
                            } else {
                              toast.error('Недостаточно очков', { description: `Нужно ${offer.cost} очков` })
                            }
                          }}
                          size="sm"
                          variant={currentUser.kodexPoints >= offer.cost ? 'default' : 'outline'}
                          className={cn(
                            'w-full mt-2 text-xs h-8',
                            currentUser.kodexPoints >= offer.cost && 'bg-primary text-white'
                          )}
                        >
                          {offer.cost} очков
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
