'use client'

import { useMemo } from 'react'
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
} from 'lucide-react'
import { useAppStore, type FeedFilter } from '@/stores/app-store'
import {
  getPostsWithUsers,
  getClipsWithUsers,
  clips,
  audioTracks,
  type Clip,
} from '@/lib/mock-data'
import { cn } from '@/lib/utils-tochka'
import { StoriesRow } from './stories-row'
import { PostCard } from './post-card'
import { ClipCard } from './clip-card'
import { VideoCard } from './video-card'
import { AudioCard } from './audio-card'
import { DuelsSection } from './duels-section'

// ============================================
// Feed Filter Tabs
// ============================================

const FEED_FILTERS: { key: FeedFilter; label: string }[] = [
  { key: 'all', label: 'Все' },
  { key: 'subscriptions', label: 'Подписки' },
  { key: 'posts', label: 'Посты' },
  { key: 'clips', label: 'Клипы' },
  { key: 'video', label: 'Видео' },
  { key: 'audio', label: 'Аудио' },
  { key: 'district', label: 'Район' },
]

export function FeedFilterTabs() {
  const feedFilter = useAppStore((s) => s.feedFilter)
  const setFeedFilter = useAppStore((s) => s.setFeedFilter)

  return (
    <div className="flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar">
      {FEED_FILTERS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFeedFilter(key)}
          className={cn(
            'tochka-chip shrink-0',
            feedFilter === key && 'active'
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

// ============================================
// Feed Content based on filter
// ============================================

function FeedContent() {
  const feedFilter = useAppStore((s) => s.feedFilter)

  const postsWithUsers = useMemo(() => getPostsWithUsers(), [])
  const clipsWithUsers = useMemo(() => getClipsWithUsers(), [])

  // District feed: posts with geo tags
  const districtPosts = useMemo(
    () => postsWithUsers.filter((p) => p.geoTag),
    [postsWithUsers]
  )

  // 'all' filter: mix of posts and clips
  if (feedFilter === 'all') {
    return (
      <div className="space-y-4">
        {postsWithUsers.map((post, idx) => (
          <div key={post.id}>
            <PostCard post={post} />
            {/* Insert a duel after the 4th post */}
            {idx === 3 && (
              <div className="mt-4">
                <DuelsSection />
              </div>
            )}
            {/* Insert a clip card every 3 posts */}
            {(idx + 1) % 3 === 0 && clipsWithUsers[(idx + 1) / 3 - 1] && (
              <div className="mt-4">
                <ClipCard clip={clipsWithUsers[(idx + 1) / 3 - 1]} />
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  // 'subscriptions' filter: same as 'all' but labeled
  if (feedFilter === 'subscriptions') {
    return (
      <div className="space-y-4">
        <div className="px-1 pt-1">
          <h2 className="text-sm font-semibold text-primary">Подписки</h2>
        </div>
        {postsWithUsers.slice(0, 6).map((post, idx) => (
          <div key={post.id}>
            <PostCard post={post} />
            {(idx + 1) % 3 === 0 && clipsWithUsers[(idx + 1) / 3 - 1] && (
              <div className="mt-4">
                <ClipCard clip={clipsWithUsers[(idx + 1) / 3 - 1]} />
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  // 'posts' filter
  if (feedFilter === 'posts') {
    return (
      <div className="space-y-4">
        {postsWithUsers.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    )
  }

  // 'clips' filter - full-screen vertical scroll
  if (feedFilter === 'clips') {
    return (
      <div className="space-y-4">
        {clipsWithUsers.map((clip) => (
          <ClipCard key={clip.id} clip={clip} />
        ))}
      </div>
    )
  }

  // 'video' filter
  if (feedFilter === 'video') {
    return (
      <div className="space-y-4">
        {clips.map((clip) => (
          <VideoCard key={clip.id} clip={clip} />
        ))}
      </div>
    )
  }

  // 'audio' filter
  if (feedFilter === 'audio') {
    return (
      <div className="space-y-3">
        {audioTracks.map((track) => (
          <AudioCard key={track.id} track={track} />
        ))}
      </div>
    )
  }

  // 'district' filter
  if (feedFilter === 'district') {
    return (
      <div className="space-y-4">
        <div className="px-1 pt-1">
          <h2 className="text-sm font-semibold text-primary">Районная лента</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Посты с геометками рядом с вами
          </p>
        </div>
        {districtPosts.length > 0 ? (
          districtPosts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="text-center text-muted-foreground py-12">
            Нет постов с геометками
          </div>
        )}
      </div>
    )
  }

  return null
}

// ============================================
// Main Home Feed (content only, no shell)
// ============================================

export function HomeFeed() {
  return (
    <div className="page-transition">
      <FeedFilterTabs />
      <StoriesRow />
      <div className="px-4 space-y-4 pb-4">
        <FeedContent />
      </div>
    </div>
  )
}
