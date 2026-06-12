'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, Share2, Coins, Music, Plus, Disc3, Play } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import type { ClipWithUser } from '@/lib/mock-data'
import { formatNumber, cn } from '@/lib/utils-tochka'

interface ClipCardProps {
  clip: ClipWithUser
  fullScreen?: boolean
}

export function ClipCard({ clip, fullScreen = false }: ClipCardProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(clip.reactions?.heart ?? 0)
  const [showHeart, setShowHeart] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [progress, setProgress] = useState(35) // mock progress
  const [isPlaying, setIsPlaying] = useState(false)
  const lastTapRef = useRef(0)

  // Simulate progress advancing
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 0
        return prev + 0.5
      })
    }, 100)
    return () => clearInterval(timer)
  }, [])

  const handleDoubleTap = () => {
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      // Double tap detected
      if (!liked) {
        setLiked(true)
        setLikeCount((c) => c + 1)
      }
      setShowHeart(true)
      setTimeout(() => setShowHeart(false), 1000)
    }
    lastTapRef.current = now
  }

  const handleLike = () => {
    setLiked((prev) => !prev)
    setLikeCount((c) => c + (liked ? -1 : 1))
  }

  // Determine if this clip should show LIVE indicator (mock: clips with high comments)
  const isLive = clip.commentsCount > 500

  return (
    <motion.div
      className={cn(
        'clip-gradient-border clip-card-wrapper relative overflow-hidden rounded-xl bg-black',
        fullScreen
          ? 'h-[calc(100vh-128px)]'
          : 'h-[calc(100vh-128px)]'
      )}
      onClick={handleDoubleTap}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Enhanced Progress bar at top with shimmer */}
      <div className="absolute top-0 left-0 right-0 z-20 h-1 bg-white/20">
        <div
          className="h-full clip-progress-bar"
          style={{ width: '100%' }}
        >
          <div
            className="fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* LIVE indicator */}
      {isLive && (
        <div className="absolute top-3 left-3 z-20">
          <div className="live-indicator">
            LIVE
          </div>
        </div>
      )}

      {/* Thumbnail / Video background with parallax effect */}
      <img
        src={clip.thumbnailUrl}
        alt={clip.description}
        className="clip-parallax-bg absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      {/* Subtle gradient overlay that intensifies on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none clip-gradient-overlay" />

      {/* Gradient overlay at bottom - always visible */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

      {/* Pulsing play button with ring - center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 play-btn-ring pointer-events-none">
        <motion.div
          className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20"
          animate={{ scale: isPlaying ? 0.9 : [1, 1.05, 1] }}
          transition={isPlaying ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Play className="size-6 text-white fill-white ml-0.5" />
        </motion.div>
      </div>

      {/* Double-tap heart animation - large center heart */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.4, 1.2], opacity: [0, 1, 1] }}
            exit={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3, repeat: 1 }}
            >
              <Heart className="size-28 text-white fill-white drop-shadow-2xl" strokeWidth={1.5} />
            </motion.div>
            {/* Burst particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`burst-${clip.id}-${i}`}
                className="absolute w-2 h-2 rounded-full bg-white/80"
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{
                  scale: [0, 1],
                  x: Math.cos((i * 60) * Math.PI / 180) * 80,
                  y: Math.sin((i * 60) * Math.PI / 180) * 80,
                  opacity: [1, 0],
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right side action buttons - with background circles */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-10">
        {/* Avatar + subscribe */}
        <div className="relative">
          <Avatar className="size-11 border-2 border-white">
            <AvatarImage src={clip.user.avatar} alt={clip.user.name} />
            <AvatarFallback>{clip.user.name.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSubscribed(!subscribed)
            }}
            className={cn(
              'absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center border-2 border-black transition-all duration-200',
              subscribed ? 'bg-muted scale-90' : 'bg-primary scale-100'
            )}
          >
            {subscribed ? (
              <span className="text-[8px] text-muted-foreground">✓</span>
            ) : (
              <Plus className="size-3 text-primary-foreground" strokeWidth={3} />
            )}
          </button>
        </div>

        {/* Like */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleLike()
          }}
          className="flex flex-col items-center gap-0.5 press-scale"
        >
          <motion.div
            whileTap={{ scale: 1.3 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className={cn(
              'w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-colors duration-200',
              liked ? 'bg-red-500/25' : 'bg-white/15'
            )}
          >
            <Heart
              className={cn(
                'size-6 transition-colors',
                liked ? 'text-red-500 fill-red-500' : 'text-white'
              )}
            />
          </motion.div>
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            {formatNumber(likeCount)}
          </span>
        </button>

        {/* Comments */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-0.5 press-scale"
        >
          <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
            <MessageCircle className="size-6 text-white" />
          </div>
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            {formatNumber(clip.commentsCount)}
          </span>
        </button>

        {/* Share */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-0.5 press-scale"
        >
          <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
            <Share2 className="size-6 text-white" />
          </div>
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            {formatNumber(clip.sharesCount)}
          </span>
        </button>

        {/* Donate */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-0.5 press-scale"
        >
          <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
            <Coins className="size-6 text-white" />
          </div>
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            Донат
          </span>
        </button>
      </div>

      {/* Bottom info */}
      <div className="absolute left-3 right-16 bottom-4 z-10">
        <p className="text-white font-bold text-sm drop-shadow-md">
          {clip.user.name}
        </p>
        <p className="text-white/90 text-xs leading-snug line-clamp-2 mt-0.5 drop-shadow-md">
          {clip.description}
        </p>
        {clip.musicTrack && (
          <div className="flex items-center gap-2 mt-2">
            {/* Spinning disc icon */}
            <div className="shrink-0 w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center spin-slow">
              <Disc3 className="size-4 text-white/80" />
            </div>
            <div className="overflow-hidden max-w-[180px]">
              <motion.p
                className="text-white/80 text-[11px] whitespace-nowrap"
                animate={{ x: [0, -100] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                {clip.musicTrack}
              </motion.p>
            </div>
          </div>
        )}
        {/* Badges */}
        <div className="flex gap-2 mt-2">
          {clip.isDuel && (
            <div className="duel-badge bg-red-500/70 text-white">
              Дуэль
            </div>
          )}
          {clip.isRemix && (
            <div className="remix-badge bg-blue-500/70 text-white">
              Ремикс
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
