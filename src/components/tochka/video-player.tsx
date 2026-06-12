'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  PictureInPicture2,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  Heart,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  MoreVertical,
  MessageSquare,
  Send,
  Clock,
  CheckCircle2,
  X,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import {
  videoItems,
  videoChannels,
  getUserById,
  type VideoItem,
  type VideoChannel,
  type VideoComment,
} from '@/lib/mock-data'
import { formatNumber, formatDuration, cn } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'

// --------------------------------------------
// Video Player Controls
// --------------------------------------------
function VideoPlayerControls({ video }: { video: VideoItem }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [volume, setVolume] = useState(80)
  const playerRef = useRef<HTMLDivElement>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Auto-hide controls when playing
  const resetHideTimer = () => {
    setShowControls(true)
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => setShowControls(false), 3000)
    }
  }

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 0.5, 100))
      }, 500)
      return () => clearInterval(interval)
    }
  }, [isPlaying])

  // Show controls when paused, auto-hide when playing
  useEffect(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => setShowControls(false), 3000)
    }
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    }
  }, [isPlaying])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    resetHideTimer()
  }

  const toggleMute = () => setIsMuted(!isMuted)
  const toggleFullscreen = () => setIsFullscreen(!isFullscreen)

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = (x / rect.width) * 100
    setProgress(pct)
  }

  const currentTime = (progress / 100) * video.duration

  return (
    <div
      ref={playerRef}
      className="relative aspect-video bg-black rounded-xl overflow-hidden group cursor-pointer"
      onClick={togglePlay}
      onMouseMove={resetHideTimer}
    >
      {/* Fake video (thumbnail) */}
      <img
        src={video.thumbnail}
        alt={video.title}
        className="w-full h-full object-cover"
      />

      {/* Play/Pause overlay */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/30 flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <Play className="size-8 text-white fill-white ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 flex flex-col justify-end"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

            {/* Progress bar */}
            <div className="relative z-10 px-3 mb-1">
              <div
                className="w-full h-1 bg-white/20 rounded-full cursor-pointer hover:h-1.5 transition-all group/progress"
                onClick={handleProgressClick}
              >
                <div
                  className="h-full bg-[#6C5CE7] rounded-full relative transition-all"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#6C5CE7] opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>

            {/* Controls row */}
            <div className="relative z-10 flex items-center gap-3 px-3 pb-2">
              <button onClick={togglePlay} className="shrink-0">
                {isPlaying ? (
                  <Pause className="size-5 text-white" />
                ) : (
                  <Play className="size-5 text-white fill-white" />
                )}
              </button>

              <button onClick={toggleMute} className="shrink-0">
                {isMuted ? (
                  <VolumeX className="size-5 text-white" />
                ) : (
                  <Volume2 className="size-5 text-white" />
                )}
              </button>

              {/* Volume slider */}
              <div className="w-20 hidden sm:block">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value))
                    if (Number(e.target.value) === 0) setIsMuted(true)
                    else setIsMuted(false)
                  }}
                  className="w-full h-1 accent-[#6C5CE7] bg-white/20 rounded-full appearance-none cursor-pointer"
                />
              </div>

              <span className="text-[11px] text-white/70 tabular-nums">
                {formatDuration(Math.floor(currentTime))} / {formatDuration(video.duration)}
              </span>

              <div className="flex-1" />

              <button
                onClick={() => {
                  // PiP simulation
                }}
                className="shrink-0 hidden sm:block"
              >
                <PictureInPicture2 className="size-4 text-white" />
              </button>

              <button onClick={toggleFullscreen} className="shrink-0">
                {isFullscreen ? (
                  <Minimize className="size-4 text-white" />
                ) : (
                  <Maximize className="size-4 text-white" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// --------------------------------------------
// Comment Item
// --------------------------------------------
function CommentItem({ comment }: { comment: VideoComment }) {
  const [liked, setLiked] = useState(false)
  const [showReplies, setShowReplies] = useState(false)
  const user = getUserById(comment.userId)

  if (!user) return null

  return (
    <div className="flex gap-2.5">
      <Avatar className="size-8 shrink-0 mt-0.5">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback className="text-[10px]">{user.name.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[12px] font-medium text-white/80">@{user.username}</span>
          <span className="text-[10px] text-white/30">{comment.time}</span>
        </div>
        <p className="text-[12px] text-white/70 mt-0.5 leading-relaxed">{comment.text}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-1 text-[10px] text-white/40 hover:text-white/60 transition-colors"
          >
            <ThumbsUp className={cn('size-3', liked && 'text-[#6C5CE7]')} />
            <span className={cn(liked && 'text-[#6C5CE7]')}>
              {liked ? comment.likes + 1 : comment.likes}
            </span>
          </button>
          <button className="text-[10px] text-white/40 hover:text-white/60 transition-colors">
            Ответить
          </button>
        </div>

        {/* Nested replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2">
            <button
              onClick={() => setShowReplies(!showReplies)}
              className="flex items-center gap-1 text-[11px] text-[#6C5CE7] hover:text-[#7c6ff0] transition-colors"
            >
              {showReplies ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
              {comment.replies.length} {comment.replies.length === 1 ? 'ответ' : 'ответа'}
            </button>
            <AnimatePresence>
              {showReplies && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 space-y-3 pl-0 border-l-2 border-[#6C5CE7]/20">
                    {comment.replies.map((reply) => {
                      const replyUser = getUserById(reply.userId)
                      if (!replyUser) return null
                      return (
                        <div key={reply.id} className="flex gap-2 pl-3">
                          <Avatar className="size-6 shrink-0 mt-0.5">
                            <AvatarImage src={replyUser.avatar} alt={replyUser.name} />
                            <AvatarFallback className="text-[8px]">{replyUser.name.slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-medium text-white/70">@{replyUser.username}</span>
                              <span className="text-[9px] text-white/25">{reply.time}</span>
                            </div>
                            <p className="text-[11px] text-white/60 leading-relaxed">{reply.text}</p>
                            <span className="text-[9px] text-white/30 flex items-center gap-1 mt-0.5">
                              <ThumbsUp className="size-2.5" /> {reply.likes}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}

// --------------------------------------------
// Recommended Video Item (sidebar)
// --------------------------------------------
function RecommendedVideoItem({ video }: { video: VideoItem }) {
  const { setActiveVideoId } = useAppStore()
  const channel = videoChannels.find((c) => c.id === video.channelId)

  return (
    <button
      onClick={() => setActiveVideoId(video.id)}
      className="flex gap-2 w-full text-left hover:bg-white/5 rounded-lg p-1 transition-colors"
    >
      <div className="relative shrink-0 w-[168px] aspect-video rounded-lg overflow-hidden bg-[#1a1a1a]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-white text-[9px] font-medium">
          {formatDuration(video.duration)}
        </div>
      </div>
      <div className="flex-1 min-w-0 py-0.5">
        <h4 className="text-[12px] font-medium text-white/80 line-clamp-2 leading-snug">
          {video.title}
        </h4>
        <p className="text-[10px] text-white/40 mt-1">{channel?.name}</p>
        <p className="text-[10px] text-white/30">
          {formatNumber(video.views)} просм.
        </p>
      </div>
    </button>
  )
}

// --------------------------------------------
// Main Video Player Page
// --------------------------------------------
export function VideoPlayer() {
  const { videoPlayerOpen, setVideoPlayerOpen, activeVideoId, setActiveVideoId } = useAppStore()
  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [descExpanded, setDescExpanded] = useState(false)
  const [commentSort, setCommentSort] = useState<'new' | 'popular'>('new')
  const [commentText, setCommentText] = useState('')

  const video = useMemo(
    () => videoItems.find((v) => v.id === activeVideoId),
    [activeVideoId]
  )

  const channel = useMemo(
    () => video ? videoChannels.find((c) => c.id === video.channelId) : null,
    [video]
  )

  const recommendedVideos = useMemo(
    () => videoItems.filter((v) => v.id !== activeVideoId).slice(0, 10),
    [activeVideoId]
  )

  const sortedComments = useMemo(() => {
    if (!video) return []
    if (commentSort === 'popular') {
      return [...video.comments].sort((a, b) => b.likes - a.likes)
    }
    return video.comments
  }, [video, commentSort])

  if (!videoPlayerOpen || !video || !channel) return null

  const handleLike = () => {
    setLiked(!liked)
    if (disliked) setDisliked(false)
  }

  const handleDislike = () => {
    setDisliked(!disliked)
    if (liked) setLiked(false)
  }

  const handleClose = () => {
    setVideoPlayerOpen(false)
    setActiveVideoId(null)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[90] bg-[#0f0f0f] overflow-y-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Back button */}
      <div className="sticky top-0 z-10 bg-[#0f0f0f]/95 backdrop-blur-sm px-4 py-2 flex items-center gap-3 border-b border-white/5">
        <button
          onClick={handleClose}
          className="shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="size-4 text-white" />
        </button>
        <span className="text-sm text-white/50 truncate">Видео</span>
      </div>

      <div className="max-w-[1800px] mx-auto">
        <div className="lg:flex lg:gap-6">
          {/* Left: Video + Info + Comments */}
          <div className="flex-1 min-w-0">
            {/* Video Player */}
            <div className="px-4 pt-2 lg:px-6">
              <VideoPlayerControls video={video} />
            </div>

            {/* Video info */}
            <div className="px-4 lg:px-6 py-3">
              {/* Title */}
              <h1 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {video.title}
              </h1>

              {/* Channel + actions row */}
              <div className="flex flex-wrap items-center gap-3 mt-3">
                {/* Channel info */}
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <Avatar className="size-10 shrink-0">
                    <AvatarImage src={channel.avatar} alt={channel.name} />
                    <AvatarFallback className="text-sm">{channel.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[13px] font-medium text-white truncate">{channel.name}</span>
                      {channel.verified && (
                        <CheckCircle2 className="size-3.5 text-[#6C5CE7] shrink-0" />
                      )}
                    </div>
                    <span className="text-[11px] text-white/40">
                      {formatNumber(channel.subscribers)} подписчиков
                    </span>
                  </div>
                  <button
                    onClick={() => setSubscribed(!subscribed)}
                    className={cn(
                      'shrink-0 ml-2 px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200',
                      subscribed
                        ? 'bg-white/10 text-white/60'
                        : 'bg-[#6C5CE7] text-white hover:bg-[#5a4bd4]'
                    )}
                  >
                    {subscribed ? 'Подписка' : 'Подписаться'}
                  </button>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Like/Dislike */}
                  <div className="flex items-center bg-white/5 rounded-full overflow-hidden">
                    <button
                      onClick={handleLike}
                      className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/10 transition-colors"
                    >
                      <ThumbsUp className={cn('size-4', liked ? 'text-[#6C5CE7] fill-[#6C5CE7]' : 'text-white/70')} />
                      <span className={cn('text-[12px] font-medium', liked ? 'text-[#6C5CE7]' : 'text-white/70')}>
                        {formatNumber(liked ? video.likes + 1 : video.likes)}
                      </span>
                    </button>
                    <div className="w-px h-5 bg-white/10" />
                    <button
                      onClick={handleDislike}
                      className="flex items-center px-3 py-1.5 hover:bg-white/10 transition-colors"
                    >
                      <ThumbsDown className={cn('size-4', disliked ? 'text-[#6C5CE7] fill-[#6C5CE7]' : 'text-white/70')} />
                    </button>
                  </div>

                  {/* Share */}
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                    <Share2 className="size-4 text-white/70" />
                    <span className="text-[12px] text-white/70 hidden sm:inline">Поделиться</span>
                  </button>

                  {/* Save */}
                  <button
                    onClick={() => setSaved(!saved)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <Bookmark className={cn('size-4', saved ? 'text-[#6C5CE7] fill-[#6C5CE7]' : 'text-white/70')} />
                    <span className="text-[12px] text-white/70 hidden sm:inline">Сохранить</span>
                  </button>

                  {/* Donate */}
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#6C5CE7]/20 rounded-full hover:bg-[#6C5CE7]/30 transition-colors">
                    <Heart className="size-4 text-[#6C5CE7]" />
                    <span className="text-[12px] text-[#6C5CE7] hidden sm:inline">Донат</span>
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="mt-3 bg-white/5 rounded-xl p-3">
                <div className="flex items-center gap-2 text-[12px] text-white/50">
                  <span>{formatNumber(video.views)} просмотров</span>
                  <span>·</span>
                  <span>{new Date(video.uploadedAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <div className={cn('mt-2 text-[13px] text-white/70 leading-relaxed', !descExpanded && 'line-clamp-2')}>
                  {video.description}
                </div>
                {video.description.length > 100 && (
                  <button
                    onClick={() => setDescExpanded(!descExpanded)}
                    className="mt-1 text-[12px] font-medium text-white/50 hover:text-white/70 transition-colors flex items-center gap-1"
                  >
                    {descExpanded ? (
                      <>Свернуть <ChevronUp className="size-3" /></>
                    ) : (
                      <>Развернуть <ChevronDown className="size-3" /></>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Comments section */}
            <div className="px-4 lg:px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[14px] font-semibold text-white">
                  Комментарии {video.comments.length}
                </h3>
                <div className="flex items-center gap-1 bg-white/5 rounded-lg p-0.5">
                  <button
                    onClick={() => setCommentSort('new')}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-[11px] font-medium transition-all',
                      commentSort === 'new' ? 'bg-white/10 text-white' : 'text-white/40'
                    )}
                  >
                    По новизне
                  </button>
                  <button
                    onClick={() => setCommentSort('popular')}
                    className={cn(
                      'px-2.5 py-1 rounded-md text-[11px] font-medium transition-all',
                      commentSort === 'popular' ? 'bg-white/10 text-white' : 'text-white/40'
                    )}
                  >
                    По популярности
                  </button>
                </div>
              </div>

              {/* Comment input */}
              <div className="flex items-start gap-2.5 mb-5">
                <Avatar className="size-8 shrink-0 mt-0.5">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей" alt="Вы" />
                  <AvatarFallback className="text-[10px]">АП</AvatarFallback>
                </Avatar>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Напишите комментарий..."
                    className="w-full bg-transparent border-b border-white/10 text-[13px] text-white placeholder:text-white/30 py-2 pr-8 outline-none focus:border-[#6C5CE7] transition-colors"
                  />
                  {commentText && (
                    <button className="absolute right-0 top-1/2 -translate-y-1/2">
                      <Send className="size-4 text-[#6C5CE7]" />
                    </button>
                  )}
                </div>
              </div>

              {/* Comments list */}
              <div className="space-y-4">
                {sortedComments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} />
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar (desktop): Recommended videos */}
          <div className="hidden lg:block w-[400px] shrink-0 pr-6 pt-2">
            <h3 className="text-[14px] font-semibold text-white mb-3">Рекомендации</h3>
            <div className="space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto no-scrollbar">
              {recommendedVideos.map((v) => (
                <RecommendedVideoItem key={v.id} video={v} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile recommended videos (shown below comments) */}
      <div className="lg:hidden px-4 py-4 border-t border-white/5">
        <h3 className="text-[14px] font-semibold text-white mb-3">Рекомендации</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recommendedVideos.slice(0, 6).map((v) => {
            const ch = videoChannels.find((c) => c.id === v.channelId)
            return (
              <button
                key={v.id}
                onClick={() => setActiveVideoId(v.id)}
                className="flex gap-2 text-left"
              >
                <div className="relative shrink-0 w-[120px] aspect-video rounded-lg overflow-hidden bg-[#1a1a1a]">
                  <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded bg-black/80 text-white text-[8px]">
                    {formatDuration(v.duration)}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[11px] font-medium text-white/70 line-clamp-2 leading-snug">{v.title}</h4>
                  <p className="text-[9px] text-white/30 mt-0.5">{ch?.name}</p>
                  <p className="text-[9px] text-white/25">{formatNumber(v.views)} просм.</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
