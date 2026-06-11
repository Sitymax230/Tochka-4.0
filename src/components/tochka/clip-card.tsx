'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, Share2, Coins, Music, Plus } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import type { ClipWithUser } from '@/lib/mock-data'
import { formatNumber, cn } from '@/lib/utils-tochka'

interface ClipCardProps {
  clip: ClipWithUser
  fullScreen?: boolean
}

export function ClipCard({ clip, fullScreen = false }: ClipCardProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(clip.reactions.heart)
  const [showHeart, setShowHeart] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [progress, setProgress] = useState(35) // mock progress
  const lastTapRef = useRef(0)

  const handleDoubleTap = () => {
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      // Double tap detected
      if (!liked) {
        setLiked(true)
        setLikeCount((c) => c + 1)
      }
      setShowHeart(true)
      setTimeout(() => setShowHeart(false), 800)
    }
    lastTapRef.current = now
  }

  const handleLike = () => {
    setLiked((prev) => !prev)
    setLikeCount((c) => c + (liked ? -1 : 1))
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl bg-black',
        fullScreen
          ? 'h-[calc(100vh-128px)]'
          : 'h-[calc(100vh-128px)]'
      )}
      onClick={handleDoubleTap}
    >
      {/* Progress bar at top */}
      <div className="absolute top-0 left-0 right-0 z-20 h-0.5 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Thumbnail / Video background */}
      <img
        src={clip.thumbnailUrl}
        alt={clip.description}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      {/* Gradient overlay at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

      {/* Double-tap heart animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Heart className="size-24 text-white fill-white drop-shadow-lg" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right side action buttons */}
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
              'absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center border-2 border-black transition-colors',
              subscribed ? 'bg-muted' : 'bg-primary'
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
          className="flex flex-col items-center gap-0.5"
        >
          <motion.div whileTap={{ scale: 1.3 }} transition={{ type: 'spring', stiffness: 400 }}>
            <Heart
              className={cn(
                'size-7 drop-shadow-md transition-colors',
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
          className="flex flex-col items-center gap-0.5"
        >
          <MessageCircle className="size-7 text-white drop-shadow-md" />
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            {formatNumber(clip.commentsCount)}
          </span>
        </button>

        {/* Share */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-0.5"
        >
          <Share2 className="size-7 text-white drop-shadow-md" />
          <span className="text-white text-[11px] font-medium drop-shadow-md">
            {formatNumber(clip.sharesCount)}
          </span>
        </button>

        {/* Donate */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-0.5"
        >
          <Coins className="size-7 text-white drop-shadow-md" />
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
          <div className="flex items-center gap-1.5 mt-1.5">
            <Music className="size-3 text-white/80 shrink-0" />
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
        {clip.isDuel && (
          <div className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-red-500/80 text-white text-[10px] font-bold uppercase tracking-wide">
            Дуэль
          </div>
        )}
        {clip.isRemix && (
          <div className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-blue-500/80 text-white text-[10px] font-bold uppercase tracking-wide">
            Ремикс
          </div>
        )}
      </div>
    </div>
  )
}
