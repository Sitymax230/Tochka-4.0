'use client'

import { useState } from 'react'
import { Play, Clock, Eye, Bell, BellOff } from 'lucide-react'
import { motion } from 'framer-motion'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { getUserById, type Clip } from '@/lib/mock-data'
import { formatNumber, formatDuration, cn } from '@/lib/utils-tochka'

interface VideoCardProps {
  clip: Clip
}

export function VideoCard({ clip }: VideoCardProps) {
  const user = getUserById(clip.userId)
  const [isHovered, setIsHovered] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  if (!user) return null

  // Mock views and duration for video preview
  const views = clip.reactions.fire + clip.reactions.heart
  const duration = Math.floor(Math.random() * 600) + 60 // 1-11 min
  const timeAgo = '2 часа назад'

  return (
    <motion.div
      className="tochka-card overflow-hidden tochka-card-hover"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Thumbnail with hover preview */}
      <div
        className="relative aspect-video overflow-hidden rounded-t-xl group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={clip.thumbnailUrl}
          alt={clip.description}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Hover gradient overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{
            background: isHovered
              ? 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.5))'
              : 'linear-gradient(to bottom, transparent, transparent)',
          }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            initial={false}
            animate={{
              scale: isHovered ? 1 : 0.8,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
            className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center"
          >
            <Play className="size-7 text-white fill-white ml-1" />
          </motion.div>
        </motion.div>

        {/* Duration badge - pill shape with blur */}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1">
          <Clock className="size-3" />
          {formatDuration(duration)}
        </div>

        {/* View count badge */}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1">
          <Eye className="size-3" />
          {formatNumber(views)}
        </div>
      </div>

      {/* Info with subscribe button */}
      <div className="flex gap-3 p-3">
        <Avatar className="size-9 shrink-0 mt-0.5">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium leading-snug line-clamp-2">
            {clip.description}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {user.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatNumber(views)} просмотров · {timeAgo}
          </p>
        </div>
        {/* Subscribe button */}
        <button
          onClick={() => setSubscribed(!subscribed)}
          className={cn(
            'shrink-0 self-start px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
            subscribed
              ? 'bg-muted text-muted-foreground'
              : 'bg-primary text-primary-foreground hover:bg-primary/90'
          )}
        >
          {subscribed ? (
            <span className="flex items-center gap-1">
              <BellOff className="size-3" />
              Готово
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Bell className="size-3" />
              Подписка
            </span>
          )}
        </button>
      </div>
    </motion.div>
  )
}
