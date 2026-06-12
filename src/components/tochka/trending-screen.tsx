'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  TrendingUp,
  Hash,
  Flame,
  Clock,
  Users,
  ArrowUpRight,
  Sparkles,
  Crown,
  Zap,
  ChevronRight,
  BarChart3,
  Eye,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, formatNumber, formatRelativeTime } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

// ============================================
// Mock Trending Data
// ============================================

interface TrendingTag {
  id: string
  tag: string
  posts: number
  growth: number // percentage
  category: string
  isHot: boolean
}

interface TrendingCreator {
  id: string
  name: string
  username: string
  avatar: string
  followers: number
  kodexLevel: number
  kodexLevelName: string
  growth: number
  isVerified: boolean
}

interface TrendingPost {
  id: string
  authorName: string
  authorAvatar: string
  text: string
  likes: number
  comments: number
  timestamp: string
  tag: string
}

const TRENDING_TAGS: TrendingTag[] = [
  { id: 't1', tag: 'МоскваНочью', posts: 12400, growth: 34, category: 'Город', isHot: true },
  { id: 't2', tag: 'НовыйГод2025', posts: 45600, growth: 128, category: 'События', isHot: true },
  { id: 't3', tag: 'ФотоДня', posts: 8900, growth: 12, category: 'Фото', isHot: false },
  { id: 't4', tag: 'КодексЧеллендж', posts: 6700, growth: 89, category: 'Кодекс', isHot: true },
  { id: 't5', tag: 'ТочкаКлипы', posts: 15200, growth: 56, category: 'Клипы', isHot: false },
  { id: 't6', tag: 'АртТочка', posts: 3400, growth: 23, category: 'Арт', isHot: false },
  { id: 't7', tag: 'МузыкаПодкаст', posts: 5100, growth: 45, category: 'Музыка', isHot: false },
  { id: 't8', tag: 'ПутешествияРоссии', posts: 9800, growth: 18, category: 'Путешествия', isHot: false },
  { id: 't9', tag: 'СтримТочка', posts: 2800, growth: 67, category: 'Стримы', isHot: true },
  { id: 't10', tag: 'Волонтёр2025', posts: 4200, growth: 92, category: 'Добрые дела', isHot: true },
]

const TRENDING_CREATORS: TrendingCreator[] = [
  { id: 'u2', name: 'Мария Иванова', username: 'masha_iva', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', followers: 15400, kodexLevel: 4, kodexLevelName: 'Эксперт', growth: 340, isVerified: true },
  { id: 'u3', name: 'Елена Смирнова', username: 'elena_smile', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена', followers: 87300, kodexLevel: 5, kodexLevelName: 'Легенда', growth: 120, isVerified: true },
  { id: 'u5', name: 'Анна Кузнецова', username: 'anna_kuz', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна', followers: 45, kodexLevel: 1, kodexLevelName: 'Новичок', growth: 890, isVerified: false },
  { id: 'u7', name: 'Виктория Федорова', username: 'vika_fed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория', followers: 23400, kodexLevel: 3, kodexLevelName: 'Мастер', growth: 560, isVerified: true },
]

const TRENDING_POSTS: TrendingPost[] = [
  { id: 'tp1', authorName: 'Мария Иванова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', text: 'Ночная Москва — это другая планета 🌃✨ Кто со мной на ночную съёмку?', likes: 892, comments: 67, timestamp: '5 мин назад', tag: '#МоскваНочью' },
  { id: 'tp2', authorName: 'Елена Смирнова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена', text: 'Новый подкаст о выгорании уже в эфире! 🎙️ #МузыкаПодкаст', likes: 1203, comments: 89, timestamp: '12 мин назад', tag: '#МузыкаПодкаст' },
  { id: 'tp3', authorName: 'Виктория Федорова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория', text: 'Ремикс клипа набрал 10К просмотров! 🔥 #ТочкаКлипы #КодексЧеллендж', likes: 2341, comments: 156, timestamp: '30 мин назад', tag: '#КодексЧеллендж' },
]

// ============================================
// Trending Screen Component
// ============================================

export function TrendingScreen() {
  const { trendingOpen, setTrendingOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState<'tags' | 'creators' | 'posts'>('tags')

  return (
    <AnimatePresence>
      {trendingOpen && (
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
                <TrendingUp className="w-5 h-5 text-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Актуальное</h1>
              </div>
              <button
                onClick={() => setTrendingOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-4 gap-1 pb-2">
              {[
                { key: 'tags' as const, label: 'Хэштеги', icon: Hash },
                { key: 'creators' as const, label: 'Авторы', icon: Crown },
                { key: 'posts' as const, label: 'Посты', icon: Flame },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                    activeTab === tab.key
                      ? 'bg-[#6C5CE7] text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-120px)] pb-8">
            {activeTab === 'tags' && <TagsContent />}
            {activeTab === 'creators' && <CreatorsContent />}
            {activeTab === 'posts' && <PostsContent />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Tags Content
// ============================================

function TagsContent() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = ['Все', ...Array.from(new Set(TRENDING_TAGS.map(t => t.category)))]
  const filteredTags = selectedCategory && selectedCategory !== 'Все'
    ? TRENDING_TAGS.filter(t => t.category === selectedCategory)
    : TRENDING_TAGS

  return (
    <div className="px-4 pt-4 space-y-4">
      {/* Category pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              'shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all',
              (selectedCategory === cat || (!selectedCategory && cat === 'Все'))
                ? 'bg-[#6C5CE7]/10 text-[#6C5CE7]'
                : 'bg-muted/50 text-muted-foreground hover:text-foreground'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending tags list */}
      <div className="space-y-1">
        {filteredTags.map((tag, idx) => (
          <motion.div
            key={tag.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30 transition-colors cursor-pointer"
          >
            {/* Rank */}
            <div className={cn(
              'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0',
              idx === 0 ? 'bg-amber-100 text-amber-700' :
              idx === 1 ? 'bg-gray-100 text-gray-600' :
              idx === 2 ? 'bg-orange-100 text-orange-700' :
              'bg-muted/50 text-muted-foreground'
            )}>
              {idx + 1}
            </div>

            {/* Tag info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-sm">#{tag.tag}</span>
                {tag.isHot && (
                  <Badge className="bg-red-500/10 text-red-500 text-[9px] px-1.5 py-0">
                    <Flame className="w-2.5 h-2.5 mr-0.5" />
                    HOT
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">{formatNumber(tag.posts)} постов</span>
                <span className="text-[10px] text-muted-foreground/60">·</span>
                <span className="text-xs text-muted-foreground">{tag.category}</span>
              </div>
            </div>

            {/* Growth indicator */}
            <div className="flex items-center gap-1 text-emerald-500 shrink-0">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold">+{tag.growth}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// Creators Content
// ============================================

function CreatorsContent() {
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set())

  const toggleFollow = (id: string) => {
    setFollowedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        toast.info('Подписка отменена')
      } else {
        next.add(id)
        toast.success('Подписка оформлена!')
      }
      return next
    })
  }

  return (
    <div className="px-4 pt-4 space-y-3">
      {/* Top creators header */}
      <div className="flex items-center gap-2 mb-2">
        <Crown className="w-5 h-5 text-amber-500" />
        <h2 className="text-sm font-bold">Топ авторы</h2>
        <span className="text-xs text-muted-foreground">за неделю</span>
      </div>

      {TRENDING_CREATORS.map((creator, idx) => (
        <motion.div
          key={creator.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.08 }}
          className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:shadow-sm transition-all"
        >
          {/* Rank */}
          <div className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
            idx === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white' :
            idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
            idx === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
            'bg-muted text-muted-foreground'
          )}>
            {idx + 1}
          </div>

          {/* Avatar */}
          <Avatar className="size-10 shrink-0">
            <AvatarImage src={creator.avatar} alt={creator.name} />
            <AvatarFallback>{creator.name.slice(0, 2)}</AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm truncate">{creator.name}</span>
              {creator.isVerified && (
                <div className="w-4 h-4 rounded-full bg-[#6C5CE7] flex items-center justify-center shrink-0">
                  <Zap className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-muted-foreground">@{creator.username}</span>
              <span className="text-[10px] text-emerald-500 font-medium flex items-center gap-0.5">
                <ArrowUpRight className="w-2.5 h-2.5" />
                +{formatNumber(creator.growth)}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={cn(
                'text-[9px] px-1.5 py-0',
                creator.kodexLevel >= 4 ? 'bg-[#6C5CE7]/10 text-[#6C5CE7]' :
                creator.kodexLevel >= 3 ? 'bg-emerald-500/10 text-emerald-600' :
                'bg-muted text-muted-foreground'
              )}>
                {creator.kodexLevelName}
              </Badge>
              <span className="text-[10px] text-muted-foreground">{formatNumber(creator.followers)} подписчиков</span>
            </div>
          </div>

          {/* Follow button */}
          <Button
            size="sm"
            variant={followedIds.has(creator.id) ? 'secondary' : 'default'}
            className={cn(
              'text-xs shrink-0',
              followedIds.has(creator.id)
                ? ''
                : 'bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white'
            )}
            onClick={() => toggleFollow(creator.id)}
          >
            {followedIds.has(creator.id) ? 'Готово' : 'Подписаться'}
          </Button>
        </motion.div>
      ))}
    </div>
  )
}

// ============================================
// Posts Content
// ============================================

function PostsContent() {
  return (
    <div className="px-4 pt-4 space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Flame className="w-5 h-5 text-red-500" />
        <h2 className="text-sm font-bold">Горячие посты</h2>
        <span className="text-xs text-muted-foreground">сейчас</span>
      </div>

      {TRENDING_POSTS.map((post, idx) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.08 }}
          className="p-3 rounded-xl border border-border bg-card"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <Avatar className="size-8">
              <AvatarImage src={post.authorAvatar} alt={post.authorName} />
              <AvatarFallback className="text-xs">{post.authorName.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <span className="font-semibold text-sm">{post.authorName}</span>
              <span className="text-xs text-muted-foreground ml-1.5">{post.timestamp}</span>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-2">{post.text}</p>

          <div className="flex items-center gap-3">
            <Badge className="bg-[#6C5CE7]/10 text-[#6C5CE7] text-[10px]">
              {post.tag}
            </Badge>
            <div className="flex items-center gap-3 text-xs text-muted-foreground ml-auto">
              <span className="flex items-center gap-1">
                <Flame className="w-3 h-3" />
                {formatNumber(post.likes)}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {formatNumber(post.comments)}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
