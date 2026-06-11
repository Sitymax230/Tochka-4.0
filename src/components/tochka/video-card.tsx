'use client'

import { Play, Clock } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { getUserById, type Clip } from '@/lib/mock-data'
import { formatNumber, formatDuration } from '@/lib/utils-tochka'

interface VideoCardProps {
  clip: Clip
}

export function VideoCard({ clip }: VideoCardProps) {
  const user = getUserById(clip.userId)
  if (!user) return null

  // Mock views and duration for video preview
  const views = clip.reactions.fire + clip.reactions.heart
  const duration = Math.floor(Math.random() * 600) + 60 // 1-11 min
  const timeAgo = '2 часа назад'

  return (
    <div className="tochka-card overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden rounded-t-xl">
        <img
          src={clip.thumbnailUrl}
          alt={clip.description}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-black/60 flex items-center justify-center">
            <Play className="size-6 text-white fill-white ml-0.5" />
          </div>
        </div>
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-xs font-medium flex items-center gap-1">
          <Clock className="size-3" />
          {formatDuration(duration)}
        </div>
      </div>

      {/* Info */}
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
      </div>
    </div>
  )
}
