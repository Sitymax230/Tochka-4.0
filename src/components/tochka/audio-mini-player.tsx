'use client'

import { Play, Pause, X } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export function AudioMiniPlayer() {
  const {
    audioPlayerOpen,
    setAudioPlayerOpen,
    currentAudioTrack,
    isAudioPlaying,
    setIsAudioPlaying,
    audioFullPlayerOpen,
    setAudioFullPlayerOpen,
  } = useAppStore()

  if (!audioPlayerOpen || !currentAudioTrack) return null

  // Hide mini player when full player is open
  if (audioFullPlayerOpen) return null

  return (
    <div className="audio-player-mini">
      {/* Progress bar at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary/20">
        <div
          className="audio-progress-bar"
          style={{ width: '35%' }}
        />
      </div>

      {/* Album Cover */}
      <Avatar className="size-10 rounded-lg shrink-0">
        <AvatarImage
          src={currentAudioTrack.cover}
          alt={currentAudioTrack.title}
          className="rounded-lg"
        />
        <AvatarFallback className="rounded-lg text-xs bg-primary/20">
          🎵
        </AvatarFallback>
      </Avatar>

      {/* Title & Author - clickable to open full player */}
      <button
        className="flex-1 min-w-0 text-left"
        onClick={() => setAudioFullPlayerOpen(true)}
        aria-label="Открыть плеер"
      >
        <p className="text-sm font-medium truncate">
          {currentAudioTrack.title}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {currentAudioTrack.author}
        </p>
      </button>

      {/* Play/Pause */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          setIsAudioPlaying(!isAudioPlaying)
        }}
        className="p-2 rounded-full hover:bg-accent transition-colors shrink-0"
        aria-label={isAudioPlaying ? 'Пауза' : 'Воспроизвести'}
      >
        {isAudioPlaying ? (
          <Pause className="size-5 text-primary" />
        ) : (
          <Play className="size-5 text-primary" />
        )}
      </button>

      {/* Close */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          setAudioPlayerOpen(false)
        }}
        className="p-1.5 rounded-full hover:bg-accent transition-colors shrink-0"
        aria-label="Закрыть плеер"
      >
        <X className="size-4 text-muted-foreground" />
      </button>
    </div>
  )
}
