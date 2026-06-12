'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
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

  // Mock progress for the progress bar
  const [progress, setProgress] = useState(isPlaying ? 35 : 0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5))
      }, 500)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying])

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
      setProgress(0)
    }
  }

  const categoryLabels: Record<string, string> = {
    podcast: 'Подкаст',
    story: 'История',
    narrative: 'Аудиокнига',
  }

  return (
    <motion.div
      className={cn(
        'tochka-card p-4 flex items-center gap-3 relative overflow-hidden',
        isPlaying && 'float-shadow'
      )}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Progress bar at the bottom of the card */}
      {isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/10">
          <motion.div
            className="h-full progress-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'linear' }}
          />
        </div>
      )}

      {/* Cover art with vinyl rotation */}
      <div className="relative shrink-0">
        <div className={cn(isPlaying ? 'vinyl-spin' : 'vinyl-spin-paused')}>
          <Avatar className="size-20 rounded-xl">
            <AvatarImage src={track.coverUrl} alt={track.title} className="rounded-xl" />
            <AvatarFallback className="rounded-xl">{track.title.slice(0, 2)}</AvatarFallback>
          </Avatar>
        </div>
        {/* Waveform overlay when playing */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-xl bg-black/30 flex items-center justify-center">
            <div className="flex gap-[3px] items-end h-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={`wave-bar-${i}`}
                  className="w-[3px] rounded-full bg-primary waveform-bar"
                  style={{
                    animationDelay: `${i * 0.15}s`,
                    height: '100%',
                  }}
                />
              ))}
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
    </motion.div>
  )
}
