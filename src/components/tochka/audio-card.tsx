'use client'

import { Play, Pause } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useAppStore } from '@/stores/app-store'
import type { AudioTrack } from '@/lib/mock-data'
import { formatDuration, cn } from '@/lib/utils-tochka'

interface AudioCardProps {
  track: AudioTrack
}

export function AudioCard({ track }: AudioCardProps) {
  const currentAudioTrack = useAppStore((s) => s.currentAudioTrack)
  const isAudioPlaying = useAppStore((s) => s.isAudioPlaying)
  const setCurrentAudioTrack = useAppStore((s) => s.setCurrentAudioTrack)
  const setIsAudioPlaying = useAppStore((s) => s.setIsAudioPlaying)
  const setAudioPlayerOpen = useAppStore((s) => s.setAudioPlayerOpen)

  const isCurrentTrack = currentAudioTrack?.title === track.title
  const isPlaying = isCurrentTrack && isAudioPlaying

  const handlePlay = () => {
    if (isCurrentTrack) {
      setIsAudioPlaying(!isAudioPlaying)
    } else {
      setCurrentAudioTrack({
        title: track.title,
        author: track.author,
        cover: track.coverUrl,
      })
      setIsAudioPlaying(true)
      setAudioPlayerOpen(true)
    }
  }

  const categoryLabels: Record<string, string> = {
    podcast: 'Подкаст',
    story: 'История',
    narrative: 'Аудиокнига',
  }

  return (
    <div className="tochka-card p-4 flex items-center gap-3">
      {/* Cover art */}
      <div className="relative shrink-0">
        <Avatar className="size-20 rounded-xl">
          <AvatarImage src={track.coverUrl} alt={track.title} className="rounded-xl" />
          <AvatarFallback className="rounded-xl">{track.title.slice(0, 2)}</AvatarFallback>
        </Avatar>
        {isPlaying && (
          <div className="absolute inset-0 rounded-xl bg-black/30 flex items-center justify-center">
            <div className="flex gap-0.5 items-end h-4">
              <PlayingBar delay={0} />
              <PlayingBar delay={0.15} />
              <PlayingBar delay={0.3} />
              <PlayingBar delay={0.1} />
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <span className="text-[10px] text-primary font-medium uppercase tracking-wide">
          {categoryLabels[track.category] || track.category}
        </span>
        <h3 className="text-sm font-semibold leading-tight truncate mt-0.5">
          {track.title}
        </h3>
        <p className="text-xs text-muted-foreground truncate">
          {track.author}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {formatDuration(track.duration)}
        </p>
      </div>

      {/* Play button */}
      <button
        onClick={handlePlay}
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all',
          isPlaying
            ? 'bg-primary text-primary-foreground'
            : 'bg-primary/10 text-primary hover:bg-primary/20'
        )}
      >
        {isPlaying ? (
          <Pause className="size-5" />
        ) : (
          <Play className="size-5 ml-0.5" />
        )}
      </button>
    </div>
  )
}

// Animated bar for "now playing" indicator
function PlayingBar({ delay }: { delay: number }) {
  return (
    <span
      className="w-1 bg-primary rounded-full animate-pulse"
      style={{
        height: `${8 + Math.random() * 8}px`,
        animationDelay: `${delay}s`,
        animationDuration: '0.6s',
      }}
    />
  )
}
