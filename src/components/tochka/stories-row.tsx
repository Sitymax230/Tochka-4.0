'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Sparkles } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useAppStore } from '@/stores/app-store'
import { getStoriesWithUsers } from '@/lib/mock-data'
import { useStories } from '@/hooks/use-api'
import { cn } from '@/lib/utils-tochka'

export function StoriesRow() {
  const currentUser = useAppStore((s) => s.currentUser)
  const { setStoryViewerOpen, setStoryViewerIndex, closeAllOverlays, setCreateModalOpen } = useAppStore()

  // Fetch stories from API, fallback to mock
  const storiesQuery = useStories()
  const mockStoriesWithUsers = getStoriesWithUsers()

  // Map API stories to the format expected by the component
  const storiesWithUsers = storiesQuery.data?.stories?.length
    ? storiesQuery.data.stories.map((s) => ({
        ...s,
        user: s.user ? {
          id: s.user.id,
          name: s.user.name,
          username: s.user.username,
          avatar: s.user.avatar || '',
          kodexLevel: s.user.kodexLevel || 1,
          kodexLevelName: s.user.kodexLevelName || 'Новичок',
        } : {
          id: s.userId,
          name: 'Пользователь',
          username: 'user',
          avatar: '',
          kodexLevel: 1,
          kodexLevelName: 'Новичок',
        },
      }))
    : mockStoriesWithUsers
  const [myStoryPosted] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollOffset, setScrollOffset] = useState(0)

  // currentUser could be null, provide fallback
  const safeCurrentUser = currentUser || { id: 'user-1', name: 'Пользователь', username: 'user', avatar: '' }

  // Subtle parallax on scroll
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const handleScroll = () => {
      setScrollOffset(el.scrollLeft * 0.05)
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  // Separate current user's story from others
  const myStory = storiesWithUsers.find((s) => s.userId === safeCurrentUser.id)
  const otherStories = storiesWithUsers.filter((s) => s.userId !== safeCurrentUser.id)

  // Mock online users
  const onlineUserIds = ['user-2', 'user-4', 'user-7']

  const handleStoryClick = (storyIndex: number) => {
    closeAllOverlays()
    setStoryViewerIndex(storyIndex)
    setStoryViewerOpen(true)
  }

  return (
    <div className="px-4 pt-2 pb-2">
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto no-scrollbar py-1 scroll-snap-x">
        {/* My Story item — distinctive gradient background */}
        <motion.button
          onClick={() => {
            if (!myStoryPosted) {
              setCreateModalOpen(true)
              return
            }
            const myIndex = storiesWithUsers.findIndex((s) => s.userId === safeCurrentUser.id)
            if (myIndex >= 0) {
              handleStoryClick(myIndex)
            }
          }}
          className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <div className="relative">
            {/* Gradient ring for "add story" with distinctive style */}
            <div className="story-add-ring story-my-card-gradient rounded-full">
              <div className="story-ring-inner bg-background">
                <Avatar className="size-14">
                  <AvatarImage src={safeCurrentUser.avatar} alt={safeCurrentUser.name} />
                  <AvatarFallback>{safeCurrentUser.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
              </div>
            </div>
            {/* Plus icon overlay with gradient background */}
            {!myStoryPosted && (
              <motion.div
                className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-pink-500 flex items-center justify-center border-2 border-background shadow-sm"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Plus className="size-3.5 text-white" strokeWidth={3} />
              </motion.div>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground truncate max-w-[72px] text-center leading-tight">
            Сторис
          </span>
        </motion.button>

        {/* Other stories — enhanced with parallax offset and pulsing ring for unseen */}
        {otherStories.map((story, idx) => {
          const globalIndex = storiesWithUsers.findIndex((s) => s.id === story.id)
          const isOnline = onlineUserIds.includes(story.userId)
          const parallaxOffset = scrollOffset * (idx * 0.1)
          return (
            <motion.button
              key={story.id}
              onClick={() => handleStoryClick(globalIndex)}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20, delay: idx * 0.02 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ transform: `translateY(${parallaxOffset}px)` }}
            >
              <div className="relative">
                <div className={cn(story.viewed ? 'story-ring-seen' : 'story-ring-unseen story-ring-unseen-pulse')}>
                  <div className="story-ring-inner">
                    <Avatar
                      className={cn(
                        'size-14 transition-all duration-300',
                        story.viewed && 'opacity-60 grayscale-[20%]'
                      )}
                    >
                      <AvatarImage src={story.user.avatar} alt={story.user.name} />
                      <AvatarFallback>{story.user.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                {/* Online indicator for active users */}
                {isOnline && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-background z-10">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-green-500"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                )}
                {/* New story badge for unseen stories */}
                {!story.viewed && (
                  <motion.div
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center border border-background"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  >
                    <Sparkles className="size-2.5 text-primary-foreground" />
                  </motion.div>
                )}
              </div>
              <span
                className={cn(
                  'text-[11px] truncate max-w-[72px] text-center leading-tight transition-colors duration-200',
                  story.viewed ? 'text-muted-foreground/40' : 'text-foreground font-semibold'
                )}
              >
                {story.user.name.split(' ')[0]}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
