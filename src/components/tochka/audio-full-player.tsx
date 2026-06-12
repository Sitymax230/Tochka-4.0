'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Heart,
  ListMusic,
  ChevronDown,
  Volume2,
  Music,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// Mock queue data
const mockQueue = [
  { id: 'track-1', title: 'Внутри себя', author: 'Елена Смирнова', cover: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена', duration: 234 },
  { id: 'track-2', title: 'Новый трек', author: 'Ольга Попова', cover: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга', duration: 198 },
  { id: 'track-3', title: 'Акустика', author: 'Ольга Попова', cover: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга2', duration: 267 },
  { id: 'track-4', title: 'Патрон', author: 'Miyagi & Andy Panda', cover: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Miyagi', duration: 212 },
]

// Sample lyrics (Russian)
const sampleLyrics = `Внутри себя я нахожу слова,
Которые не скажу никому.
Закат опять сжигает мосты,
А я стою на краю одному.

Припев:
И когда город засыпает,
Я слышу голос свой внутри.
И когда мир меня не понимает,
Я просто песней говорю — лети.

Куплет 2:
Огни неоновых вывесок
Мерцают, словно маяки.
Я шёл сквозь тысячи мыслей,
Чтоб найти свои следы.

Припев:
И когда город засыпает,
Я слышу голос свой внутри.
И когда мир меня не понимает,
Я просто песней говорю — лети.

Мост:
И может быть, когда-нибудь
Я всё пойму без слов.
А пока я просто чувствую
Ритм этих вечеров.`

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Vinyl record spinning animation component
function VinylRecord({ isPlaying }: { isPlaying: boolean }) {
  return (
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        background: `
          radial-gradient(circle at center, #1a1a2e 0%, #16213e 20%, #0f3460 40%, #1a1a2e 42%, #16213e 60%, #0f3460 80%, #1a1a2e 100%)
        `,
      }}
      animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
      transition={
        isPlaying
          ? { duration: 3, repeat: Infinity, ease: 'linear' }
          : { duration: 0 }
      }
    >
      {/* Vinyl grooves */}
      <div className="absolute inset-[15%] rounded-full border border-white/5" />
      <div className="absolute inset-[25%] rounded-full border border-white/5" />
      <div className="absolute inset-[35%] rounded-full border border-white/5" />
      <div className="absolute inset-[45%] rounded-full border border-white/5" />
      {/* Center hole */}
      <div className="absolute inset-[42%] rounded-full bg-white/10 flex items-center justify-center">
        <div className="size-3 rounded-full bg-white/30" />
      </div>
    </motion.div>
  )
}

export function AudioFullPlayer() {
  const {
    audioFullPlayerOpen,
    setAudioFullPlayerOpen,
    currentAudioTrack,
    isAudioPlaying,
    setIsAudioPlaying,
  } = useAppStore()

  const [progress, setProgress] = useState(35)
  const [volume, setVolume] = useState(75)
  const [isLiked, setIsLiked] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off')
  const [activeTab, setActiveTab] = useState('player')

  const currentDuration = currentAudioTrack?.title
    ? mockQueue.find((t) => t.title === currentAudioTrack.title)?.duration ?? 234
    : 234

  const currentTime = Math.floor((progress / 100) * currentDuration)

  const handleClose = useCallback(() => {
    setAudioFullPlayerOpen(false)
  }, [setAudioFullPlayerOpen])

  const toggleLike = useCallback(() => {
    setIsLiked((prev) => !prev)
  }, [])

  const toggleShuffle = useCallback(() => {
    setIsShuffled((prev) => !prev)
  }, [])

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all'
      if (prev === 'all') return 'one'
      return 'off'
    })
  }, [])

  // Upcoming tracks (excluding current)
  const upcomingTracks = mockQueue.filter(
    (t) => t.title !== currentAudioTrack?.title
  ).slice(0, 3)

  // If there aren't enough upcoming tracks, fill from the queue
  const displayTracks =
    upcomingTracks.length >= 3
      ? upcomingTracks
      : [...upcomingTracks, ...mockQueue.slice(0, 3 - upcomingTracks.length)]

  if (!audioFullPlayerOpen) return null

  return (
    <AnimatePresence>
      {audioFullPlayerOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex flex-col overflow-hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Blurred background gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #6C5CE7 0%, #a29bfe 40%, #fd79a8 100%)',
            }}
          />

          {/* Blurred album art background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: currentAudioTrack?.cover
                ? `url(${currentAudioTrack.cover})`
                : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(60px)',
            }}
          />

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full max-w-lg mx-auto w-full">
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="text-white/80 hover:text-white hover:bg-white/10"
                aria-label="Закрыть плеер"
              >
                <ChevronDown className="size-6" />
              </Button>

              <div className="text-center">
                <p className="text-white/60 text-xs font-medium uppercase tracking-wider">
                  Сейчас играет
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="text-white/80 hover:text-white hover:bg-white/10"
                aria-label="Очередь"
              >
                <ListMusic className="size-5" />
              </Button>
            </div>

            {/* Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <TabsList className="mx-4 bg-white/10 backdrop-blur-sm border-0 self-center">
                <TabsTrigger
                  value="player"
                  className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/60 text-xs px-4"
                >
                  Плеер
                </TabsTrigger>
                <TabsTrigger
                  value="lyrics"
                  className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/60 text-xs px-4"
                >
                  Текст
                </TabsTrigger>
                <TabsTrigger
                  value="queue"
                  className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/60 text-xs px-4"
                >
                  Очередь
                </TabsTrigger>
              </TabsList>

              {/* Player Tab */}
              <TabsContent
                value="player"
                className="flex-1 flex flex-col items-center justify-between px-6 py-4 overflow-hidden"
              >
                {/* Album Art with Vinyl */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    className="relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.4, ease: 'easeOut' }}
                  >
                    {/* Vinyl behind album cover */}
                    <motion.div
                      className="absolute -right-6 top-0 w-56 h-56"
                      animate={isAudioPlaying ? { rotate: 360 } : { rotate: 15 }}
                      transition={
                        isAudioPlaying
                          ? { duration: 3, repeat: Infinity, ease: 'linear' }
                          : { duration: 0.3 }
                      }
                    >
                      <VinylRecord isPlaying={isAudioPlaying} />
                    </motion.div>

                    {/* Album cover */}
                    <div className="w-56 h-56 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 relative z-10">
                      <Avatar className="w-full h-full rounded-none">
                        <AvatarImage
                          src={currentAudioTrack?.cover}
                          alt={currentAudioTrack?.title ?? 'Обложка'}
                          className="w-full h-full object-cover"
                        />
                        <AvatarFallback className="w-full h-full rounded-none bg-white/10 flex items-center justify-center">
                          <Music className="size-16 text-white/40" />
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  </motion.div>
                </div>

                {/* Song info */}
                <motion.div
                  className="w-full text-center mt-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                >
                  <h2 className="text-white text-xl font-bold truncate">
                    {currentAudioTrack?.title ?? 'Неизвестный трек'}
                  </h2>
                  <p className="text-white/60 text-sm mt-1 truncate">
                    {currentAudioTrack?.author ?? 'Неизвестный исполнитель'}
                  </p>
                </motion.div>

                {/* Like button */}
                <motion.div
                  className="w-full flex justify-end mt-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <button
                    onClick={toggleLike}
                    className="p-1"
                    aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
                  >
                    <Heart
                      className={cn(
                        'size-5 transition-colors',
                        isLiked
                          ? 'text-red-400 fill-red-400'
                          : 'text-white/50 hover:text-white/80'
                      )}
                    />
                  </button>
                </motion.div>

                {/* Progress bar */}
                <motion.div
                  className="w-full mt-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                >
                  <Slider
                    value={[progress]}
                    max={100}
                    step={0.1}
                    onValueChange={(v) => setProgress(v[0])}
                    className="w-full [&_[data-slot=slider-track]]:bg-white/20 [&_[data-slot=slider-range]]:bg-white [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:bg-white [&_[data-slot=slider-thumb]]:size-3"
                  />
                  <div className="flex justify-between mt-1.5">
                    <span className="text-white/50 text-xs">
                      {formatTime(currentTime)}
                    </span>
                    <span className="text-white/50 text-xs">
                      {formatTime(currentDuration)}
                    </span>
                  </div>
                </motion.div>

                {/* Main controls */}
                <motion.div
                  className="w-full flex items-center justify-between mt-4 px-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                >
                  <button
                    onClick={toggleShuffle}
                    className="p-2"
                    aria-label="Перемешать"
                  >
                    <Shuffle
                      className={cn(
                        'size-5 transition-colors',
                        isShuffled
                          ? 'text-white'
                          : 'text-white/40 hover:text-white/70'
                      )}
                    />
                  </button>

                  <button
                    className="p-2 text-white/80 hover:text-white transition-colors"
                    aria-label="Предыдущий трек"
                  >
                    <SkipBack className="size-7 fill-current" />
                  </button>

                  <button
                    onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                    className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-xl shadow-black/30 hover:scale-105 active:scale-95 transition-transform"
                    aria-label={isAudioPlaying ? 'Пауза' : 'Воспроизвести'}
                  >
                    {isAudioPlaying ? (
                      <Pause className="size-8 text-[#6C5CE7] fill-[#6C5CE7]" />
                    ) : (
                      <Play className="size-8 text-[#6C5CE7] fill-[#6C5CE7] ml-1" />
                    )}
                  </button>

                  <button
                    className="p-2 text-white/80 hover:text-white transition-colors"
                    aria-label="Следующий трек"
                  >
                    <SkipForward className="size-7 fill-current" />
                  </button>

                  <button
                    onClick={cycleRepeat}
                    className="p-2 relative"
                    aria-label="Повтор"
                  >
                    <Repeat
                      className={cn(
                        'size-5 transition-colors',
                        repeatMode !== 'off'
                          ? 'text-white'
                          : 'text-white/40 hover:text-white/70'
                      )}
                    />
                    {repeatMode === 'one' && (
                      <span className="absolute top-0.5 right-0.5 text-[8px] font-bold text-white">
                        1
                      </span>
                    )}
                  </button>
                </motion.div>

                {/* Volume control */}
                <motion.div
                  className="w-full flex items-center gap-3 mt-4 px-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                >
                  <Volume2 className="size-4 text-white/40 shrink-0" />
                  <Slider
                    value={[volume]}
                    max={100}
                    step={1}
                    onValueChange={(v) => setVolume(v[0])}
                    className="flex-1 [&_[data-slot=slider-track]]:bg-white/20 [&_[data-slot=slider-range]]:bg-white/60 [&_[data-slot=slider-thumb]]:border-white/80 [&_[data-slot=slider-thumb]]:bg-white [&_[data-slot=slider-thumb]]:size-3"
                  />
                </motion.div>

                {/* Up Next section */}
                <motion.div
                  className="w-full mt-5 mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                >
                  <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">
                    Далее
                  </p>
                  <div className="space-y-2">
                    {displayTracks.map((track) => (
                      <div
                        key={track.id}
                        className="flex items-center gap-3 p-2 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <Avatar className="size-9 rounded-lg shrink-0">
                          <AvatarImage
                            src={track.cover}
                            alt={track.title}
                            className="rounded-lg"
                          />
                          <AvatarFallback className="rounded-lg text-xs bg-white/10 text-white/40">
                            🎵
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">
                            {track.title}
                          </p>
                          <p className="text-white/40 text-xs truncate">
                            {track.author}
                          </p>
                        </div>
                        <span className="text-white/30 text-xs shrink-0">
                          {formatTime(track.duration)}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>

              {/* Lyrics Tab */}
              <TabsContent
                value="lyrics"
                className="flex-1 overflow-hidden px-6 py-4"
              >
                <ScrollArea className="h-full">
                  <div className="space-y-4 pb-20">
                    {sampleLyrics.split('\n').map((line, i) => (
                      <motion.p
                        key={`lyric-${i}`}
                        className={cn(
                          'text-lg transition-colors',
                          i < 4
                            ? 'text-white font-medium'
                            : 'text-white/40 hover:text-white/70'
                        )}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03, duration: 0.2 }}
                      >
                        {line || '\u00A0'}
                      </motion.p>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Queue Tab */}
              <TabsContent
                value="queue"
                className="flex-1 overflow-hidden px-6 py-4"
              >
                <ScrollArea className="h-full">
                  <div className="space-y-2 pb-20">
                    {/* Current track */}
                    <div className="mb-3">
                      <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">
                        Сейчас играет
                      </p>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                        <Avatar className="size-10 rounded-lg shrink-0">
                          <AvatarImage
                            src={currentAudioTrack?.cover}
                            alt={currentAudioTrack?.title ?? 'Трек'}
                            className="rounded-lg"
                          />
                          <AvatarFallback className="rounded-lg text-xs bg-white/10 text-white/40">
                            🎵
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">
                            {currentAudioTrack?.title ?? 'Неизвестный трек'}
                          </p>
                          <p className="text-white/50 text-xs truncate">
                            {currentAudioTrack?.author ?? 'Неизвестный исполнитель'}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {isAudioPlaying && (
                            <div className="flex items-end gap-0.5 h-4">
                              {[1, 2, 3].map((bar) => (
                                <motion.div
                                  key={`eq-bar-${bar}`}
                                  className="w-0.5 bg-white rounded-full"
                                  animate={{
                                    height: [4, 12, 6, 10, 4],
                                  }}
                                  transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: bar * 0.15,
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Queue list */}
                    <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">
                      Далее в очереди
                    </p>
                    {mockQueue.map((track, index) => (
                      <motion.div
                        key={track.id}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <span className="text-white/20 text-xs w-4 text-center shrink-0">
                          {index + 1}
                        </span>
                        <Avatar className="size-9 rounded-lg shrink-0">
                          <AvatarImage
                            src={track.cover}
                            alt={track.title}
                            className="rounded-lg"
                          />
                          <AvatarFallback className="rounded-lg text-xs bg-white/10 text-white/40">
                            🎵
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-white/80 text-sm font-medium truncate">
                            {track.title}
                          </p>
                          <p className="text-white/30 text-xs truncate">
                            {track.author}
                          </p>
                        </div>
                        <span className="text-white/20 text-xs shrink-0">
                          {formatTime(track.duration)}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
