'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  TrendingUp,
  Hash,
  Flame,
  Clock,
  Music,
  Film,
  Camera,
  Palette,
  Gamepad2,
  Utensils,
  Dumbbell,
  BookOpen,
  Globe,
  Sparkles,
  ChevronRight,
  Search,
  Users,
  Star,
  ArrowRight,
  Zap,
  Crown,
  Eye,
  Layers,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { users, type User } from '@/lib/mock-data'
import { formatNumber, cn } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

// ============================================
// Mock Data
// ============================================

const FEATURED_STORIES = [
  { id: 'fs1', title: 'Московские закаты', author: 'Алексей П.', views: 12400, gradient: 'from-amber-400 via-rose-400 to-pink-500' },
  { id: 'fs2', title: 'Кулинарное путешествие', author: 'Валерия О.', views: 8900, gradient: 'from-emerald-400 via-teal-400 to-cyan-500' },
  { id: 'fs3', title: 'Уличное искусство', author: 'Артём В.', views: 6700, gradient: 'from-violet-400 via-purple-400 to-fuchsia-500' },
  { id: 'fs4', title: 'Технологии будущего', author: 'Дмитрий К.', views: 5300, gradient: 'from-blue-400 via-indigo-400 to-violet-500' },
  { id: 'fs5', title: 'Спорт каждый день', author: 'Сергей М.', views: 4100, gradient: 'from-rose-400 via-red-400 to-orange-500' },
]

const COLLECTIONS = [
  { id: 'c1', title: 'Лучшие фото марта', itemCount: 48, curator: 'Точка', gradient: 'from-purple-600 to-pink-500' },
  { id: 'c2', title: 'Музыка для работы', itemCount: 32, curator: 'Ольга П.', gradient: 'from-emerald-600 to-teal-500' },
  { id: 'c3', title: 'Рецепты выходного дня', itemCount: 24, curator: 'Валерия О.', gradient: 'from-amber-600 to-orange-500' },
]

const TRENDING_HASHTAGS = [
  { tag: '#МоскваНочью', posts: 15400, trend: '+12%', color: '#6C5CE7' },
  { tag: '#ТочкаКлипы', posts: 12300, trend: '+28%', color: '#e67e22' },
  { tag: '#Дизайн2025', posts: 8900, trend: '+5%', color: '#E74C3C' },
  { tag: '#ФотоДня', posts: 7200, trend: '+15%', color: '#2ECC71' },
  { tag: '#КодексМастер', posts: 6100, trend: '+8%', color: '#9b59b6' },
  { tag: '#МузыкаНовинки', posts: 5800, trend: '+22%', color: '#fd79a8' },
  { tag: '#Технологии', posts: 4500, trend: '+3%', color: '#3498db' },
  { tag: '#ПутешествияРФ', posts: 3900, trend: '+18%', color: '#1abc9c' },
  { tag: '#Киберспорт', posts: 3200, trend: '+31%', color: '#e74c3c' },
  { tag: '#Подкасты', posts: 2800, trend: '+9%', color: '#f39c12' },
]

const CATEGORIES = [
  { id: 'trending', label: 'Популярное', icon: Flame, color: '#e67e22', bg: 'from-orange-500 to-red-500' },
  { id: 'music', label: 'Музыка', icon: Music, color: '#6C5CE7', bg: 'from-purple-500 to-indigo-600' },
  { id: 'video', label: 'Видео', icon: Film, color: '#E74C3C', bg: 'from-red-500 to-pink-500' },
  { id: 'photo', label: 'Фото', icon: Camera, color: '#2ECC71', bg: 'from-emerald-500 to-teal-500' },
  { id: 'art', label: 'Арт', icon: Palette, color: '#9b59b6', bg: 'from-violet-500 to-purple-600' },
  { id: 'gaming', label: 'Игры', icon: Gamepad2, color: '#3498db', bg: 'from-blue-500 to-cyan-500' },
  { id: 'food', label: 'Еда', icon: Utensils, color: '#f39c12', bg: 'from-amber-500 to-orange-500' },
  { id: 'sport', label: 'Спорт', icon: Dumbbell, color: '#1abc9c', bg: 'from-teal-500 to-green-500' },
  { id: 'books', label: 'Книги', icon: BookOpen, color: '#8e44ad', bg: 'from-purple-600 to-violet-700' },
  { id: 'travel', label: 'Путешествия', icon: Globe, color: '#2ecc71', bg: 'from-green-400 to-emerald-500' },
]

const TOP_CREATORS = [
  { user: users[1], category: 'Видео', subscribers: '+2.4K за неделю' },
  { user: users[4], category: 'Фото', subscribers: '+1.8K за неделю' },
  { user: users[6], category: 'Музыка', subscribers: '+1.2K за неделю' },
  { user: users[2], category: 'Технологии', subscribers: '+980 за неделю' },
  { user: users[7], category: 'Арт', subscribers: '+750 за неделю' },
  { user: users[8], category: 'Клипы', subscribers: '+620 за неделю' },
]

const LIVE_TOPICS = [
  { title: '🔔 Прямой эфир: Обновление Точки 4.1', viewers: 2340, color: '#6C5CE7' },
  { title: '🎵 Новый трек OBLADAET — GOSSIP', viewers: 1890, color: '#e67e22' },
  { title: '🎮 Турнир по киберспорту — Финал', viewers: 5620, color: '#E74C3C' },
  { title: '📸 Фотоконкурс «Моя Москва»', viewers: 980, color: '#2ECC71' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } },
}

// ============================================
// Featured Story Card
// ============================================

function FeaturedStoryCard({ story }: { story: typeof FEATURED_STORIES[0] }) {
  return (
    <motion.button
      variants={item}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="shrink-0 w-[150px] relative rounded-2xl overflow-hidden shadow-md group"
    >
      {/* Gradient Background */}
      <div className={cn('bg-gradient-to-br p-4 pt-8 pb-5 h-[180px] flex flex-col justify-end', story.gradient)}>
        {/* User Avatar overlapping top */}
        <div className="absolute top-3 left-3">
          <div className="w-10 h-10 rounded-full border-2 border-white/80 bg-white/30 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xs shadow-sm">
            {story.author.split(' ').map(n => n[0]).join('')}
          </div>
        </div>

        {/* Story title */}
        <h3 className="text-white font-bold text-sm leading-tight mb-1 drop-shadow-sm">
          {story.title}
        </h3>

        {/* Author */}
        <p className="text-white/70 text-[10px] mb-2">{story.author}</p>

        {/* View count */}
        <div className="flex items-center gap-1 text-white/60">
          <Eye className="size-3" />
          <span className="text-[10px] font-medium">{formatNumber(story.views)}</span>
        </div>

        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-200" />
      </div>
    </motion.button>
  )
}

// ============================================
// Collection Card
// ============================================

function CollectionCard({ collection }: { collection: typeof COLLECTIONS[0] }) {
  return (
    <motion.button
      variants={item}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="shrink-0 w-[200px] relative rounded-2xl overflow-hidden shadow-md group"
    >
      {/* Gradient Background with overlay */}
      <div className={cn('bg-gradient-to-br h-[130px] flex flex-col justify-end relative', collection.gradient)}>
        {/* Decorative large icon */}
        <div className="absolute top-3 right-3 opacity-20">
          <Layers className="size-10 text-white" />
        </div>

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 p-4">
          <h3 className="text-white font-bold text-sm leading-tight mb-1">
            {collection.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-white/70 text-[10px]">{collection.itemCount} элементов</span>
            <span className="text-white/60 text-[10px]">{collection.curator}</span>
          </div>
        </div>

        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-200 z-10" />
      </div>
    </motion.button>
  )
}

// ============================================
// Trending Hashtag Item
// ============================================

function TrendingHashtagItem({ hashtag, index }: { hashtag: typeof TRENDING_HASHTAGS[0]; index: number }) {
  return (
    <motion.button
      variants={item}
      className="flex items-center gap-3 w-full px-4 py-3 hover:bg-accent/50 transition-colors rounded-xl text-left group"
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted/60 font-bold text-sm text-muted-foreground">
        {index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">{hashtag.tag}</span>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-full"
          >
            {hashtag.trend}
          </motion.span>
        </div>
        <p className="text-xs text-muted-foreground">{formatNumber(hashtag.posts)} публикаций</p>
      </div>
      <ChevronRight className="size-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
    </motion.button>
  )
}

// ============================================
// Category Card (Enhanced)
// ============================================

function CategoryCard({ category }: { category: typeof CATEGORIES[0] }) {
  const Icon = category.icon
  return (
    <motion.button
      variants={item}
      className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all group min-w-[100px] shadow-md hover:shadow-lg"
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={cn('w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:animate-pulse', category.bg)}>
        <Icon className="size-6 text-white" />
      </div>
      <span className="text-[11px] font-medium text-center leading-tight">{category.label}</span>
    </motion.button>
  )
}

// ============================================
// Top Creator Card
// ============================================

function TopCreatorCard({ creator, rank }: { creator: typeof TOP_CREATORS[0]; rank: number }) {
  const [followed, setFollowed] = useState(false)
  return (
    <motion.div
      variants={item}
      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-accent/30 transition-colors"
    >
      <div className="relative shrink-0">
        <span className={cn(
          'absolute -top-1 -left-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white z-10',
          rank <= 3 ? 'bg-gradient-to-br from-amber-400 to-orange-500' : 'bg-muted text-muted-foreground'
        )}>
          {rank}
        </span>
        <Avatar className="size-11 border-2 border-background">
          <AvatarImage src={creator.user.avatar} alt={creator.user.name} />
          <AvatarFallback>{creator.user.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold truncate">{creator.user.name}</span>
          {rank <= 3 && <Crown className="size-3.5 text-amber-500" />}
        </div>
        <p className="text-[11px] text-muted-foreground">{creator.category} · {creator.subscribers}</p>
      </div>
      <motion.button
        onClick={() => setFollowed(!followed)}
        className={cn(
          'px-3 py-1.5 rounded-full text-[11px] font-medium transition-all',
          followed
            ? 'bg-muted text-muted-foreground'
            : 'bg-primary text-primary-foreground shadow-sm'
        )}
        whileTap={{ scale: 0.9 }}
      >
        {followed ? 'Готово' : 'Подписаться'}
      </motion.button>
    </motion.div>
  )
}

// ============================================
// Live Topic Item
// ============================================

function LiveTopicItem({ topic }: { topic: typeof LIVE_TOPICS[0] }) {
  return (
    <motion.button
      variants={item}
      className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-accent/50 transition-colors text-left group"
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative shrink-0">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${topic.color}20` }}>
          <Zap className="size-5" style={{ color: topic.color }} />
        </div>
        {/* Live pulse indicator */}
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-red-500 border-2 border-background">
          <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{topic.title}</p>
        <p className="text-[11px] text-muted-foreground">{formatNumber(topic.viewers)} смотрят</p>
      </div>
      <ArrowRight className="size-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
    </motion.button>
  )
}

// ============================================
// Main Discover Screen
// ============================================

export function DiscoverScreen() {
  const { discoverOpen, setDiscoverOpen } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredHashtags = useMemo(() => {
    if (!searchQuery) return TRENDING_HASHTAGS
    return TRENDING_HASHTAGS.filter(h =>
      h.tag.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  return (
    <AnimatePresence>
      {discoverOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          className="fixed inset-0 z-[60] bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center gap-3 px-4 h-14">
              <button
                onClick={() => setDiscoverOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="size-4" />
              </button>
              <h1 className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="size-5 text-primary" />
                Обзор
              </h1>
            </div>

            {/* Search Bar */}
            <div className="px-4 pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск хештегов, тем, авторов..."
                  className="pl-9 h-10 rounded-xl bg-muted/50 border-0 text-sm focus-visible:ring-1 focus-visible:ring-primary/30"
                />
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto h-[calc(100vh-120px)] pb-8">
            {/* Featured Stories Carousel */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Sparkles className="size-4 text-rose-500" />
                  Избранные истории
                </h2>
                <button className="text-xs text-primary font-medium">Все</button>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
              >
                {FEATURED_STORIES.map((story) => (
                  <FeaturedStoryCard key={story.id} story={story} />
                ))}
              </motion.div>
            </div>

            {/* Live Topics Section */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Сейчас в эфире
                </h2>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-1"
              >
                {LIVE_TOPICS.map((topic) => (
                  <LiveTopicItem key={topic.title} topic={topic} />
                ))}
              </motion.div>
            </div>

            {/* Categories Grid */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Flame className="size-4 text-orange-500" />
                  Категории
                </h2>
                <button className="text-xs text-primary font-medium">Все</button>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
              >
                {CATEGORIES.map((cat) => (
                  <CategoryCard key={cat.id} category={cat} />
                ))}
              </motion.div>
            </div>

            {/* Collections Section */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Layers className="size-4 text-purple-500" />
                  Коллекции
                </h2>
                <button className="text-xs text-primary font-medium">Все</button>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
              >
                {COLLECTIONS.map((collection) => (
                  <CollectionCard key={collection.id} collection={collection} />
                ))}
              </motion.div>
            </div>

            {/* Trending Hashtags */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <TrendingUp className="size-4 text-primary" />
                  В тренде
                </h2>
                <button className="text-xs text-primary font-medium">Все теги</button>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-0.5"
              >
                {filteredHashtags.map((hashtag, idx) => (
                  <TrendingHashtagItem key={hashtag.tag} hashtag={hashtag} index={idx} />
                ))}
              </motion.div>
            </div>

            {/* Top Creators */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Star className="size-4 text-amber-500" />
                  Топ креаторы недели
                </h2>
                <button className="text-xs text-primary font-medium">Все</button>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-1"
              >
                {TOP_CREATORS.map((creator, idx) => (
                  <TopCreatorCard key={creator.user.id} creator={creator} rank={idx + 1} />
                ))}
              </motion.div>
            </div>

            {/* Recommended for you */}
            <div className="px-4 pt-4 pb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Users className="size-4 text-emerald-500" />
                  Рекомендуем вам
                </h2>
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
              >
                {users.filter(u => u.id !== 'user-1').slice(0, 8).map((user) => (
                  <RecommendedUserCard key={user.id} user={user} />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Recommended User Card
// ============================================

function RecommendedUserCard({ user }: { user: User }) {
  const [followed, setFollowed] = useState(false)
  return (
    <motion.div
      variants={item}
      className="shrink-0 w-[140px] tochka-card p-4 flex flex-col items-center text-center"
      whileHover={{ y: -2 }}
    >
      <Avatar className="size-14 mb-2 border-2 border-primary/10">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <span className="text-xs font-semibold truncate w-full">{user.name}</span>
      <span className="text-[10px] text-muted-foreground truncate w-full">@{user.username}</span>
      <Badge variant="secondary" className="text-[9px] mt-1 px-1.5 py-0">
        {user.kodexLevelName}
      </Badge>
      <motion.button
        onClick={() => setFollowed(!followed)}
        className={cn(
          'mt-2 w-full py-1.5 rounded-full text-[11px] font-medium transition-all',
          followed
            ? 'bg-muted text-muted-foreground'
            : 'bg-primary text-primary-foreground shadow-sm'
        )}
        whileTap={{ scale: 0.9 }}
      >
        {followed ? 'Готово' : 'Подписаться'}
      </motion.button>
    </motion.div>
  )
}
