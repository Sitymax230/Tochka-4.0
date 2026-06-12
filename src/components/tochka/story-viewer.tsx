'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Pause, Play, Send } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useAppStore } from '@/stores/app-store'
import { getStoriesWithUsers, type StoryWithUser } from '@/lib/mock-data'

const STORY_DURATION = 7000 // 7 seconds per story
const REACTIONS = ['🔥', '😂', '❤️', '💯', '🤝']

// Story background gradients - unique per story for visual variety
const STORY_GRADIENTS = [
  'from-purple-600 via-pink-500 to-orange-400',
  'from-cyan-500 via-blue-600 to-indigo-700',
  'from-rose-500 via-red-500 to-amber-500',
  'from-emerald-500 via-teal-500 to-cyan-500',
  'from-violet-600 via-fuchsia-500 to-pink-500',
  'from-amber-400 via-orange-500 to-red-500',
  'from-sky-400 via-indigo-500 to-purple-600',
  'from-lime-400 via-emerald-500 to-teal-600',
  'from-pink-400 via-rose-500 to-red-600',
]

function formatTimestamp(ts: string): string {
  const date = new Date(ts)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHrs = Math.floor(diffMs / 3600000)
  if (diffHrs < 1) return 'Только что'
  if (diffHrs < 24) return `${diffHrs} ч назад`
  const diffDays = Math.floor(diffHrs / 24)
  if (diffDays === 1) return 'Вчера'
  return `${diffDays} дн. назад`
}

function ProgressBar({
  active,
  progress,
  isPaused,
}: {
  active: boolean
  progress: number
  isPaused: boolean
}) {
  return (
    <div className="flex-1 h-[3px] rounded-full bg-white/30 overflow-hidden">
      <motion.div
        className="h-full bg-white rounded-full"
        style={{ width: active ? `${progress}%` : undefined }}
        initial={false}
        animate={
          active
            ? { width: `${progress}%` }
            : progress >= 100
              ? { width: '100%' }
              : { width: '0%' }
        }
        transition={active && !isPaused ? { duration: 0.1, ease: 'linear' } : { duration: 0 }}
      />
    </div>
  )
}

function StorySlide({
  story,
  gradient,
}: {
  story: StoryWithUser
  gradient: string
}) {
  return (
    <motion.div
      className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Decorative elements for visual richness */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-white/5 blur-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Story content placeholder text */}
      <div className="relative z-10 text-center text-white px-8">
        <motion.div
          className="text-6xl mb-4"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          📸
        </motion.div>
        <motion.p
          className="text-lg font-medium text-white/90"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Сторис от {story.user.name.split(' ')[0]}
        </motion.p>
        <motion.p
          className="text-sm text-white/60 mt-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          {story.user.bio}
        </motion.p>
      </div>
    </motion.div>
  )
}

export function StoryViewer() {
  const { storyViewerOpen, setStoryViewerOpen, storyViewerIndex } = useAppStore()
  const stories = getStoriesWithUsers()

  const [currentIndex, setCurrentIndex] = useState(storyViewerIndex)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [activeReaction, setActiveReaction] = useState<string | null>(null)
  const [reactionScale, setReactionScale] = useState<Record<string, number>>({})

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTimeRef = useRef<number>(0)
  const elapsedRef = useRef<number>(0)
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const totalStories = stories.length

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev < totalStories - 1) {
        return prev + 1
      }
      return prev
    })
    // Check if we're at the last story and close — outside the updater to avoid setState-during-render
    setCurrentIndex((current) => {
      if (current >= totalStories - 1) {
        // Schedule the close for after the current render
        setTimeout(() => setStoryViewerOpen(false), 0)
      }
      return current
    })
    setProgress(0)
    elapsedRef.current = 0
    setIsPaused(false)
    setActiveReaction(null)
    setReplyText('')
  }, [totalStories, setStoryViewerOpen])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
    setProgress(0)
    elapsedRef.current = 0
    setIsPaused(false)
    setActiveReaction(null)
    setReplyText('')
  }, [])

  // Auto-advance timer
  useEffect(() => {
    if (!storyViewerOpen || isPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      return
    }

    startTimeRef.current = Date.now() - elapsedRef.current

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const pct = Math.min((elapsed / STORY_DURATION) * 100, 100)
      setProgress(pct)
      elapsedRef.current = elapsed

      if (pct >= 100) {
        goToNext()
      }
    }, 50)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [storyViewerOpen, isPaused, currentIndex, goToNext]) // goToNext is stable; currentIndex triggers reset

  // Handle tap zones (left = prev, right = next)
  const handleTapLeft = useCallback(() => {
    goToPrev()
  }, [goToPrev])

  const handleTapRight = useCallback(() => {
    goToNext()
  }, [goToNext])

  // Long-press to pause
  const handlePointerDown = useCallback(() => {
    longPressTimerRef.current = setTimeout(() => {
      setIsPaused(true)
    }, 200)
  }, [])

  const handlePointerUp = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
    if (isPaused) {
      // Resume
      setIsPaused(false)
    }
  }, [isPaused])

  const handleClose = useCallback(() => {
    setStoryViewerOpen(false)
  }, [setStoryViewerOpen])

  const handleReaction = useCallback((emoji: string) => {
    setActiveReaction(emoji)
    setReactionScale((prev) => ({ ...prev, [emoji]: 1.4 }))
    setTimeout(() => {
      setReactionScale((prev) => ({ ...prev, [emoji]: 1 }))
    }, 200)
  }, [])

  const handleReply = useCallback(() => {
    if (replyText.trim()) {
      setReplyText('')
      // Mock: would send reply
    }
  }, [replyText])

  const currentStory = stories[currentIndex]
  if (!currentStory) return null

  return (
    <AnimatePresence>
      {storyViewerOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Story background */}
          <AnimatePresence mode="wait">
            <StorySlide
              key={currentStory.id}
              story={currentStory}
              gradient={STORY_GRADIENTS[currentIndex % STORY_GRADIENTS.length]}
            />
          </AnimatePresence>

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

          {/* Tap zones - left (prev) and right (next) */}
          <div className="absolute inset-0 flex z-20">
            <div
              className="w-1/3 h-full cursor-pointer"
              onClick={handleTapLeft}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
            <div className="w-1/3 h-full" />
            <div
              className="w-1/3 h-full cursor-pointer"
              onClick={handleTapRight}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
          </div>

          {/* Top section: progress bars + user info */}
          <div className="absolute top-0 left-0 right-0 z-30 px-3 pt-3">
            {/* Progress bars */}
            <div className="flex gap-1 mb-3">
              {stories.map((story, i) => (
                <ProgressBar
                  key={story.id}
                  active={i === currentIndex}
                  progress={
                    i < currentIndex
                      ? 100
                      : i === currentIndex
                        ? progress
                        : 0
                  }
                  isPaused={isPaused}
                />
              ))}
            </div>

            {/* User info row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar className="size-9 border-2 border-white/60">
                  <AvatarImage src={currentStory.user.avatar} alt={currentStory.user.name} />
                  <AvatarFallback className="text-xs">
                    {currentStory.user.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-white text-sm font-semibold leading-tight">
                    {currentStory.user.name}
                  </p>
                  <p className="text-white/60 text-[11px] leading-tight">
                    {formatTimestamp(currentStory.timestamp)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Pause/Play indicator */}
                <button
                  onClick={() => setIsPaused((p) => !p)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {isPaused ? (
                    <Play className="size-4 text-white fill-white" />
                  ) : (
                    <Pause className="size-4 text-white fill-white" />
                  )}
                </button>

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="size-5 text-white" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Paused indicator */}
          <AnimatePresence>
            {isPaused && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
                  <Pause className="size-10 text-white fill-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom section: reactions + reply input */}
          <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pb-6 pt-4">
            {/* Reaction bar */}
            <div className="flex justify-center gap-3 mb-3">
              {REACTIONS.map((emoji) => (
                <motion.button
                  key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className={`
                    w-11 h-11 rounded-full flex items-center justify-center text-xl
                    transition-colors duration-150
                    ${activeReaction === emoji
                      ? 'bg-white/30 ring-2 ring-white/50'
                      : 'bg-white/10 hover:bg-white/20'
                    }
                  `}
                  style={{
                    scale: reactionScale[emoji] || 1,
                  }}
                  whileTap={{ scale: 0.85 }}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>

            {/* Reply input */}
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleReply()}
                  placeholder="Ответить..."
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder:text-white/40 rounded-full px-4 py-2.5 text-sm border border-white/10 focus:outline-none focus:border-white/30 focus:bg-white/15 transition-colors"
                />
              </div>
              <motion.button
                onClick={handleReply}
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors"
                style={{
                  backgroundColor: replyText.trim() ? '#6C5CE7' : 'rgba(255,255,255,0.1)',
                }}
                whileTap={{ scale: 0.9 }}
              >
                <Send className="size-4 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Active reaction floating display */}
          <AnimatePresence>
            {activeReaction && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1.5, y: 0 }}
                exit={{ opacity: 0, scale: 2, y: -60 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <span className="text-7xl drop-shadow-lg">{activeReaction}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
