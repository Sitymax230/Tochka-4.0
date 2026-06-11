'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  UserPlus,
  UserMinus,
  Grid3X3,
  Film,
  User,
  Share2,
  Radio,
  Play,
  Pause,
  MapPin,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { users, posts, type User } from '@/lib/mock-data'
import {
  cn,
  formatNumber,
  getKodexLevelProgress,
  getKodexLevelColor,
  formatRelativeTime,
} from '@/lib/utils-tochka'
import { KodexBadge } from '@/components/tochka/kodex-badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

const PROFILE_TABS = ['Посты', 'Клипы', 'О себе'] as const
type ProfileTab = (typeof PROFILE_TABS)[number]

export function UserProfileView() {
  const { userProfileOpen, setUserProfileOpen, viewingUserId, setViewingUserId } = useAppStore()
  const [activeTab, setActiveTab] = useState<string>('Посты')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const user = useMemo(() => {
    if (!viewingUserId) return null
    return users.find((u) => u.id === viewingUserId) || null
  }, [viewingUserId])

  const userPosts = useMemo(() => {
    if (!viewingUserId) return []
    return posts
      .filter((p) => p.userId === viewingUserId)
      .slice(0, 6)
  }, [viewingUserId])

  const kodexProgress = user ? getKodexLevelProgress(user.kodexPoints) : null

  const close = () => {
    setUserProfileOpen(false)
    setViewingUserId(null)
  }

  // Reset subscription state when user changes
  const handleClose = () => {
    setIsSubscribed(false)
    close()
  }

  if (!user) return null

  return (
    <AnimatePresence>
      {userProfileOpen && user && (
        <motion.div
          className="fixed inset-0 z-[80] bg-background flex flex-col"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 h-14 border-b border-border shrink-0">
            <button
              onClick={handleClose}
              className="p-1.5 rounded-full hover:bg-muted transition-colors press-scale"
            >
              <ArrowLeft className="size-5" />
            </button>
            <h2 className="font-semibold text-base flex-1 truncate">{user.name}</h2>
            <button className="p-1.5 rounded-full hover:bg-muted transition-colors press-scale">
              <Share2 className="size-5 text-muted-foreground" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="flex flex-col">
              {/* Banner */}
              <div className="h-[100px] w-full relative overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${getKodexLevelColor(user.kodexLevel)}80, ${getKodexLevelColor(user.kodexLevel)}20)`,
                  }}
                />
                <div className="absolute inset-0 opacity-10">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 40%)',
                    }}
                  />
                </div>
              </div>

              {/* Avatar - overlapping banner */}
              <div className="relative -mt-10 px-4">
                <div className="rounded-full p-[3px] bg-background inline-block">
                  <Avatar
                    className="w-20 h-20 border-[3px]"
                    style={{ borderColor: getKodexLevelColor(user.kodexLevel) }}
                  >
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback
                      className="text-xl font-bold"
                      style={{
                        backgroundColor: `${getKodexLevelColor(user.kodexLevel)}15`,
                        color: getKodexLevelColor(user.kodexLevel),
                      }}
                    >
                      {user.name[0]}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Name & Username */}
              <div className="px-4 pt-2 pb-1">
                <h1 className="text-xl font-bold">{user.name}</h1>
                <p className="text-[15px] text-muted-foreground">@{user.username}</p>
              </div>

              {/* Bio */}
              {user.bio && (
                <div className="px-4 pb-2">
                  <p className="text-sm text-muted-foreground leading-relaxed">{user.bio}</p>
                </div>
              )}

              {/* Kodex Level Badge */}
              <div className="px-4 pb-2">
                <KodexBadge level={user.kodexLevel} size="md" />
              </div>

              {/* Kodex Progress Bar */}
              {kodexProgress && (
                <div className="px-4 pb-3">
                  <div className="w-full">
                    <Progress
                      value={kodexProgress.percentage}
                      className="h-1 rounded-full"
                    />
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {user.kodexPoints} / {kodexProgress.next} очков
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="px-4 pb-3">
                <div className="flex gap-2">
                  <Button
                    variant={isSubscribed ? 'outline' : 'default'}
                    size="sm"
                    className={cn(
                      'flex-1 h-9 text-xs',
                      !isSubscribed && 'bg-[#6C5CE7] hover:bg-[#6C5CE7]/90'
                    )}
                    onClick={() => setIsSubscribed(!isSubscribed)}
                  >
                    {isSubscribed ? (
                      <>
                        <UserMinus className="w-3.5 h-3.5" />
                        Отписаться
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3.5 h-3.5" />
                        Подписаться
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 h-9 text-xs">
                    <MessageCircle className="w-3.5 h-3.5" />
                    Написать
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 h-9 text-xs">
                    <Phone className="w-3.5 h-3.5" />
                    Позвонить
                  </Button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { value: user.followers, label: 'Подписчики' },
                    { value: user.following, label: 'Подписки' },
                    { value: user.kodexPoints, label: 'Очки Кодекса' },
                  ].map((stat) => (
                    <button
                      key={`stat-${stat.label}`}
                      className="flex flex-col items-center p-2 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                      <span className="text-base font-bold">{formatNumber(stat.value)}</span>
                      <span className="text-[10px] text-muted-foreground leading-tight text-center">
                        {stat.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Beacon status */}
              {user.isBeaconActive && (
                <div className="px-4 pb-3">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/20">
                    <Radio className="size-4 text-[#6C5CE7]" />
                    <span className="text-xs font-medium text-[#6C5CE7]">Маяк активен</span>
                    <span className="size-2 rounded-full bg-green-500 animate-pulse ml-auto" />
                  </div>
                </div>
              )}

              {/* Content Tabs */}
              <div className="px-4 pb-6">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <div className="w-full overflow-x-auto no-scrollbar -mx-4 px-4">
                    <TabsList className="w-full bg-transparent gap-0 p-0 h-auto">
                      {PROFILE_TABS.map((tab) => (
                        <TabsTrigger
                          key={`user-profile-tab-${tab}`}
                          value={tab}
                          className={cn(
                            'flex-1 min-w-[80px] px-3 py-2.5 text-xs font-medium rounded-none border-b-2 border-transparent transition-all data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-[#6C5CE7] data-[state=active]:text-[#6C5CE7] text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {tab === 'Посты' && <Grid3X3 className="w-3.5 h-3.5 mr-1" />}
                          {tab === 'Клипы' && <Film className="w-3.5 h-3.5 mr-1" />}
                          {tab === 'О себе' && <User className="w-3.5 h-3.5 mr-1" />}
                          {tab}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`user-profile-content-${activeTab}`}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                      <TabsContent value="Посты" className="mt-4">
                        <UserPostsGrid posts={userPosts} />
                      </TabsContent>

                      <TabsContent value="Клипы" className="mt-4">
                        <UserClipsGrid />
                      </TabsContent>

                      <TabsContent value="О себе" className="mt-4">
                        <UserAboutSection user={user} />
                      </TabsContent>
                    </motion.div>
                  </AnimatePresence>
                </Tabs>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// --- Tab Content Components ---

function UserPostsGrid({ posts: userPosts }: { posts: typeof posts }) {
  const postColors = [
    'from-violet-500/30 to-purple-600/30',
    'from-rose-500/30 to-pink-600/30',
    'from-amber-500/30 to-orange-600/30',
    'from-emerald-500/30 to-teal-600/30',
    'from-sky-500/30 to-blue-600/30',
    'from-fuchsia-500/30 to-pink-600/30',
  ]

  if (userPosts.length === 0) {
    return (
      <div className="text-center py-8">
        <Grid3X3 className="size-10 mx-auto text-muted-foreground/30 mb-2" />
        <p className="text-sm text-muted-foreground">Пока нет постов</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {userPosts.map((post, i) => (
        <motion.div
          key={`user-post-${post.id}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            'aspect-square rounded-lg flex items-center justify-center cursor-pointer relative overflow-hidden',
            post.images.length > 0
              ? 'bg-muted'
              : `bg-gradient-to-br ${postColors[i % postColors.length]}`
          )}
        >
          {post.images.length > 0 ? (
            <img
              src={post.images[0]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          ) : (
            <Grid3X3 className="w-5 h-5 text-white/40" />
          )}
          <div className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[9px] text-white/70 bg-black/30 px-1 rounded">
            <MessageCircle className="w-2.5 h-2.5" />
            {formatNumber(post.commentsCount)}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function UserClipsGrid() {
  const clipColors = [
    'from-rose-500/40 to-red-600/40',
    'from-violet-500/40 to-purple-600/40',
    'from-amber-500/40 to-yellow-600/40',
    'from-emerald-500/40 to-green-600/40',
    'from-sky-500/40 to-cyan-600/40',
  ]

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {clipColors.map((color, i) => (
        <motion.div
          key={`user-clip-${i}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`aspect-[3/4] rounded-lg bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
        >
          <div className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
          <div className="absolute bottom-1 left-1 text-[9px] text-white/70 bg-black/30 px-1 rounded">
            0:{15 + i * 8}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function UserAboutSection({ user }: { user: User }) {
  return (
    <div className="space-y-4">
      {/* Bio */}
      <div>
        <h3 className="text-sm font-semibold mb-1">О себе</h3>
        <p className="text-sm text-muted-foreground">{user.bio}</p>
      </div>

      {/* Interests */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Интересы</h3>
        <div className="flex flex-wrap gap-1.5">
          {user.interests.length > 0 ? (
            user.interests.map((interest, i) => (
              <span
                key={`user-interest-${i}-${interest}`}
                className="px-2.5 py-1 rounded-full text-xs bg-[#6C5CE7]/10 text-[#6C5CE7] font-medium"
              >
                {interest}
              </span>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">Интересы не указаны</span>
          )}
        </div>
      </div>

      {/* Badges */}
      {user.badges.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-2">Достижения</h3>
          <div className="flex flex-wrap gap-1.5">
            {user.badges.map((badge, i) => (
              <span
                key={`user-badge-${i}-${badge}`}
                className="px-2.5 py-1 rounded-full text-xs bg-muted text-muted-foreground font-medium"
              >
                {badge === 'early_adopter' && '🚀 Ранний'}
                {badge === 'content_creator' && '✏️ Креатор'}
                {badge === 'beacon_pioneer' && '📡 Маяк'}
                {badge === 'top_clips' && '🎬 Клипы'}
                {badge === 'audio_star' && '🎵 Звезда'}
                {badge === 'community_leader' && '👑 Лидер'}
                {badge === 'task_master' && '🎯 Задания'}
                {badge === 'geo_explorer' && '🗺️ Исследователь'}
                {badge === 'legend' && '⭐ Легенда'}
                {badge === 'shop_owner' && '🏪 Магазин'}
                {badge === 'duel_winner' && '⚔️ Дуэлянт'}
                {!['early_adopter', 'content_creator', 'beacon_pioneer', 'top_clips', 'audio_star', 'community_leader', 'task_master', 'geo_explorer', 'legend', 'shop_owner', 'duel_winner'].includes(badge) && badge}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Location hint */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin className="size-3.5" />
        <span>Местоположение из профиля</span>
      </div>
    </div>
  )
}
