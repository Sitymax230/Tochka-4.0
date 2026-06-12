'use client'

import { useMemo, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell,
  Search,
  Menu,
  Home,
  Map,
  PlusSquare,
  Plus,
  MessageCircle,
  User,
  RefreshCw,
  TrendingUp,
  Film,
  Headphones,
  Music,
  Sparkles,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import { useAppStore, type FeedFilter } from '@/stores/app-store'
import {
  getPostsWithUsers,
  getClipsWithUsers,
  clips,
  audioTracks,
  users,
  type Clip,
} from '@/lib/mock-data'
import { cn, formatNumber } from '@/lib/utils-tochka'
import { StoriesRow } from './stories-row'
import { PostCard } from './post-card'
import { ClipCard } from './clip-card'
import { VideoCard } from './video-card'
import { AudioCard } from './audio-card'
import { VideoHome } from './video-home'
import { DuelsSection } from './duels-section'
import { WeatherWidget } from './weather-widget'
import { QuickActions } from './quick-actions'
import { PollWidget } from './poll-widget'
import { PendingUploadBadge } from './network-status'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

// ============================================
// Feed Filter Tabs
// ============================================

const FEED_FILTERS: { key: FeedFilter; label: string; icon?: React.ReactNode }[] = [
  { key: 'all', label: 'Все', icon: <Sparkles className="size-3" /> },
  { key: 'subscriptions', label: 'Подписки' },
  { key: 'posts', label: 'Посты' },
  { key: 'clips', label: 'Клипы', icon: <Film className="size-3" /> },
  { key: 'video', label: 'Видео' },
  { key: 'audio', label: 'Аудио', icon: <Headphones className="size-3" /> },
  { key: 'district', label: 'Район' },
]

export function FeedFilterTabs() {
  const feedFilter = useAppStore((s) => s.feedFilter)
  const setFeedFilter = useAppStore((s) => s.setFeedFilter)

  return (
    <div className="flex gap-1.5 px-4 py-2 overflow-x-auto no-scrollbar scroll-snap-x">
      {FEED_FILTERS.map(({ key, label, icon }) => {
        const isActive = feedFilter === key
        return (
          <button
            key={`feed-filter-${key}`}
            onClick={() => setFeedFilter(key)}
            className={cn(
              'shrink-0 flex items-center gap-1 h-9 px-4 rounded-full text-[13px] font-medium transition-all duration-200',
              isActive
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            {icon}
            {label}
          </button>
        )
      })}
    </div>
  )
}

// ============================================
// Pull to Refresh Indicator
// ============================================

function PullToRefreshIndicator({ isRefreshing }: { isRefreshing: boolean }) {
  return (
    <AnimatePresence>
      {isRefreshing && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 48, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center overflow-hidden"
        >
          <div className="pull-refresh-spinner w-5 h-5">
            <RefreshCw className="size-5 text-primary" />
          </div>
          <span className="ml-2 text-sm text-muted-foreground">Обновление...</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Section Header
// ============================================

function SectionHeader({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 pt-4 pb-2">
      <span className="size-1.5 rounded-full bg-primary shrink-0" />
      {icon && <span className="text-primary">{icon}</span>}
      <h2 className="text-[15px] font-bold text-foreground tracking-tight">{title}</h2>
      <div className="section-divider flex-1" />
    </div>
  )
}

// ============================================
// Suggested Users Section
// ============================================

function SuggestedUsersSection() {
  const suggestedUsers = users.filter((u) => u.id !== 'user-1').slice(0, 6)
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set())

  const toggleFollow = (id: string) => {
    setFollowedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="py-2">
      <SectionHeader title="Рекомендуемые пользователи" icon={<UserPlus className="size-4" />} />
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-snap-x pb-1 px-4">
        {suggestedUsers.map((user, i) => (
          <motion.div
            key={`suggested-${user.id}`}
            className="shrink-0 w-[140px] suggested-card-enhanced shadow-sm p-4 flex flex-col items-center text-center rounded-2xl bg-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Avatar className="size-14 mb-2 ring-2 ring-primary/10">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-semibold truncate w-full">{user.name.split(' ')[0]}</span>
            <span className="text-[10px] text-muted-foreground">{formatNumber(user.followers)} подп.</span>
            <button
              onClick={() => toggleFollow(user.id)}
              className={cn(
                'mt-2.5 w-full py-1.5 rounded-full text-[11px] font-medium transition-all duration-200 shadow-sm',
                followedIds.has(user.id)
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
            >
              {followedIds.has(user.id) ? 'Готово' : 'Подписаться'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function UserPlus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" x2="19" y1="8" y2="14" />
      <line x1="22" x2="16" y1="11" y2="11" />
    </svg>
  )
}

// ============================================
// Infinite Scroll Loading Indicator
// ============================================

function LoadingIndicator({ isLoading }: { isLoading?: boolean }) {
  if (!isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <p className="text-xs text-muted-foreground/50">● ● ●</p>
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center py-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      >
        <RefreshCw className="size-5 text-primary/50" />
      </motion.div>
      <span className="ml-2 text-sm text-muted-foreground">Загрузка...</span>
    </div>
  )
}

// ============================================
// Empty State Component
// ============================================

function EmptyState({ filter }: { filter: FeedFilter }) {
  const messages: Record<FeedFilter, { title: string; subtitle: string; icon: React.ReactNode }> = {
    all: {
      title: 'Пока ничего нет',
      subtitle: 'Подпишитесь на людей, чтобы видеть их контент',
      icon: <Home className="size-8 text-muted-foreground/30" />,
    },
    subscriptions: {
      title: 'Нет подписок',
      subtitle: 'Подпишитесь на авторов, чтобы видеть их посты',
      icon: <User className="size-8 text-muted-foreground/30" />,
    },
    posts: {
      title: 'Нет постов',
      subtitle: 'Посты появятся, когда их опубликуют',
      icon: <MessageCircle className="size-8 text-muted-foreground/30" />,
    },
    clips: {
      title: 'Нет клипов',
      subtitle: 'Клипы появятся, когда их опубликуют',
      icon: <Film className="size-8 text-muted-foreground/30" />,
    },
    video: {
      title: 'Нет видео',
      subtitle: 'Видео появятся, когда их опубликуют',
      icon: <Film className="size-8 text-muted-foreground/30" />,
    },
    audio: {
      title: 'Нет аудио',
      subtitle: 'Аудио появятся, когда их опубликуют',
      icon: <Music className="size-8 text-muted-foreground/30" />,
    },
    district: {
      title: 'Нет постов с геометками',
      subtitle: 'Посты с геометками рядом с вами появятся здесь',
      icon: <Map className="size-8 text-muted-foreground/30" />,
    },
  }

  const msg = messages[filter]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="text-center py-12"
    >
      <div className="size-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
        {msg.icon}
      </div>
      <p className="text-muted-foreground font-medium">{msg.title}</p>
      <p className="text-xs text-muted-foreground mt-1 max-w-[240px] mx-auto">{msg.subtitle}</p>
    </motion.div>
  )
}

// ============================================
// Feed Content based on filter
// ============================================

function FeedContent() {
  const feedFilter = useAppStore((s) => s.feedFilter)
  const isMinor = useAppStore((s) => s.isMinor)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showLoading, setShowLoading] = useState(false)

  const postsWithUsers = useMemo(() => getPostsWithUsers(), [])
  const clipsWithUsers = useMemo(() => getClipsWithUsers(), [])

  // Filter out adult content for minors
  const filteredPosts = useMemo(
    () => isMinor ? postsWithUsers.filter((p) => !p.isAdultContent) : postsWithUsers,
    [postsWithUsers, isMinor]
  )

  // District feed: posts with geo tags
  const districtPosts = useMemo(
    () => filteredPosts.filter((p) => p.geoTag),
    [filteredPosts]
  )

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }, [])

  // 'all' filter: mix of posts and clips
  if (feedFilter === 'all') {
    return (
      <div className="space-y-4">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />

        {/* Pending upload indicator */}
        <PendingUploadBadge />

        <SectionHeader title="Популярное" icon={<TrendingUp className="size-4" />} />

        {filteredPosts.slice(0, 3).map((post, idx) => (
          <div key={post.id}>
            <PostCard post={post} index={idx} isPinned={idx === 0} />
          </div>
        ))}

        <SuggestedUsersSection />

        <SectionHeader title="Клипы для вас" icon={<Film className="size-4" />} />

        {clipsWithUsers[0] && (
          <ClipCard clip={clipsWithUsers[0]} />
        )}

        <SectionHeader title="Свежие посты" icon={<Sparkles className="size-4" />} />

        <PollWidget />

        {filteredPosts.slice(3).map((post, idx) => (
          <div key={post.id}>
            <PostCard post={post} index={idx} />
            {/* Insert a duel after the 2nd post in this section */}
            {idx === 1 && (
              <div className="mt-4">
                <DuelsSection />
              </div>
            )}
            {/* Insert a clip card every 3 posts */}
            {(idx + 1) % 3 === 0 && clipsWithUsers[Math.floor((idx + 1) / 3)] && (
              <div className="mt-4">
                <ClipCard clip={clipsWithUsers[Math.floor((idx + 1) / 3)]} />
              </div>
            )}
          </div>
        ))}

        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'subscriptions' filter
  if (feedFilter === 'subscriptions') {
    const subPosts = filteredPosts.slice(0, 6)
    if (subPosts.length === 0) return <EmptyState filter="subscriptions" />

    return (
      <div className="space-y-4">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />
        <SectionHeader title="Подписки" icon={<User className="size-4" />} />
        {subPosts.map((post, idx) => (
          <div key={post.id}>
            <PostCard post={post} index={idx} />
            {(idx + 1) % 3 === 0 && clipsWithUsers[(idx + 1) / 3 - 1] && (
              <div className="mt-4">
                <ClipCard clip={clipsWithUsers[(idx + 1) / 3 - 1]} />
              </div>
            )}
          </div>
        ))}
        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'posts' filter
  if (feedFilter === 'posts') {
    if (filteredPosts.length === 0) return <EmptyState filter="posts" />

    return (
      <div className="space-y-4">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />
        <SectionHeader title="Все посты" icon={<MessageCircle className="size-4" />} />
        {filteredPosts.map((post, idx) => (
          <PostCard key={post.id} post={post} index={idx} isPinned={idx === 0} />
        ))}
        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'clips' filter
  if (feedFilter === 'clips') {
    if (clipsWithUsers.length === 0) return <EmptyState filter="clips" />

    return (
      <div className="space-y-4">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />
        <SectionHeader title="Клипы" icon={<Film className="size-4" />} />
        {clipsWithUsers.map((clip) => (
          <ClipCard key={clip.id} clip={clip} />
        ))}
        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'video' filter — use enhanced VideoHome component
  if (feedFilter === 'video') {
    return <VideoHome />
  }

  // 'audio' filter
  if (feedFilter === 'audio') {
    if (audioTracks.length === 0) return <EmptyState filter="audio" />

    return (
      <div className="space-y-3">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />
        <SectionHeader title="Аудио" icon={<Headphones className="size-4" />} />
        {audioTracks.map((track) => (
          <AudioCard key={track.id} track={track} />
        ))}
        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'district' filter
  if (feedFilter === 'district') {
    return (
      <div className="space-y-4">
        <PullToRefreshIndicator isRefreshing={isRefreshing} />
        <SectionHeader title="Районная лента" icon={<Map className="size-4" />} />
        <p className="text-xs text-muted-foreground -mt-2">
          Посты с геометками рядом с вами
        </p>
        {districtPosts.length > 0 ? (
          districtPosts.map((post, idx) => (
            <PostCard key={post.id} post={post} index={idx} />
          ))
        ) : (
          <EmptyState filter="district" />
        )}
        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  return null
}

// ============================================
// Main Home Feed (content only, no shell)
// ============================================

// ============================================
// Discover Banner
// ============================================

function DiscoverBanner() {
  const { setDiscoverOpen } = useAppStore()
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="px-4 pt-1 pb-2"
    >
      <button
        onClick={() => setDiscoverOpen(true)}
        className="w-full relative overflow-hidden rounded-2xl p-4 tochka-gradient text-white shadow-xl border border-white/20"
      >
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/5" />
        <div className="absolute top-2 right-20 w-8 h-8 rounded-full bg-white/10" />

        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="size-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm">Обзор</p>
            <p className="text-white/80 text-[11px]">Тренды, хештеги и рекомендации</p>
          </div>
          <ChevronRight className="size-5 text-white/60" />
        </div>
      </button>
    </motion.div>
  )
}

// ============================================
// Main Home Feed (content only, no shell)
// ============================================

export function HomeFeed() {
  const feedFilter = useAppStore((s) => s.feedFilter)

  // For video and audio filters, render the dedicated component full-screen
  if (feedFilter === 'video') {
    return (
      <div className="page-transition">
        <FeedFilterTabs />
        <VideoHome />
      </div>
    )
  }

  if (feedFilter === 'audio') {
    return (
      <div className="page-transition">
        <FeedFilterTabs />
        <div className="px-4 space-y-3 pb-4">
          {audioTracks.length === 0 ? (
            <EmptyState filter="audio" />
          ) : (
            <>
              <SectionHeader title="Аудио" icon={<Headphones className="size-4" />} />
              {audioTracks.map((track) => (
                <AudioCard key={track.id} track={track} />
              ))}
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="page-transition">
      <FeedFilterTabs />
      <StoriesRow />
      <DiscoverBanner />
      <WeatherWidget />
      <QuickActions />
      <div className="px-4 space-y-4 pb-4 section-transition">
        <FeedContent />
      </div>
    </div>
  )
}
