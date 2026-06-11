'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MoreHorizontal, MapPin, MessageCircle, Share2, Coins } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import type { PostWithUser } from '@/lib/mock-data'
import { formatRelativeTime, formatNumber, cn } from '@/lib/utils-tochka'

interface PostCardProps {
  post: PostWithUser
}

const REACTION_EMOJIS = [
  { key: 'fire' as const, emoji: '🔥' },
  { key: 'laugh' as const, emoji: '😂' },
  { key: 'heart' as const, emoji: '❤️' },
  { key: 'hundred' as const, emoji: '💯' },
  { key: 'handshake' as const, emoji: '🤝' },
]

export function PostCard({ post }: PostCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [reactions, setReactions] = useState(post.reactions)
  const [activeReactions, setActiveReactions] = useState<Set<string>>(new Set())

  const handleReaction = (key: string) => {
    setReactions((prev) => ({
      ...prev,
      [key]: prev[key as keyof typeof prev] + (activeReactions.has(key) ? -1 : 1),
    }))
    setActiveReactions((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  const isLongText = post.text.length > 200
  const displayText = expanded || !isLongText ? post.text : post.text.slice(0, 200)

  return (
    <div className="tochka-card overflow-hidden">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-0">
        <Avatar className="size-9 shrink-0">
          <AvatarImage src={post.user.avatar} alt={post.user.name} />
          <AvatarFallback>{post.user.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-sm leading-tight truncate">
              {post.user.name}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>@{post.user.username}</span>
            <span>·</span>
            <span>{formatRelativeTime(post.timestamp)}</span>
            {post.geoTag && (
              <>
                <span>·</span>
                <MapPin className="size-3" />
                <span className="truncate">{post.geoTag}</span>
              </>
            )}
          </div>
        </div>
        <button className="p-1 rounded-full hover:bg-muted transition-colors shrink-0">
          <MoreHorizontal className="size-5 text-muted-foreground" />
        </button>
      </div>

      {/* Text content */}
      {post.text && (
        <div className="px-4 pt-2">
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {displayText}
            {isLongText && !expanded && (
              <button
                onClick={() => setExpanded(true)}
                className="text-primary font-medium ml-1 hover:underline"
              >
                ещё
              </button>
            )}
          </p>
        </div>
      )}

      {/* Images */}
      {post.images.length > 0 && (
        <div className="mt-2 px-4">
          {post.images.length === 1 ? (
            // Single image
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={post.images[0]}
                alt="Post image"
                className="w-full h-auto object-cover max-h-96"
                loading="lazy"
              />
            </div>
          ) : (
            // Carousel
            <ImageCarousel images={post.images} />
          )}
        </div>
      )}

      {/* Separator */}
      <Separator className="mt-3" />

      {/* Reaction row */}
      <div className="flex items-center gap-1 px-3 py-2 overflow-x-auto no-scrollbar">
        {REACTION_EMOJIS.map(({ key, emoji }) => (
          <motion.button
            key={key}
            onClick={() => handleReaction(key)}
            className={cn(
              'reaction-btn',
              activeReactions.has(key) && 'active'
            )}
            whileTap={{ scale: 1.2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <span className="text-base">{emoji}</span>
            <span className="text-xs">{formatNumber(reactions[key])}</span>
          </motion.button>
        ))}
      </div>

      {/* Action row */}
      <div className="flex items-center gap-4 px-4 pb-3 text-muted-foreground">
        <button className="flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
          <MessageCircle className="size-4" />
          <span>{formatNumber(post.commentsCount)}</span>
        </button>
        <button className="flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
          <Share2 className="size-4" />
          <span>{formatNumber(post.sharesCount)}</span>
        </button>
        <button className="flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
          <Coins className="size-4" />
          <span>Донат</span>
        </button>
      </div>
    </div>
  )
}

// Internal image carousel component
function ImageCarousel({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0)

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full shrink-0">
              <img
                src={img}
                alt={`Image ${i + 1}`}
                className="w-full h-auto object-cover max-h-96"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                'w-1.5 h-1.5 rounded-full transition-all',
                i === current ? 'bg-primary w-4' : 'bg-muted-foreground/30'
              )}
            />
          ))}
        </div>
      )}

      {/* Swipe hint arrows */}
      {images.length > 1 && (
        <>
          {current > 0 && (
            <button
              onClick={() => setCurrent((c) => c - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
              ‹
            </button>
          )}
          {current < images.length - 1 && (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            >
              ›
            </button>
          )}
        </>
      )}
    </div>
  )
}
