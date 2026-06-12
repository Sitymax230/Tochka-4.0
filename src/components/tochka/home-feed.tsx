'use client'

import { useMemo, useState, useCallback } from 'react'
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
import { usePosts, useClips } from '@/hooks/use-api'
import {
  audioTracks,
  users as mockUsers,
  getPostsWithUsers,
  getClipsWithUsers,
  type Clip,
  type PostWithUser,
  type ClipWithUser,
} from '@/lib/mock-data'
import { cn, formatNumber, getKodexLevelName, parseBadges } from '@/lib/utils-tochka'
import { StoriesRow } from './stories-row'
import { PostCard } from './post-card'
import { ClipCard } from './clip-card'
import { AudioCard } from './audio-card'
import { VideoHome } from './video-home'
import { DuelsSection } from './duels-section'
import { WeatherWidget } from './weather-widget'
import { QuickActions } from './quick-actions'
import { PollWidget } from './poll-widget'
import { PendingUploadBadge } from './network-status'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'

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
// Feed Skeleton Loaders
// ============================================

function PostSkeleton() {
  return (
    <div className="premium-card p-4 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-full" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-2.5 w-20" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
      <Skeleton className="h-40 w-full rounded-xl" />
      <div className="flex gap-3">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
    </div>
  )
}

function ClipSkeleton() {
  return (
    <div className="premium-card overflow-hidden">
      <Skeleton className="aspect-[9/16] w-full" />
    </div>
  )
}

// ============================================
// Suggested Users Section
// ============================================

function SuggestedUsersSection() {
  const suggestedUsers = mockUsers.filter((u) => u.id !== 'user-1').slice(0, 6)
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
// Error State
// ============================================

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-12"
    >
      <div className="size-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-3">
        <RefreshCw className="size-7 text-destructive/50" />
      </div>
      <p className="text-muted-foreground font-medium">Не удалось загрузить</p>
      <p className="text-xs text-muted-foreground mt-1">Проверьте подключение к интернету</p>
      <button
        onClick={onRetry}
        className="mt-3 text-primary text-sm font-medium hover:underline"
      >
        Попробовать снова
      </button>
    </motion.div>
  )
}

// ============================================
// Map API data to PostWithUser format
// ============================================

function mapPostToPostWithUser(post: Record<string, unknown>): PostWithUser {
  const author = post.author as Record<string, unknown> | undefined
  const authorKodexLevel = (author?.kodexLevel as number) || 1
  // Parse images: could be JSON array string or comma-separated string
  const rawImages = post.images as string | undefined
  let parsedImages: string[] = []
  if (rawImages) {
    try {
      const jsonParsed = JSON.parse(rawImages)
      if (Array.isArray(jsonParsed)) {
        parsedImages = jsonParsed.filter(Boolean)
      }
    } catch {
      parsedImages = rawImages.split(',').filter(Boolean)
    }
  }
  // Parse tags: could be comma-separated string
  const rawTags = post.tags as string | undefined
  let parsedTags: string[] = []
  if (rawTags) {
    parsedTags = rawTags.split(',').filter(Boolean)
  }
  // Parse reactions: could be JSON string
  const rawReactions = post.reactions
  const defaultReactions: Record<string, number> = { fire: 0, laugh: 0, heart: 0, hundred: 0, handshake: 0 }
  let parsedReactions: Record<string, number> = { ...defaultReactions }
  if (rawReactions) {
    if (typeof rawReactions === 'string') {
      try {
        parsedReactions = { ...defaultReactions, ...JSON.parse(rawReactions) }
      } catch {
        // keep default
      }
    } else if (typeof rawReactions === 'object' && rawReactions !== null) {
      parsedReactions = { ...defaultReactions, ...(rawReactions as Record<string, number>) }
    }
  }

  return {
    id: (post.id as string) || '',
    userId: (post.authorId as string) || '',
    text: (post.text as string) || '',
    images: parsedImages,
    tags: parsedTags,
    geoTag: post.geoTag as string | undefined,
    isAdultContent: post.isAdultContent as boolean | undefined,
    reactions: parsedReactions,
    commentsCount: (post.commentsCount as number) || 0,
    sharesCount: (post.sharesCount as number) || 0,
    timestamp: (post.timestamp as string) || (post.createdAt as string) || new Date().toISOString(),
    user: author ? {
      id: (author.id as string) || '',
      name: (author.name as string) || 'Пользователь',
      username: (author.username as string) || 'user',
      avatar: (author.avatar as string) || '',
      kodexLevel: authorKodexLevel,
      kodexLevelName: (author.kodexLevelName as string) || getKodexLevelName(authorKodexLevel),
    } : {
      id: (post.authorId as string) || '',
      name: 'Пользователь',
      username: 'user',
      avatar: '',
      kodexLevel: 1,
      kodexLevelName: 'Новичок',
    },
  }
}

function mapClipToClipWithUser(clip: Record<string, unknown>): ClipWithUser {
  const author = clip.author as Record<string, unknown> | undefined
  const authorKodexLevel = (author?.kodexLevel as number) || 1
  // Parse reactions: could be JSON string or object
  const rawReactions = clip.reactions
  let parsedReactions: { fire: number; laugh: number; heart: number; hundred: number; handshake: number } = { fire: 0, laugh: 0, heart: 0, hundred: 0, handshake: 0 }
  if (rawReactions) {
    if (typeof rawReactions === 'string') {
      try {
        parsedReactions = { ...parsedReactions, ...JSON.parse(rawReactions) }
      } catch {
        // keep default
      }
    } else if (typeof rawReactions === 'object' && rawReactions !== null) {
      parsedReactions = { ...parsedReactions, ...(rawReactions as Record<string, number>) }
    }
  }
  return {
    id: (clip.id as string) || '',
    userId: (clip.authorId as string) || '',
    description: (clip.description as string) || '',
    thumbnailUrl: (clip.thumbnailUrl as string) || '',
    musicTrack: (clip.musicTrack as string) || '',
    reactions: parsedReactions,
    commentsCount: (clip.commentsCount as number) || 0,
    sharesCount: (clip.sharesCount as number) || 0,
    isDuel: (clip.isDuel as boolean) || false,
    isRemix: (clip.isRemix as boolean) || false,
    user: author ? {
      id: (author.id as string) || '',
      name: (author.name as string) || 'Пользователь',
      username: (author.username as string) || 'user',
      avatar: (author.avatar as string) || '',
      kodexLevel: authorKodexLevel,
      kodexLevelName: (author.kodexLevelName as string) || getKodexLevelName(authorKodexLevel),
    } : {
      id: (clip.authorId as string) || '',
      name: 'Пользователь',
      username: 'user',
      avatar: '',
      kodexLevel: 1,
      kodexLevelName: 'Новичок',
    },
  }
}

// ============================================
// Feed Content based on filter
// ============================================

function FeedContent() {
  const feedFilter = useAppStore((s) => s.feedFilter)
  const isMinor = useAppStore((s) => s.isMinor)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Fetch posts from API with React Query
  const postsQuery = usePosts(1, feedFilter === 'all' ? 'all' : feedFilter)
  const clipsQuery = useClips(1)

  // Map API data to component-compatible format, fallback to mock
  const postsWithUsers: PostWithUser[] = useMemo(() => {
    if (postsQuery.data?.posts?.length) {
      return postsQuery.data.posts.map(mapPostToPostWithUser)
    }
    // Fallback to mock data
    if (postsQuery.isError || (!postsQuery.isLoading && !postsQuery.data?.posts?.length)) {
      try {
        return getPostsWithUsers() as PostWithUser[]
      } catch {
        return []
      }
    }
    return []
  }, [postsQuery.data, postsQuery.isError, postsQuery.isLoading])

  const clipsWithUsers: ClipWithUser[] = useMemo(() => {
    if (clipsQuery.data?.clips?.length) {
      return clipsQuery.data.clips.map(mapClipToClipWithUser)
    }
    if (clipsQuery.isError || (!clipsQuery.isLoading && !clipsQuery.data?.clips?.length)) {
      try {
        return getClipsWithUsers() as ClipWithUser[]
      } catch {
        return []
      }
    }
    return []
  }, [clipsQuery.data, clipsQuery.isError, clipsQuery.isLoading])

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
    postsQuery.refetch()
    clipsQuery.refetch()
    setTimeout(() => setIsRefreshing(false), 1500)
  }, [postsQuery, clipsQuery])

  // Show loading skeletons on first load
  const isPostsLoading = postsQuery.isLoading && postsWithUsers.length === 0
  const isClipsLoading = clipsQuery.isLoading && clipsWithUsers.length === 0

  // 'all' filter: mix of posts and clips
  if (feedFilter === 'all') {
    if (isPostsLoading) {
      return (
        <div className="space-y-4">
          <SectionHeader title="Популярное" icon={<TrendingUp className="size-4" />} />
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </div>
      )
    }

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

        {isClipsLoading ? (
          <ClipSkeleton />
        ) : (
          clipsWithUsers[0] && <ClipCard clip={clipsWithUsers[0]} />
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

        {postsQuery.error && !postsWithUsers.length && (
          <ErrorState onRetry={() => postsQuery.refetch()} />
        )}

        <LoadingIndicator isLoading={isRefreshing} />
      </div>
    )
  }

  // 'subscriptions' filter
  if (feedFilter === 'subscriptions') {
    const subPosts = filteredPosts.slice(0, 6)
    if (isPostsLoading) {
      return <div className="space-y-4"><PostSkeleton /><PostSkeleton /><PostSkeleton /></div>
    }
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
    if (isPostsLoading) {
      return <div className="space-y-4"><PostSkeleton /><PostSkeleton /><PostSkeleton /></div>
    }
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
    if (isClipsLoading) {
      return <div className="space-y-4"><ClipSkeleton /><ClipSkeleton /><ClipSkeleton /></div>
    }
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
    if (isPostsLoading) {
      return <div className="space-y-4"><PostSkeleton /><PostSkeleton /></div>
    }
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
