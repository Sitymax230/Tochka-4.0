'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MoreHorizontal, MapPin, MessageCircle, Share2, Coins, Bookmark, Link2, Flag, EyeOff, Pin, ChevronDown } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/stores/app-store'
import { useToggleLike } from '@/hooks/use-api'
import type { PostWithUser } from '@/lib/mock-data'
import { formatRelativeTime, formatNumber, cn, getKodexLevelColor } from '@/lib/utils-tochka'

interface PostCardProps {
  post: PostWithUser
  index?: number
  isPinned?: boolean
}

const REACTION_EMOJIS = [
  { key: 'fire' as const, emoji: '🔥', activeBg: 'bg-orange-100 dark:bg-orange-500/20', activeColor: 'text-orange-600 dark:text-orange-400', particleColor: '#f97316' },
  { key: 'laugh' as const, emoji: '😂', activeBg: 'bg-yellow-100 dark:bg-yellow-500/20', activeColor: 'text-yellow-600 dark:text-yellow-400', particleColor: '#eab308' },
  { key: 'heart' as const, emoji: '❤️', activeBg: 'bg-red-100 dark:bg-red-500/20', activeColor: 'text-red-600 dark:text-red-400', particleColor: '#ef4444' },
  { key: 'hundred' as const, emoji: '💯', activeBg: 'bg-purple-100 dark:bg-purple-500/20', activeColor: 'text-purple-600 dark:text-purple-400', particleColor: '#a855f7' },
  { key: 'handshake' as const, emoji: '🤝', activeBg: 'bg-emerald-100 dark:bg-emerald-500/20', activeColor: 'text-emerald-600 dark:text-emerald-400', particleColor: '#10b981' },
]

export function PostCard({ post, index = 0, isPinned = false }: PostCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [reactions, setReactions] = useState(post.reactions)
  const [activeReactions, setActiveReactions] = useState<Set<string>>(new Set())
  const [moreMenuOpen, setMoreMenuOpen] = useState(false)
  const [bouncingKey, setBouncingKey] = useState<string | null>(null)
  const [floatingReactions, setFloatingReactions] = useState<Array<{ id: string; emoji: string; x: number }>>([])
  const [burstParticles, setBurstParticles] = useState<Array<{ id: string; x: number; y: number; color: string }>>([])
  const [prevCounts, setPrevCounts] = useState<Record<string, number>>({ ...post.reactions })
  const [changingKey, setChangingKey] = useState<string | null>(null)
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false)
  const lastTapRef = useRef(0)
  const { setPostDetailOpen, setPostDetailPostId, setUserProfileOpen, setViewingUserId, closeAllOverlays, currentUserId } = useAppStore()
  const toggleLikeMutation = useToggleLike()

  const openPostDetail = () => {
    closeAllOverlays()
    setPostDetailPostId(post.id)
    setPostDetailOpen(true)
  }

  const openUserProfile = () => {
    closeAllOverlays()
    setViewingUserId(post.user.id)
    setUserProfileOpen(true)
  }

  const handleReaction = (key: string) => {
    const isActivating = !activeReactions.has(key)
    // Optimistic update
    setReactions((prev) => {
      const newVal = {
        ...prev,
        [key]: prev[key as keyof typeof prev] + (isActivating ? 1 : -1),
      }
      return newVal
    })
    setActiveReactions((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
    // Trigger bounce animation
    setBouncingKey(key)
    setTimeout(() => setBouncingKey(null), 400)
    // Trigger counter change animation
    setChangingKey(key)
    setTimeout(() => setChangingKey(null), 300)
    setPrevCounts((prev) => ({ ...prev, [key]: reactions[key as keyof typeof reactions] }))
    // Spawn floating reaction emoji
    if (isActivating) {
      const emoji = REACTION_EMOJIS.find(r => r.key === key)?.emoji || '❤️'
      const id = `${key}-${Date.now()}`
      const x = Math.random() * 60 + 20 // random x position 20-80%
      setFloatingReactions(prev => [...prev, { id, emoji, x }])
      setTimeout(() => {
        setFloatingReactions(prev => prev.filter(f => f.id !== id))
      }, 1000)
      // Spawn burst particles
      const particleColor = REACTION_EMOJIS.find(r => r.key === key)?.particleColor || '#6C5CE7'
      const particles = Array.from({ length: 6 }, (_, i) => ({
        id: `burst-${key}-${Date.now()}-${i}`,
        x: Math.cos((i * 60) * Math.PI / 180) * 30 + 50,
        y: Math.sin((i * 60) * Math.PI / 180) * 30 + 50,
        color: particleColor,
      }))
      setBurstParticles(prev => [...prev, ...particles])
      setTimeout(() => {
        setBurstParticles(prev => prev.filter(p => !particles.find(sp => sp.id === p.id)))
      }, 600)
    }
    // Send like to API (fire and forget, optimistic update already applied)
    if (isActivating && currentUserId) {
      toggleLikeMutation.mutate({
        userId: currentUserId,
        targetType: 'post',
        targetId: post.id,
      })
    }
  }

  const isLongText = post.text.length > 200
  const displayText = expanded || !isLongText ? post.text : post.text.slice(0, 200)

  // Double-tap to like handler
  const handleDoubleTap = () => {
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      // Double tap detected
      if (!activeReactions.has('heart')) {
        handleReaction('heart')
      }
      setShowDoubleTapHeart(true)
      setTimeout(() => setShowDoubleTapHeart(false), 800)
    }
    lastTapRef.current = now
  }

  return (
    <motion.div
      className={cn(
        'premium-card card-shine overflow-hidden post-card-shadow relative',
        post.geoTag && 'geo-left-border',
        isPinned && 'card-gradient-top'
      )}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.34, 1.56, 0.64, 1],
      }}
    >
      {/* Double-tap heart animation */}
      <AnimatePresence>
        {showDoubleTapHeart && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: [0, 1.3, 1], rotate: [-15, 5, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-6xl"
            >
              ❤️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Floating reaction animations */}
      <AnimatePresence>
        {floatingReactions.map((fr) => (
          <motion.span
            key={fr.id}
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 0, y: -80, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute text-2xl pointer-events-none z-20"
            style={{ left: `${fr.x}%`, bottom: '40%' }}
          >
            {fr.emoji}
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Burst particles on reaction */}
      <AnimatePresence>
        {burstParticles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 1.5,
              x: (p.x - 50) * 2,
              y: (p.y - 50) * 2,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute w-2 h-2 rounded-full pointer-events-none z-20"
            style={{ left: '50%', bottom: '40%', backgroundColor: p.color }}
          />
        ))}
      </AnimatePresence>

      {/* Pinned badge with shimmer */}
      {isPinned && (
        <div className="px-4 pt-2">
          <div className="pinned-indicator shadow-sm pinned-shimmer">
            <Pin className="size-3" />
            Закреплено
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-0">
        <Avatar className="size-9 shrink-0 cursor-pointer hover:opacity-80 transition-opacity" onClick={openUserProfile}>
          <AvatarImage src={post.user.avatar} alt={post.user.name} />
          <AvatarFallback>{post.user.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-sm leading-tight truncate cursor-pointer hover:underline" onClick={openUserProfile}>
              {post.user.name}
            </span>
            {/* Kodex level dot */}
            <span
              className="size-2.5 rounded-full shrink-0 ring-1 ring-white/50 dark:ring-white/30"
              style={{ backgroundColor: getKodexLevelColor(post.user.kodexLevel) }}
              title={post.user.kodexLevelName}
            />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
            <span>@{post.user.username}</span>
            <span>·</span>
            <span>{formatRelativeTime(post.timestamp)}</span>
          </div>
          {/* Geo tag pill */}
          {post.geoTag && (
            <div className="geo-tag-pill mt-1 w-fit">
              <MapPin className="size-3" />
              <span className="truncate max-w-[120px]">{post.geoTag}</span>
            </div>
          )}
        </div>
        {/* More button with dropdown */}
        <div className="relative shrink-0">
          <button
            className="p-1.5 rounded-full hover:bg-muted transition-colors press-scale"
            onClick={() => setMoreMenuOpen(!moreMenuOpen)}
          >
            <MoreHorizontal className="size-5 text-muted-foreground" />
          </button>
          <AnimatePresence>
            {moreMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMoreMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  transition={{ duration: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
                  className="more-menu-smooth absolute right-0 top-full mt-1 z-50 w-52 bg-popover border border-border rounded-xl shadow-lg overflow-hidden"
                >
                  <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-accent transition-colors">
                    <Bookmark className="size-4 text-muted-foreground" />
                    <span>Сохранить</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-accent transition-colors">
                    <Link2 className="size-4 text-muted-foreground" />
                    <span>Скопировать ссылку</span>
                  </button>
                  <Separator />
                  <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-accent transition-colors">
                    <Flag className="size-4 text-muted-foreground" />
                    <span>Пожаловаться</span>
                  </button>
                  <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-accent transition-colors text-destructive">
                    <EyeOff className="size-4" />
                    <span>Не интересно</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Text content */}
      {post.text && (
        <div className="px-4 pt-3" onClick={handleDoubleTap}>
          <p
            className="text-sm leading-[1.65] tracking-wide whitespace-pre-wrap break-words text-balance cursor-pointer"
            onClick={openPostDetail}
          >
            {displayText}
            {isLongText && !expanded && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setExpanded(true)
                }}
                className="text-primary font-medium ml-1 hover:underline inline-flex items-center gap-0.5"
              >
                ещё
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <ChevronDown className="size-3" />
                </motion.span>
              </button>
            )}
          </p>
        </div>
      )}

      {/* Images */}
      {post.images.length > 0 && (
        <div className="mt-2 px-4" onClick={handleDoubleTap}>
          {post.images.length === 1 ? (
            // Single image with shimmer loading placeholder and gradient overlay
            <div className="relative overflow-hidden rounded-xl">
              <div className="image-placeholder image-shimmer-loading aspect-[3/2]">
                <img
                  src={post.images[0]}
                  alt="Post image"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
              {/* Gradient overlay at bottom of image */}
              <div className="image-gradient-overlay" />
            </div>
          ) : (
            // Carousel
            <ImageCarousel images={post.images} />
          )}
        </div>
      )}

      {/* Separator */}
      <Separator className="mt-3" />

      {/* Reaction row - pill-shaped buttons with bounce animation */}
      <div className="flex items-center gap-1 px-3 py-2 overflow-x-auto no-scrollbar">
        {REACTION_EMOJIS.map(({ key, emoji, activeBg, activeColor }) => {
          const isActive = activeReactions.has(key)
          const isBouncing = bouncingKey === key
          const isChanging = changingKey === key
          return (
            <motion.button
              key={`reaction-${post.id}-${key}`}
              onClick={() => handleReaction(key)}
              className={cn(
                'flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-all duration-200 press-scale ripple-effect-enhanced',
                isActive
                  ? cn(activeBg, activeColor, 'font-medium reaction-glow')
                  : 'text-muted-foreground hover:bg-muted'
              )}
              whileTap={{ scale: 1.2 }}
              animate={isBouncing ? { scale: [1, 1.2, 0.9, 1.1, 1] } : {}}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              <span className={cn('text-base', isBouncing && 'reaction-bounce')}>{emoji}</span>
              <motion.span
                key={`count-${post.id}-${key}-${reactions[key]}`}
                className={cn('text-xs counter-animated', isChanging && 'changing')}
                initial={isChanging ? { y: -6, opacity: 0 } : false}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {formatNumber(reactions[key])}
              </motion.span>
            </motion.button>
          )
        })}
      </div>

      {/* Separator between reactions and action row */}
      <div className="mx-3 border-t border-border/50" />

      {/* Action row */}
      <div className="flex items-center gap-1 px-3 pb-3 pt-1 text-muted-foreground">
        <button
          className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors press-scale"
          onClick={openPostDetail}
        >
          <MessageCircle className="size-4" />
          <span>{formatNumber(post.commentsCount)}</span>
        </button>
        <button className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors press-scale">
          <Share2 className="size-4" />
          <span>{formatNumber(post.sharesCount)}</span>
        </button>
        <button className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors press-scale bg-amber-50 dark:bg-amber-500/10 px-2.5 py-1 rounded-full">
          <Coins className="size-3.5 text-amber-500" />
          <span className="text-amber-600 dark:text-amber-400 font-medium">Донат</span>
        </button>
      </div>
    </motion.div>
  )
}

// Internal image carousel component with Instagram-style bar indicators
function ImageCarousel({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0)

  return (
    <div className="relative">
      {/* Bar indicators at top */}
      {images.length > 1 && (
        <div className="flex gap-1 mb-2 px-0.5">
          {images.map((_, i) => (
            <div
              key={`bar-${i}`}
              className="carousel-bar flex-1"
            >
              <div
                className={cn(
                  'fill transition-all duration-500 ease-out',
                  i < current ? 'w-full' : i === current ? 'w-full' : 'w-0',
                  i === current && 'carousel-bar-active'
                )}
              />
            </div>
          ))}
        </div>
      )}

      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex"
          animate={{ x: `-${current * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {images.map((img, i) => (
            <div key={`slide-${i}`} className="w-full shrink-0">
              <div className="image-placeholder image-shimmer-loading aspect-[3/2] relative">
                <img
                  src={img}
                  alt={`Image ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                {/* Gradient overlay at bottom of carousel images */}
                <div className="image-gradient-overlay" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Swipe hint arrows */}
      {images.length > 1 && (
        <>
          {current > 0 && (
            <button
              onClick={() => setCurrent((c) => c - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
            >
              ‹
            </button>
          )}
          {current < images.length - 1 && (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
            >
              ›
            </button>
          )}
        </>
      )}
    </div>
  )
}
