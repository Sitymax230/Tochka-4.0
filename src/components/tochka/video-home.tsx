'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Mic,
  Camera,
  Plus,
  Play,
  Clock,
  Eye,
  Flame,
  Film,
  Users,
  TrendingUp,
  ChevronRight,
  X,
  Loader2,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import {
  videoItems,
  videoChannels,
  clips,
  type VideoItem,
  type VideoChannel,
} from '@/lib/mock-data'
import { formatNumber, formatDuration, cn } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { getUserById } from '@/lib/mock-data'
import { ClipCard } from './clip-card'

// --------------------------------------------
// Category Pills
// --------------------------------------------
const CATEGORIES = ['Все', 'Музыка', 'Игры', 'Обучение', 'Подкасты', 'Спорт', 'Юмор', 'Наука', 'Путешествия']

// Category mapping from mock data categories to pill categories
const CATEGORY_MAP: Record<string, string> = {
  'Технологии': 'Обучение',
  'Лайфстайл': 'Юмор',
  'Игры': 'Игры',
  'Наука': 'Наука',
  'Путешествия': 'Путешествия',
  'Музыка': 'Музыка',
  'Спорт': 'Спорт',
}

function CategoryPills() {
  const videoCategory = useAppStore((s) => s.videoCategory)
  const setVideoCategory = useAppStore((s) => s.setVideoCategory)
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar scroll-snap-x"
    >
      {CATEGORIES.map((cat) => {
        const isActive = videoCategory === cat
        return (
          <button
            key={`cat-${cat}`}
            onClick={() => setVideoCategory(cat)}
            className={cn(
              'shrink-0 h-8 px-4 rounded-lg text-[13px] font-medium transition-all duration-200',
              isActive
                ? 'bg-[#6C5CE7] text-white shadow-sm'
                : 'bg-[#272727] text-white/70 hover:bg-[#3a3a3a] hover:text-white'
            )}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}

// --------------------------------------------
// Section Tabs
// --------------------------------------------
const SECTIONS = [
  { key: 'recommendations' as const, label: 'Рекомендации', icon: Play },
  { key: 'shorts' as const, label: 'Shorts', icon: Film },
  { key: 'subscriptions' as const, label: 'Подписки', icon: Users },
  { key: 'trending' as const, label: 'В тренде', icon: TrendingUp },
]

function SectionTabs() {
  const videoSection = useAppStore((s) => s.videoSection)
  const setVideoSection = useAppStore((s) => s.setVideoSection)

  return (
    <div className="flex gap-1 px-4 py-2">
      {SECTIONS.map(({ key, label, icon: Icon }) => {
        const isActive = videoSection === key
        return (
          <button
            key={`section-${key}`}
            onClick={() => setVideoSection(key)}
            className={cn(
              'flex items-center gap-1.5 h-9 px-3 rounded-lg text-[13px] font-medium transition-all duration-200',
              isActive
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/80'
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        )
      })}
    </div>
  )
}

// --------------------------------------------
// Video Grid Card
// --------------------------------------------
function VideoGridCard({ video, index }: { video: VideoItem; index: number }) {
  const { setActiveVideoId, setVideoPlayerOpen } = useAppStore()
  const channel = videoChannels.find((c) => c.id === video.channelId)
  const [isHovered, setIsHovered] = useState(false)

  const handleOpenVideo = () => {
    setActiveVideoId(video.id)
    setVideoPlayerOpen(true)
  }

  return (
    <motion.div
      className="cursor-pointer group"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      onClick={handleOpenVideo}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#1a1a1a]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Hover overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 flex items-center justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <Play className="size-6 text-white fill-white ml-0.5" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Duration badge */}
        <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-white text-[11px] font-medium">
          {formatDuration(video.duration)}
        </div>
      </div>

      {/* Info */}
      <div className="flex gap-2.5 mt-2.5">
        <Avatar className="size-9 shrink-0 mt-0.5">
          <AvatarImage src={channel?.avatar} alt={channel?.name} />
          <AvatarFallback className="text-[10px]">{channel?.name?.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="text-[13px] font-medium leading-snug text-white line-clamp-2">
            {video.title}
          </h3>
          <p className="text-[11px] text-white/50 mt-0.5 flex items-center gap-1">
            {channel?.name}
            {channel?.verified && (
              <svg className="size-3 text-[#6C5CE7]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
            )}
          </p>
          <p className="text-[11px] text-white/40">
            {formatNumber(video.views)} просмотров · {formatRelativeTimeShort(video.uploadedAt)}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// --------------------------------------------
// Short video card (vertical, for Shorts section)
// --------------------------------------------
function ShortCard({ video, index }: { video: VideoItem; index: number }) {
  const channel = videoChannels.find((c) => c.id === video.channelId)

  return (
    <motion.div
      className="cursor-pointer group"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-[#1a1a1a] max-h-[280px]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-[12px] font-medium text-white line-clamp-2">{video.title}</h3>
          <p className="text-[10px] text-white/60 mt-0.5">{formatNumber(video.views)} просмотров</p>
        </div>
        {/* Play icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="size-5 text-white fill-white ml-0.5" />
        </div>
      </div>
    </motion.div>
  )
}

// --------------------------------------------
// Channel avatar row for subscriptions
// --------------------------------------------
function ChannelAvatarRow() {
  return (
    <div className="flex gap-4 px-4 py-3 overflow-x-auto no-scrollbar">
      {videoChannels.map((channel) => (
        <div key={channel.id} className="flex flex-col items-center gap-1 shrink-0">
          <Avatar className="size-14 ring-2 ring-[#6C5CE7] ring-offset-2 ring-offset-[#0f0f0f]">
            <AvatarImage src={channel.avatar} alt={channel.name} />
            <AvatarFallback className="text-xs">{channel.name.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <span className="text-[10px] text-white/60 max-w-[56px] truncate">{channel.name}</span>
        </div>
      ))}
    </div>
  )
}

// --------------------------------------------
// Search Bar
// --------------------------------------------
function VideoSearchBar() {
  const [query, setQuery] = useState('')
  const setVideoUploadOpen = useAppStore((s) => s.setVideoUploadOpen)

  return (
    <div className="flex items-center gap-2 px-4 py-2">
      <div className="flex-1 flex items-center bg-[#272727] rounded-full px-4 py-2 gap-2">
        <Search className="size-4 text-white/40 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск видео"
          className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 outline-none"
        />
        {query && (
          <button onClick={() => setQuery('')} className="shrink-0">
            <X className="size-4 text-white/40" />
          </button>
        )}
        <button className="shrink-0">
          <Mic className="size-4 text-white/40" />
        </button>
      </div>
      <button
        onClick={() => setVideoUploadOpen(true)}
        className="shrink-0 w-9 h-9 rounded-full bg-[#272727] flex items-center justify-center hover:bg-[#3a3a3a] transition-colors"
      >
        <Camera className="size-4 text-white/70" />
      </button>
    </div>
  )
}

// --------------------------------------------
// Trending badge
// --------------------------------------------
function TrendingBadge() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-1.5">
      <Flame className="size-4 text-orange-400" />
      <span className="text-[12px] text-white/50">Популярное за последние 24 часа</span>
    </div>
  )
}

// --------------------------------------------
// Loading skeleton
// --------------------------------------------
function VideoGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={`skeleton-${i}`} className="animate-pulse">
          <div className="aspect-video rounded-xl bg-[#1a1a1a]" />
          <div className="flex gap-2.5 mt-2.5">
            <div className="size-9 rounded-full bg-[#1a1a1a]" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3.5 bg-[#1a1a1a] rounded w-3/4" />
              <div className="h-3 bg-[#1a1a1a] rounded w-1/2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// --------------------------------------------
// Main content sections
// --------------------------------------------
function RecommendationsSection() {
  const videoCategory = useAppStore((s) => s.videoCategory)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [videoCategory])

  const filteredVideos = useMemo(() => {
    if (videoCategory === 'Все') return videoItems
    return videoItems.filter((v) => CATEGORY_MAP[v.category] === videoCategory)
  }, [videoCategory])

  if (loading) return <VideoGridSkeleton />

  if (filteredVideos.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <Film className="size-12 text-white/20 mx-auto mb-3" />
        <p className="text-white/50 text-sm">Видео не найдены</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
      {filteredVideos.map((video, idx) => (
        <VideoGridCard key={video.id} video={video} index={idx} />
      ))}
    </div>
  )
}

function ShortsSection() {
  const shorts = useMemo(() => videoItems.filter((v) => v.duration <= 600), [])
  const allClips = clips

  return (
    <div className="space-y-4">
      {/* Short vertical videos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 px-4">
        {shorts.map((video, idx) => (
          <ShortCard key={video.id} video={video} index={idx} />
        ))}
      </div>

      {/* Clips section */}
      <div className="px-4">
        <h3 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
          <Film className="size-4 text-[#6C5CE7]" />
          Клипы
        </h3>
        <div className="space-y-4">
          {allClips.slice(0, 4).map((clip) => (
            <ClipCard key={clip.id} clip={clip} />
          ))}
        </div>
      </div>
    </div>
  )
}

function SubscriptionsSection() {
  const subscriptionVideos = useMemo(() => {
    // Simulate subscription: get videos from first 3 channels
    const subChannelIds = ['vch-1', 'vch-2', 'vch-3']
    return videoItems
      .filter((v) => subChannelIds.includes(v.channelId))
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
  }, [])

  return (
    <div className="space-y-3">
      <ChannelAvatarRow />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
        {subscriptionVideos.map((video, idx) => (
          <VideoGridCard key={video.id} video={video} index={idx} />
        ))}
      </div>
    </div>
  )
}

function TrendingSection() {
  const trendingVideos = useMemo(() => {
    return [...videoItems]
      .sort((a, b) => b.views - a.views)
      .slice(0, 12)
  }, [])

  return (
    <div className="space-y-2">
      <TrendingBadge />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
        {trendingVideos.map((video, idx) => (
          <VideoGridCard key={video.id} video={video} index={idx} />
        ))}
      </div>
    </div>
  )
}

// --------------------------------------------
// Relative time short formatter
// --------------------------------------------
function formatRelativeTimeShort(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 60) return `${diffMins} мин назад`
  if (diffHours < 24) return `${diffHours} ч назад`
  if (diffDays === 1) return 'вчера'
  if (diffDays < 7) return `${diffDays} дн. назад`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} нед. назад`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} мес. назад`
  return `${Math.floor(diffDays / 365)} г. назад`
}

// --------------------------------------------
// Main Video Home Component
// --------------------------------------------
export function VideoHome() {
  const videoSection = useAppStore((s) => s.videoSection)

  return (
    <div className="bg-[#0f0f0f] min-h-screen">
      {/* Search bar */}
      <VideoSearchBar />

      {/* Category pills */}
      <CategoryPills />

      {/* Section tabs */}
      <SectionTabs />

      {/* Content */}
      <div className="pt-2 pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={videoSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {videoSection === 'recommendations' && <RecommendationsSection />}
            {videoSection === 'shorts' && <ShortsSection />}
            {videoSection === 'subscriptions' && <SubscriptionsSection />}
            {videoSection === 'trending' && <TrendingSection />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
