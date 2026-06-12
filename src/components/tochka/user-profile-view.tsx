'use client'

import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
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
  Check,
  Calendar,
  Link as LinkIcon,
  Heart,
  Eye,
  ChevronRight,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { users, posts, type User } from '@/lib/mock-data'
import {
  cn,
  formatNumber,
  getKodexLevelProgress,
  getKodexLevelColor,
  getKodexLevelName,
  formatRelativeTime,
} from '@/lib/utils-tochka'
import { KodexBadge } from '@/components/tochka/kodex-badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

const PROFILE_TABS = ['Посты', 'Клипы', 'О себе'] as const
type ProfileTab = (typeof PROFILE_TABS)[number]

// Mock current user interests for mutual interest calculation
const CURRENT_USER_INTERESTS = ['фото', 'технологии', 'музыка', 'путешествия', 'книги']

// Mock mutual friends
const MUTUAL_FRIENDS = [
  { id: 'mf-1', name: 'Алексей', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей' },
  { id: 'mf-2', name: 'Мария', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария' },
  { id: 'mf-3', name: 'Дмитрий', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий' },
  { id: 'mf-4', name: 'Елена', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена' },
]

// Confetti particle component
function ConfettiBurst({ active }: { active: boolean }) {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 160 - 80,
      y: -(Math.random() * 120 + 40),
      rotation: Math.random() * 720 - 360,
      scale: Math.random() * 0.6 + 0.4,
      color: ['#6C5CE7', '#F1C40F', '#2ECC71', '#E74C3C', '#9B59B6', '#FF6B6B'][i % 6],
      delay: Math.random() * 0.15,
    }))
  }, [])

  return (
    <AnimatePresence>
      {active && (
        <div className="absolute inset-0 pointer-events-none overflow-visible z-10">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute left-1/2 top-1/2 rounded-full"
              style={{
                width: 6 * p.scale,
                height: 6 * p.scale,
                backgroundColor: p.color,
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: 0,
                scale: p.scale,
                rotate: p.rotation,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.7 + Math.random() * 0.3,
                delay: p.delay,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}

// Animated gradient cover component
function AnimatedCover({ level, onScroll }: { level: number; onScroll?: (y: number) => void }) {
  const color = getKodexLevelColor(level)
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={scrollRef}
      className="h-[160px] w-full relative overflow-hidden"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${color}90, ${color}30, #6C5CE740)`,
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />
      {/* Animated mesh overlay */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(255,255,255,0.25) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 40%),
              radial-gradient(circle at 50% 80%, rgba(108,92,231,0.2) 0%, transparent 50%)
            `,
          }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      {/* Top fade for header overlap */}
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background/40 to-transparent" />
      {/* Bottom curve */}
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

export function UserProfileView() {
  const { userProfileOpen, setUserProfileOpen, viewingUserId, setViewingUserId } = useAppStore()
  const [activeTab, setActiveTab] = useState<string>('Посты')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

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
  const kodexColor = user ? getKodexLevelColor(user.kodexLevel) : '#6C5CE7'
  const kodexName = user ? getKodexLevelName(user.kodexLevel) : ''

  // Mutual interests calculation
  const mutualInterests = useMemo(() => {
    if (!user) return []
    return user.interests.filter((i) => CURRENT_USER_INTERESTS.includes(i))
  }, [user])

  const close = () => {
    setUserProfileOpen(false)
    setViewingUserId(null)
  }

  const handleClose = () => {
    setIsSubscribed(false)
    setShowConfetti(false)
    close()
  }

  const handleFollowToggle = useCallback(() => {
    if (!isSubscribed) {
      // Following — trigger confetti
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 900)
    }
    setIsSubscribed(!isSubscribed)
  }, [isSubscribed])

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
          {/* Header - transparent over cover */}
          <div className="absolute top-0 inset-x-0 z-20 flex items-center gap-3 px-4 h-14 shrink-0">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="p-2 rounded-full bg-black/30 backdrop-blur-md hover:bg-black/40 transition-colors"
            >
              <ArrowLeft className="size-5 text-white" />
            </motion.button>
            <h2 className="font-semibold text-base flex-1 truncate text-white drop-shadow-md">
              {user.name}
            </h2>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-black/30 backdrop-blur-md hover:bg-black/40 transition-colors"
            >
              <Share2 className="size-5 text-white" />
            </motion.button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="flex flex-col">
              {/* Animated Cover */}
              <AnimatedCover level={user.kodexLevel} />

              {/* Avatar - overlapping cover */}
              <div className="relative -mt-12 px-4">
                <div className="inline-block relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 20 }}
                    className="rounded-full p-[3px] bg-background inline-block"
                  >
                    <Avatar
                      className="w-[88px] h-[88px] border-[3px]"
                      style={{ borderColor: kodexColor }}
                    >
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback
                        className="text-2xl font-bold"
                        style={{
                          backgroundColor: `${kodexColor}15`,
                          color: kodexColor,
                        }}
                      >
                        {user.name[0]}
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                  {/* Online indicator */}
                  {user.isBeaconActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: 'spring' }}
                      className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-500 border-[3px] border-background"
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full bg-green-500"
                        animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Name & Username */}
              <motion.div
                className="px-4 pt-2 pb-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold">{user.name}</h1>
                  {user.kodexLevel >= 4 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4, type: 'spring' }}
                    >
                      <Sparkles className="w-5 h-5" style={{ color: kodexColor }} />
                    </motion.span>
                  )}
                </div>
                <p className="text-[15px] text-muted-foreground">@{user.username}</p>
              </motion.div>

              {/* Bio */}
              {user.bio && (
                <motion.div
                  className="px-4 pb-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <p className="text-sm text-muted-foreground leading-relaxed">{user.bio}</p>
                </motion.div>
              )}

              {/* Mutual Friends Section */}
              <motion.div
                className="px-4 pb-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <button className="flex items-center gap-2 group">
                  <div className="flex -space-x-2">
                    {MUTUAL_FRIENDS.slice(0, 4).map((friend, i) => (
                      <motion.div
                        key={`mutual-${friend.id}`}
                        initial={{ scale: 0, x: 10 }}
                        animate={{ scale: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.05, type: 'spring', stiffness: 300 }}
                        className="relative"
                      >
                        <Avatar className="w-7 h-7 border-2 border-background">
                          <AvatarImage src={friend.avatar} alt={friend.name} />
                          <AvatarFallback className="text-[8px] font-bold">
                            {friend.name[0]}
                          </AvatarFallback>
                        </Avatar>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">{MUTUAL_FRIENDS.length} общих друзей</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                className="px-4 pb-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <div className="flex gap-2">
                  {/* Follow/Unfollow Button with animation */}
                  <div className="relative flex-1">
                    <ConfettiBurst active={showConfetti} />
                    <motion.div
                      layout
                      transition={{ layout: { type: 'spring', stiffness: 400, damping: 30 } }}
                    >
                      <Button
                        variant={isSubscribed ? 'outline' : 'default'}
                        size="sm"
                        className={cn(
                          'w-full h-10 text-sm font-semibold transition-all duration-300',
                          !isSubscribed &&
                            'bg-gradient-to-r from-[#6C5CE7] to-[#a29bfe] hover:from-[#6C5CE7]/90 hover:to-[#a29bfe]/90 shadow-md shadow-[#6C5CE7]/25',
                          isSubscribed && 'border-[#6C5CE7]/30 text-[#6C5CE7]'
                        )}
                        onClick={handleFollowToggle}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isSubscribed ? (
                            <motion.span
                              key="subscribed"
                              initial={{ opacity: 0, scale: 0.8, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.8, y: -5 }}
                              transition={{ duration: 0.2 }}
                              className="flex items-center gap-1.5"
                            >
                              <motion.div
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.05 }}
                              >
                                <Check className="w-4 h-4" />
                              </motion.div>
                              Подписка
                            </motion.span>
                          ) : (
                            <motion.span
                              key="not-subscribed"
                              initial={{ opacity: 0, scale: 0.8, y: 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.8, y: -5 }}
                              transition={{ duration: 0.2 }}
                              className="flex items-center gap-1.5"
                            >
                              <UserPlus className="w-4 h-4" />
                              Подписаться
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </Button>
                    </motion.div>
                  </div>

                  {/* Message Button */}
                  <motion.div whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-10 px-4 text-sm font-semibold border-[#6C5CE7]/30 text-[#6C5CE7] hover:bg-[#6C5CE7]/10"
                    >
                      <MessageCircle className="w-4 h-4 mr-1.5" />
                      Написать
                    </Button>
                  </motion.div>

                  {/* Phone Button */}
                  <motion.div whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-10 px-3 text-sm"
                    >
                      <Phone className="w-4 h-4" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                className="px-4 pb-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="grid grid-cols-3 gap-1 bg-muted/30 rounded-2xl p-1">
                  {[
                    { value: user.followers, label: 'Подписчики' },
                    { value: user.following, label: 'Подписки' },
                    { value: user.kodexPoints, label: 'Очки' },
                  ].map((stat, i) => (
                    <motion.button
                      key={`stat-${stat.label}`}
                      className="flex flex-col items-center p-3 rounded-xl hover:bg-muted/50 transition-colors"
                      whileTap={{ scale: 0.97 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 + i * 0.05 }}
                    >
                      <span className="text-lg font-bold">{formatNumber(stat.value)}</span>
                      <span className="text-[10px] text-muted-foreground leading-tight text-center">
                        {stat.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Kodex Level Card */}
              <motion.div
                className="px-4 pb-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div
                  className="rounded-2xl p-4 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${kodexColor}15, ${kodexColor}08)`,
                    border: `1px solid ${kodexColor}25`,
                  }}
                >
                  {/* Shimmer on card */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `linear-gradient(105deg, transparent 30%, ${kodexColor}10 50%, transparent 70%)`,
                      backgroundSize: '200% 100%',
                    }}
                    animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${kodexColor}20` }}
                        >
                          <Zap className="w-5 h-5" style={{ color: kodexColor }} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">Кодекс</p>
                          <p className="text-xs text-muted-foreground">Уровень {user.kodexLevel}</p>
                        </div>
                      </div>
                      <KodexBadge level={user.kodexLevel} size="sm" />
                    </div>

                    {/* Progress bar */}
                    {kodexProgress && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium" style={{ color: kodexColor }}>
                            {kodexName}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {user.kodexPoints.toLocaleString('ru-RU')} / {kodexProgress.next.toLocaleString('ru-RU')} очков
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: `${kodexColor}15` }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: kodexColor }}
                            initial={{ width: 0 }}
                            animate={{ width: `${kodexProgress.percentage}%` }}
                            transition={{ delay: 0.7, duration: 0.8, ease: 'easeOut' }}
                          />
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[10px] text-muted-foreground">
                            Ур. {user.kodexLevel}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            Ур. {user.kodexLevel + 1}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Beacon status */}
              {user.isBeaconActive && (
                <motion.div
                  className="px-4 pb-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 }}
                >
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/20">
                    <Radio className="size-4 text-[#6C5CE7]" />
                    <span className="text-xs font-medium text-[#6C5CE7]">Маяк активен</span>
                    <span className="size-2 rounded-full bg-green-500 ml-auto">
                      <motion.span
                        className="absolute size-2 rounded-full bg-green-500"
                        animate={{ scale: [1, 2, 1], opacity: [0.7, 0, 0.7] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Interest Tags with Mutual Highlighting */}
              {user.interests.length > 0 && (
                <motion.div
                  className="px-4 pb-4"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Интересы
                    </span>
                    {mutualInterests.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7] font-medium">
                        {mutualInterests.length} совпадений
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {user.interests.map((interest, i) => {
                      const isMutual = mutualInterests.includes(interest)
                      return (
                        <motion.span
                          key={`interest-${i}-${interest}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.65 + i * 0.04, type: 'spring', stiffness: 300 }}
                          className={cn(
                            'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                            isMutual
                              ? 'bg-[#6C5CE7]/15 text-[#6C5CE7] border border-[#6C5CE7]/30'
                              : 'bg-muted/60 text-muted-foreground border border-transparent'
                          )}
                        >
                          {isMutual && '✓ '}{interest}
                        </motion.span>
                      )
                    })}
                  </div>
                </motion.div>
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
                        <UserAboutSection user={user} mutualInterests={mutualInterests} />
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
      <motion.div
        className="text-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Grid3X3 className="size-12 mx-auto text-muted-foreground/20 mb-3" />
        </motion.div>
        <p className="text-sm text-muted-foreground font-medium">Пока нет постов</p>
        <p className="text-xs text-muted-foreground/60 mt-1">Здесь появятся публикации</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {userPosts.map((post, i) => (
        <motion.div
          key={`user-post-${post.id}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 300 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            'rounded-xl flex items-center justify-center cursor-pointer relative overflow-hidden group',
            post.images.length > 0
              ? 'bg-muted aspect-[4/3]'
              : `bg-gradient-to-br ${postColors[i % postColors.length]} aspect-[4/3]`
          )}
        >
          {post.images.length > 0 ? (
            <img
              src={post.images[0]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                ;(e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          ) : (
            <div className="text-center p-3">
              <p className="text-xs text-white/70 line-clamp-3 font-medium">{post.text.slice(0, 60)}...</p>
            </div>
          )}
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
          {/* Stats overlay */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-2 pt-6">
            <div className="flex items-center gap-2 text-[10px] text-white/90">
              <span className="flex items-center gap-0.5">
                <Heart className="w-3 h-3" />
                {formatNumber(post.reactions.heart + post.reactions.fire)}
              </span>
              <span className="flex items-center gap-0.5">
                <MessageCircle className="w-3 h-3" />
                {formatNumber(post.commentsCount)}
              </span>
            </div>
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
    <div className="grid grid-cols-2 gap-2">
      {clipColors.map((color, i) => (
        <motion.div
          key={`user-clip-${i}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.06, type: 'spring', stiffness: 300 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden group`}
        >
          {/* Play button */}
          <motion.div
            className="w-12 h-12 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm group-hover:bg-black/50 transition-colors"
            whileHover={{ scale: 1.1 }}
          >
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </motion.div>
          {/* Duration */}
          <div className="absolute bottom-2 left-2 text-[10px] text-white/80 bg-black/30 px-1.5 py-0.5 rounded-md backdrop-blur-sm font-medium">
            0:{15 + i * 8}
          </div>
          {/* Views */}
          <div className="absolute bottom-2 right-2 flex items-center gap-0.5 text-[10px] text-white/80 bg-black/30 px-1.5 py-0.5 rounded-md backdrop-blur-sm">
            <Eye className="w-3 h-3" />
            {formatNumber((i + 1) * 234)}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function UserAboutSection({
  user,
  mutualInterests,
}: {
  user: User
  mutualInterests: string[]
}) {
  const kodexColor = getKodexLevelColor(user.kodexLevel)
  const kodexProgress = getKodexLevelProgress(user.kodexPoints)
  const kodexName = getKodexLevelName(user.kodexLevel)

  // Mock links for the user
  const mockLinks = [
    { label: 'Telegram', url: '@' + user.username },
    { label: 'YouTube', url: 'youtube.com/@' + user.username },
  ]

  // Mock member since date
  const memberSince = 'Январь 2024'

  // Mock location extracted from bio
  const location = user.bio.includes('Москва')
    ? 'Москва, Россия'
    : user.bio.includes('СПб')
    ? 'Санкт-Петербург, Россия'
    : user.bio.includes('Казань')
    ? 'Казань, Россия'
    : user.bio.includes('Екатеринбург')
    ? 'Екатеринбург, Россия'
    : user.bio.includes('Краснодар')
    ? 'Краснодар, Россия'
    : user.bio.includes('Новосибирск')
    ? 'Новосибирск, Россия'
    : 'Россия'

  return (
    <div className="space-y-5">
      {/* Bio */}
      {user.bio && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            О себе
          </h3>
          <p className="text-sm leading-relaxed">{user.bio}</p>
        </motion.div>
      )}

      {/* Info rows */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        {/* Location */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-[#6C5CE7]" />
          </div>
          <div>
            <p className="text-sm font-medium">{location}</p>
            <p className="text-[11px] text-muted-foreground">Местоположение</p>
          </div>
        </div>

        {/* Member since */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center shrink-0">
            <Calendar className="w-4 h-4 text-[#6C5CE7]" />
          </div>
          <div>
            <p className="text-sm font-medium">{memberSince}</p>
            <p className="text-[11px] text-muted-foreground">Участник с</p>
          </div>
        </div>

        {/* Kodex level in about */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${kodexColor}15` }}
          >
            <Zap className="w-4 h-4" style={{ color: kodexColor }} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium" style={{ color: kodexColor }}>
                {kodexName}
              </p>
              <span className="text-[11px] text-muted-foreground">
                {user.kodexPoints.toLocaleString('ru-RU')} очков
              </span>
            </div>
            {kodexProgress && (
              <div className="mt-1.5 w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: `${kodexColor}15` }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: kodexColor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${kodexProgress.percentage}%` }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                />
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Интересы
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {user.interests.length > 0 ? (
            user.interests.map((interest, i) => {
              const isMutual = mutualInterests.includes(interest)
              return (
                <span
                  key={`about-interest-${i}-${interest}`}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium',
                    isMutual
                      ? 'bg-[#6C5CE7]/15 text-[#6C5CE7] border border-[#6C5CE7]/30'
                      : 'bg-muted/60 text-muted-foreground border border-transparent'
                  )}
                >
                  {isMutual && '✓ '}{interest}
                </span>
              )
            })
          ) : (
            <span className="text-xs text-muted-foreground">Интересы не указаны</span>
          )}
        </div>
      </motion.div>

      {/* Badges */}
      {user.badges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Достижения
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {user.badges.map((badge, i) => (
              <motion.span
                key={`user-badge-${i}-${badge}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.04 }}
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
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Links */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Ссылки
        </h3>
        <div className="space-y-2">
          {mockLinks.map((link, i) => (
            <div
              key={`link-${i}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center shrink-0">
                <LinkIcon className="w-4 h-4 text-[#6C5CE7]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{link.label}</p>
                <p className="text-[11px] text-muted-foreground truncate">{link.url}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
