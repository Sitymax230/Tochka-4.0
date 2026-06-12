'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  SkipForward,
  X,
  ListVideo,
  Clock,
  CheckCircle2,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import {
  videoItems,
  videoChannels,
  videoPlaylists,
  type VideoItem,
  type VideoPlaylist,
} from '@/lib/mock-data'
import { formatNumber, formatDuration, cn } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

// --------------------------------------------
// Playlist Player Controls (simplified)
// --------------------------------------------
function PlaylistPlayerControls({ video }: { video: VideoItem }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 0.5, 100))
      }, 500)
      return () => clearInterval(interval)
    }
  }, [isPlaying])

  const currentTime = (progress / 100) * video.duration

  return (
    <div className="relative aspect-video bg-black rounded-xl overflow-hidden group cursor-pointer">
      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          {isPlaying ? (
            <Pause className="size-7 text-white" />
          ) : (
            <Play className="size-7 text-white fill-white ml-1" />
          )}
        </button>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div className="h-full bg-[#6C5CE7] transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* Time */}
      <div className="absolute bottom-2 left-2 text-[10px] text-white/60 bg-black/60 px-1.5 py-0.5 rounded">
        {formatDuration(Math.floor(currentTime))} / {formatDuration(video.duration)}
      </div>
    </div>
  )
}

// --------------------------------------------
// Auto-play countdown overlay
// --------------------------------------------
function AutoPlayCountdown({
  seconds,
  onCancel,
  onPlay,
}: {
  seconds: number
  onCancel: () => void
  onPlay: () => void
}) {
  const [count, setCount] = useState(seconds)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          onPlay()
          return 0
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [onPlay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="flex items-center gap-3 p-3 bg-[#6C5CE7]/20 rounded-xl border border-[#6C5CE7]/30"
    >
      <div className="relative w-10 h-10 shrink-0">
        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#6C5CE7"
            strokeWidth="2"
            strokeDasharray={`${(count / seconds) * 100} 100`}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[12px] font-bold text-white">
          {count}
        </span>
      </div>
      <div className="flex-1">
        <p className="text-[12px] text-white font-medium">Следующее видео</p>
        <p className="text-[11px] text-white/50">Автовоспроизведение через {count} сек.</p>
      </div>
      <button
        onClick={onCancel}
        className="px-3 py-1.5 rounded-lg bg-white/10 text-[11px] text-white/70 hover:bg-white/20 transition-colors"
      >
        Отмена
      </button>
    </motion.div>
  )
}

// --------------------------------------------
// Playlist Video Item
// --------------------------------------------
function PlaylistVideoItem({
  video,
  isActive,
  onClick,
}: {
  video: VideoItem
  isActive: boolean
  onClick: () => void
}) {
  const channel = videoChannels.find((c) => c.id === video.channelId)

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex gap-2.5 w-full text-left p-2.5 rounded-lg transition-all',
        isActive ? 'bg-[#6C5CE7]/15 border border-[#6C5CE7]/30' : 'hover:bg-white/5'
      )}
    >
      <div className="relative shrink-0 w-[100px] aspect-video rounded-lg overflow-hidden bg-[#1a1a1a]">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded bg-black/80 text-white text-[8px]">
          {formatDuration(video.duration)}
        </div>
        {isActive && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-1 h-4 bg-[#6C5CE7] rounded-full animate-pulse" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={cn('text-[12px] font-medium line-clamp-2 leading-snug', isActive ? 'text-[#6C5CE7]' : 'text-white/70')}>
          {video.title}
        </h4>
        <p className="text-[10px] text-white/35 mt-0.5">{channel?.name}</p>
        <p className="text-[10px] text-white/25">{formatNumber(video.views)} просм.</p>
      </div>
    </button>
  )
}

// --------------------------------------------
// Main Playlist View Component
// --------------------------------------------
export function PlaylistView() {
  const { playlistOpen, setPlaylistOpen, activeVideoId, setActiveVideoId, setVideoPlayerOpen } = useAppStore()
  const [currentPlaylistIndex, setCurrentPlaylistIndex] = useState(0)
  const [activePlaylist, setActivePlaylist] = useState<VideoPlaylist>(videoPlaylists[0])
  const [autoPlay, setAutoPlay] = useState(true)
  const [showCountdown, setShowCountdown] = useState(false)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)

  // Get playlist videos
  const playlistVideos = useMemo(() => {
    return activePlaylist.videoIds
      .map((id) => videoItems.find((v) => v.id === id))
      .filter((v): v is VideoItem => v !== undefined)
  }, [activePlaylist])

  const currentVideo = playlistVideos[currentVideoIndex]

  // Handle video end (simulate)
  const handleNextVideo = () => {
    setShowCountdown(false)
    if (currentVideoIndex < playlistVideos.length - 1) {
      setCurrentVideoIndex(currentVideoIndex + 1)
    }
  }

  // Simulate auto-play countdown when video "ends"
  useEffect(() => {
    if (autoPlay && currentVideo) {
      const timer = setTimeout(() => {
        if (currentVideoIndex < playlistVideos.length - 1) {
          setShowCountdown(true)
        }
      }, 10000) // Show countdown after 10 seconds for demo
      return () => clearTimeout(timer)
    }
  }, [currentVideoIndex, autoPlay, currentVideo, playlistVideos.length])

  if (!playlistOpen) return null

  return (
    <motion.div
      className="fixed inset-0 z-[90] bg-[#0f0f0f] overflow-y-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#0f0f0f]/95 backdrop-blur-sm px-4 py-2 flex items-center gap-3 border-b border-white/5">
        <button
          onClick={() => setPlaylistOpen(false)}
          className="shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="size-4 text-white" />
        </button>
        <ListVideo className="size-4 text-[#6C5CE7] shrink-0" />
        <span className="text-sm text-white/70 truncate">{activePlaylist.title}</span>
        <span className="text-[11px] text-white/30 ml-auto">
          {currentVideoIndex + 1} / {playlistVideos.length}
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div className="md:flex md:gap-4">
          {/* Left: Current video player */}
          <div className="flex-1 min-w-0 p-4">
            {currentVideo && (
              <>
                <PlaylistPlayerControls video={currentVideo} />

                {/* Video info */}
                <div className="mt-3">
                  <h2 className="text-base font-bold text-white">{currentVideo.title}</h2>
                  <p className="text-[12px] text-white/40 mt-1">
                    {(() => {
                      const ch = videoChannels.find((c) => c.id === currentVideo.channelId)
                      return ch?.name
                    })()} · {formatNumber(currentVideo.views)} просмотров
                  </p>
                </div>

                {/* Auto-play countdown */}
                <div className="mt-4">
                  <AnimatePresence>
                    {showCountdown && (
                      <AutoPlayCountdown
                        seconds={5}
                        onCancel={() => setShowCountdown(false)}
                        onPlay={handleNextVideo}
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Auto-play toggle */}
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => setAutoPlay(!autoPlay)}
                    className="flex items-center gap-2"
                  >
                    {autoPlay ? (
                      <ToggleRight className="size-6 text-[#6C5CE7]" />
                    ) : (
                      <ToggleLeft className="size-6 text-white/30" />
                    )}
                    <span className={cn('text-[12px]', autoPlay ? 'text-white/70' : 'text-white/30')}>
                      Автовоспроизведение
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right: Playlist video list */}
          <div className="w-full md:w-[360px] shrink-0 p-4 md:pr-6">
            <div className="bg-white/5 rounded-xl p-3 max-h-[calc(100vh-100px)] overflow-y-auto no-scrollbar">
              {/* Playlist header */}
              <div className="mb-3 pb-3 border-b border-white/5">
                <h3 className="text-[13px] font-semibold text-white">{activePlaylist.title}</h3>
                <p className="text-[11px] text-white/35 mt-0.5">{activePlaylist.description}</p>
                <p className="text-[10px] text-white/25 mt-1">
                  {playlistVideos.length} видео · {formatDuration(playlistVideos.reduce((acc, v) => acc + v.duration, 0))}
                </p>
              </div>

              {/* Video list */}
              <div className="space-y-1.5">
                {playlistVideos.map((video, idx) => (
                  <PlaylistVideoItem
                    key={video.id}
                    video={video}
                    isActive={idx === currentVideoIndex}
                    onClick={() => {
                      setCurrentVideoIndex(idx)
                      setShowCountdown(false)
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Switch playlist */}
            {videoPlaylists.length > 1 && (
              <div className="mt-4">
                <h4 className="text-[12px] font-medium text-white/50 mb-2">Другие плейлисты</h4>
                <div className="space-y-2">
                  {videoPlaylists.filter((p) => p.id !== activePlaylist.id).map((pl) => (
                    <button
                      key={pl.id}
                      onClick={() => {
                        setActivePlaylist(pl)
                        setCurrentVideoIndex(0)
                        setShowCountdown(false)
                      }}
                      className="flex gap-2.5 w-full text-left p-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="shrink-0 w-16 aspect-video rounded-lg overflow-hidden bg-[#1a1a1a]">
                        <img src={pl.thumbnail} alt={pl.title} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="text-[11px] font-medium text-white/60 line-clamp-1">{pl.title}</h5>
                        <p className="text-[9px] text-white/25">{pl.videoIds.length} видео</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
