'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  MapPin,
  Users,
  Calendar,
  MessageCircle,
  Heart,
  Pin,
  Thermometer,
  Sun,
  Cloud,
  CloudRain,
  Wind,
  Store,
  Star,
  Shield,
  TrendingUp,
  Filter,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { districtPosts, districtEvents, type DistrictPost, type DistrictEvent } from '@/lib/mock-data'
import { cn, formatNumber, formatRelativeTime } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Filter Types
// ============================================
type DistrictFilter = 'all' | 'news' | 'event' | 'discussion' | 'recommendation'

const districtFilters: { id: DistrictFilter; label: string; icon: string }[] = [
  { id: 'all', label: 'Все', icon: '✨' },
  { id: 'news', label: 'Новости', icon: '📰' },
  { id: 'event', label: 'События', icon: '🎉' },
  { id: 'discussion', label: 'Обсуждения', icon: '💬' },
  { id: 'recommendation', label: 'Рекомендации', icon: '⭐' },
]

const typeStyles: Record<DistrictPost['type'], { bg: string; text: string; label: string }> = {
  news: { bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400', label: 'Новость' },
  event: { bg: 'bg-green-500/10', text: 'text-green-600 dark:text-green-400', label: 'Событие' },
  discussion: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', label: 'Обсуждение' },
  recommendation: { bg: 'bg-purple-500/10', text: 'text-purple-600 dark:text-purple-400', label: 'Рекомендация' },
}

// ============================================
// Weather Mini Widget
// ============================================
function WeatherMiniWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="mx-4 mb-4 p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-amber-50 dark:from-sky-900/20 dark:to-amber-900/20 border border-border"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
            <Sun className="size-5 text-amber-500" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <Thermometer className="size-3.5 text-muted-foreground" />
              <span className="text-sm font-bold">+3°C</span>
            </div>
            <p className="text-[11px] text-muted-foreground">Облачно, без осадков</p>
          </div>
        </div>
        <div className="flex gap-3 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-1">
            <Wind className="size-3" />
            <span>4 м/с</span>
          </div>
          <div className="flex items-center gap-1">
            <Cloud className="size-3" />
            <span>65%</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// District Stats Card
// ============================================
function DistrictStatsCard() {
  const stats = [
    { icon: Users, label: 'Жители', value: '24.5K', color: 'text-primary' },
    { icon: MessageCircle, label: 'Посты сегодня', value: '156', color: 'text-green-500' },
    { icon: Sparkles, label: 'Маяки', value: '38', color: 'text-amber-500' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="mx-4 mb-4 p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border"
    >
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <stat.icon className={cn('size-4 mx-auto mb-1', stat.color)} />
            <p className="text-sm font-bold">{stat.value}</p>
            <p className="text-[10px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ============================================
// Pinned Announcement Card
// ============================================
function PinnedAnnouncementCard({ post, index }: { post: DistrictPost; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        'bg-card/80 backdrop-blur-sm rounded-xl border p-3 hover:shadow-md transition-all',
        post.isOfficial ? 'border-primary/30 bg-primary/5' : 'border-border'
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar className="size-9 shrink-0">
          <AvatarImage src={post.authorAvatar} alt={post.author} />
          <AvatarFallback>{post.author.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-xs truncate">{post.author}</span>
            {post.isOfficial && (
              <Badge className="text-[9px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-primary/20">
                <Shield className="size-2.5 mr-0.5" />
                Официально
              </Badge>
            )}
            <Badge className={cn('text-[9px] px-1.5 py-0 h-4', typeStyles[post.type].bg, typeStyles[post.type].text)}>
              {typeStyles[post.type].label}
            </Badge>
          </div>
          <h4 className="font-semibold text-sm mt-1 leading-tight">{post.title}</h4>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{post.text}</p>
          <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="size-3" />
              <span className="truncate max-w-[100px]">{post.geoTag}</span>
            </div>
            <span>{formatRelativeTime(post.timestamp)}</span>
            <div className="flex items-center gap-1">
              <Heart className="size-3" />
              {post.likes}
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="size-3" />
              {post.comments}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// District Post Card
// ============================================
function DistrictPostCard({ post, index }: { post: DistrictPost; index: number }) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(post.likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-4 hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-3">
        <Avatar className="size-10 shrink-0">
          <AvatarImage src={post.authorAvatar} alt={post.author} />
          <AvatarFallback>{post.author.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-sm truncate">{post.author}</span>
            {post.isOfficial && (
              <Badge className="text-[9px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-primary/20">
                <Shield className="size-2.5 mr-0.5" />
                Официально
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Badge className={cn('text-[9px] px-1.5 py-0 h-4', typeStyles[post.type].bg, typeStyles[post.type].text)}>
              {typeStyles[post.type].label}
            </Badge>
            <span className="text-[11px] text-muted-foreground">{formatRelativeTime(post.timestamp)}</span>
          </div>
        </div>
      </div>

      <h4 className="font-semibold text-sm mt-2.5 leading-tight">{post.title}</h4>
      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{post.text}</p>

      <div className="flex items-center gap-1.5 mt-2 text-[11px] text-muted-foreground">
        <MapPin className="size-3 shrink-0" />
        <span className="truncate">{post.geoTag}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 mt-3 pt-2 border-t border-border/50">
        <motion.button
          onClick={handleLike}
          className="flex items-center gap-1.5 text-xs transition-colors"
          whileTap={{ scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Heart className={cn('size-4', liked ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
          <span className={liked ? 'text-red-500 font-medium' : 'text-muted-foreground'}>{formatNumber(likeCount)}</span>
        </motion.button>
        <button className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MessageCircle className="size-4" />
          <span>{formatNumber(post.comments)}</span>
        </button>
        <button className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
          <ArrowRight className="size-3.5" />
        </button>
      </div>
    </motion.div>
  )
}

// ============================================
// District Event Card
// ============================================
function DistrictEventCard({ event, index }: { event: DistrictEvent; index: number }) {
  const fillPercent = Math.round((event.attendees / event.maxAttendees) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="shrink-0 w-[200px] bg-card/80 backdrop-blur-sm rounded-xl border border-border p-3 hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-1.5 mb-2">
        <span className="text-base">{event.categoryIcon}</span>
        <Badge variant="secondary" className="text-[9px] px-1.5 py-0 h-4">
          {event.category}
        </Badge>
        {event.isFree && (
          <Badge className="text-[9px] px-1.5 py-0 h-4 bg-green-500/10 text-green-600 dark:text-green-400">
            Бесплатно
          </Badge>
        )}
      </div>

      <h4 className="font-semibold text-sm leading-tight">{event.title}</h4>

      <div className="flex items-center gap-2 mt-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <Calendar className="size-3" />
          {event.date}, {event.time}
        </div>
      </div>
      <div className="flex items-center gap-1 mt-0.5 text-[11px] text-muted-foreground">
        <MapPin className="size-3" />
        <span className="truncate">{event.location}</span>
      </div>

      <p className="text-[11px] text-muted-foreground mt-1.5 line-clamp-2">{event.description}</p>

      <div className="mt-2.5">
        <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
          <span>{event.attendees}/{event.maxAttendees}</span>
          <span>{fillPercent}%</span>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </div>

      <Button
        size="sm"
        className="w-full mt-2 text-[11px] h-7 bg-primary hover:bg-primary/90 text-white"
        onClick={() => toast.success('Вы записались!', { description: event.title })}
      >
        Участвовать
      </Button>
    </motion.div>
  )
}

// ============================================
// Local Business Card
// ============================================
function LocalBusinessCard({ name, category, rating, distance, icon }: {
  name: string; category: string; rating: number; distance: string; icon: string
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border hover:shadow-sm transition-all">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm truncate">{name}</h4>
        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-muted-foreground">
          <span>{category}</span>
          <span>·</span>
          <div className="flex items-center gap-0.5">
            <Star className="size-3 text-amber-500 fill-amber-500" />
            <span>{rating}</span>
          </div>
          <span>·</span>
          <span>{distance}</span>
        </div>
      </div>
      <ArrowRight className="size-4 text-muted-foreground shrink-0" />
    </div>
  )
}

// ============================================
// Main District Feed Screen
// ============================================
export function DistrictFeedScreen() {
  const { districtFeedOpen, setDistrictFeedOpen } = useAppStore()
  const [activeFilter, setActiveFilter] = useState<DistrictFilter>('all')

  const filteredPosts = activeFilter === 'all'
    ? districtPosts
    : districtPosts.filter(p => p.type === activeFilter)

  const pinnedPosts = filteredPosts.filter(p => p.isPinned)
  const regularPosts = filteredPosts.filter(p => !p.isPinned)

  const localBusinesses = [
    { name: 'Кофейня «Зерно»', category: 'Кофейня', rating: 4.8, distance: '200м', icon: '☕' },
    { name: 'Пекарня «Свежий хлеб»', category: 'Пекарня', rating: 4.7, distance: '350м', icon: '🥖' },
    { name: 'Аптека «Здоровье»', category: 'Аптека', rating: 4.5, distance: '150м', icon: '💊' },
    { name: 'Магазин «Продукты»', category: 'Магазин', rating: 4.3, distance: '100м', icon: '🛒' },
  ]

  return (
    <AnimatePresence>
      {districtFeedOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-40 bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <button
                onClick={() => setDistrictFeedOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Мой район</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* District Name Banner */}
            <div className="px-4 pt-4 pb-3">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 p-4"
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-primary/5" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-primary/5" />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    <h2 className="font-bold text-base">Район Сокольники</h2>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Москва, САО</p>
                </div>
              </motion.div>
            </div>

            {/* District Stats */}
            <DistrictStatsCard />

            {/* Weather */}
            <WeatherMiniWidget />

            {/* Filter Tabs */}
            <div className="px-4 mb-4">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {districtFilters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border',
                      activeFilter === filter.id
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-card border-border text-muted-foreground hover:border-primary/30'
                    )}
                  >
                    <span>{filter.icon}</span>
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pinned Announcements */}
            {pinnedPosts.length > 0 && (
              <div className="px-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Pin className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Закреплённые</h3>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    {pinnedPosts.length}
                  </Badge>
                </div>
                <div className="space-y-2">
                  {pinnedPosts.map((post, idx) => (
                    <PinnedAnnouncementCard key={post.id} post={post} index={idx} />
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Events */}
            <div className="px-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Ближайшие события</h3>
                </div>
                <Button variant="ghost" size="sm" className="text-xs h-7 text-primary">
                  Все
                  <ArrowRight className="size-3 ml-1" />
                </Button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
                {districtEvents.map((event, idx) => (
                  <DistrictEventCard key={event.id} event={event} index={idx} />
                ))}
              </div>
            </div>

            {/* Local Businesses */}
            <div className="px-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Store className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Местные заведения</h3>
                </div>
              </div>
              <div className="space-y-2">
                {localBusinesses.map((biz) => (
                  <LocalBusinessCard key={biz.name} {...biz} />
                ))}
              </div>
            </div>

            {/* Regular Posts */}
            {regularPosts.length > 0 && (
              <div className="px-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Лента района</h3>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    {regularPosts.length}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {regularPosts.map((post, idx) => (
                    <DistrictPostCard key={post.id} post={post} index={idx} />
                  ))}
                </div>
              </div>
            )}

            {/* Empty state for filtered view */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-12 px-4">
                <div className="size-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <Filter className="size-6 text-muted-foreground/30" />
                </div>
                <p className="text-muted-foreground font-medium">Нет публикаций</p>
                <p className="text-xs text-muted-foreground mt-1">В этом разделе пока ничего нет</p>
              </div>
            )}

            {/* Bottom spacer */}
            <div className="h-8" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
