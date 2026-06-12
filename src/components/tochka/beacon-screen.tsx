'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  MapPin,
  Users,
  Send,
  Plus,
  Radio,
  Filter,
  Sparkles,
  Lock,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { beaconUsers, type BeaconUser } from '@/lib/mock-data'
import { cn, formatNumber, getKodexLevelColor } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Activity types with icons and colors
// ============================================
const activityTypes = [
  { id: 'all', label: 'Все', icon: '✨', color: 'from-primary/20 to-primary/5' },
  { id: 'Спорт', label: 'Спорт', icon: '🏃', color: 'from-green-500/20 to-green-600/5' },
  { id: 'Настолки', label: 'Настолки', icon: '🎲', color: 'from-amber-500/20 to-amber-600/5' },
  { id: 'Прогулки', label: 'Прогулки', icon: '🚶', color: 'from-sky-500/20 to-sky-600/5' },
  { id: 'Кофе', label: 'Кофе', icon: '☕', color: 'from-orange-500/20 to-orange-600/5' },
  { id: 'Культура', label: 'Культура', icon: '🎭', color: 'from-fuchsia-500/20 to-fuchsia-600/5' },
  { id: 'Технологии', label: 'Технологии', icon: '💻', color: 'from-violet-500/20 to-violet-600/5' },
]

// ============================================
// Mock invitations data
// ============================================
const myInvitations = [
  { id: 'inv-1', title: 'Фотопрогулка по Арбату', time: 'Сегодня, 18:00', type: 'Прогулки', responses: 3, maxPeople: 8 },
  { id: 'inv-2', title: 'Кофе и дизайн', time: 'Завтра, 12:00', type: 'Кофе', responses: 5, maxPeople: 4 },
]

// ============================================
// Map Preview Component (CSS-based)
// ============================================
function MapPreview({ beaconUsersData }: { beaconUsersData: BeaconUser[] }) {
  // Generate pseudo-random positions based on user id
  const positions = beaconUsersData.slice(0, 7).map((user, i) => ({
    id: user.id,
    x: 15 + ((i * 37 + 13) % 70),
    y: 15 + ((i * 29 + 7) % 60),
    color: getKodexLevelColor(user.kodexLevel),
    isOnline: user.isOnline,
  }))

  return (
    <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-border">
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Roads */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-border" />
      <div className="absolute top-0 bottom-0 left-1/3 w-px bg-border" />
      <div className="absolute top-0 bottom-0 left-2/3 w-px bg-border" />

      {/* User position (center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-lg z-10 relative" />
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/30"
            animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Beacon dots */}
      {positions.map((pos) => (
        <motion.div
          key={pos.id}
          className="absolute z-10"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div
            className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: pos.color }}
          />
          {pos.isOnline && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: pos.color, opacity: 0.3 }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() }}
            />
          )}
        </motion.div>
      ))}

      {/* Label */}
      <div className="absolute bottom-2 left-3 flex items-center gap-1 text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
        <MapPin className="size-3" />
        {beaconUsersData.filter(u => u.isOnline).length} маяков рядом
      </div>
    </div>
  )
}

// ============================================
// Beacon User Card
// ============================================
function BeaconUserCard({ user, index }: { user: BeaconUser; index: number }) {
  const formatDistance = (m: number) => {
    if (m < 1000) return `${m}м`
    return `${(m / 1000).toFixed(1)} км`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-3 hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-3">
        {/* Avatar with green beacon indicator */}
        <div className="relative shrink-0">
          <Avatar className="size-12 border-2" style={{ borderColor: getKodexLevelColor(user.kodexLevel) }}>
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          {user.isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-500 border-2 border-background" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-sm truncate">{user.name}</h4>
            <Badge
              className="text-[9px] px-1.5 py-0 h-4"
              style={{ backgroundColor: getKodexLevelColor(user.kodexLevel), color: '#fff' }}
            >
              Ур.{user.kodexLevel}
            </Badge>
          </div>

          <div className="flex items-center gap-1 mt-0.5">
            <MapPin className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{formatDistance(user.distance)}</span>
            <span className="text-muted-foreground">•</span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
              {user.activityType}
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{user.message}</p>

          {/* Interest tags */}
          <div className="flex flex-wrap gap-1 mt-1.5">
            {user.interests.slice(0, 3).map((interest) => (
              <span
                key={interest}
                className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Invite button */}
        <Button
          size="sm"
          className="shrink-0 text-xs h-8 bg-primary hover:bg-primary/90 text-white"
          onClick={() => toast.success('Приглашение отправлено!', { description: `${user.name} получит уведомление` })}
        >
          <Send className="size-3 mr-1" />
          Позвать
        </Button>
      </div>
    </motion.div>
  )
}

// ============================================
// Main Beacon Screen
// ============================================
export function BeaconScreen() {
  const { beaconOpen, setBeaconOpen, currentUser, isMinor } = useAppStore()
  const [isBeaconActive, setIsBeaconActive] = useState(currentUser?.isBeaconActive ?? false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [showCreateInvitation, setShowCreateInvitation] = useState(false)

  const filteredUsers = activeFilter === 'all'
    ? beaconUsers
    : beaconUsers.filter(u => u.activityType === activeFilter)

  const activeBeaconCount = beaconUsers.filter(u => u.isOnline).length

  return (
    <AnimatePresence>
      {beaconOpen && (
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
                onClick={() => setBeaconOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Radio className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Маяк 2.0</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* Minor restriction notice */}
            {isMinor && (
              <div className="mx-4 mt-4 p-3 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-2">
                <Lock className="size-4 text-destructive shrink-0" />
                <div>
                  <p className="text-xs font-medium text-destructive">Функция недоступна</p>
                  <p className="text-[11px] text-muted-foreground">Маяк и гео-истории недоступны до 18 лет</p>
                </div>
              </div>
            )}
            {/* Beacon Toggle Card */}
            <div className="p-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  'rounded-2xl border p-4 transition-all duration-300',
                  isBeaconActive
                    ? 'bg-gradient-to-br from-green-500/10 via-green-500/5 to-transparent border-green-500/30'
                    : 'bg-gradient-to-br from-muted/50 to-transparent border-border'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
                      isBeaconActive ? 'bg-green-500/20' : 'bg-muted'
                    )}>
                      <Radio className={cn('size-6', isBeaconActive ? 'text-green-500' : 'text-muted-foreground')} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">
                        {isBeaconActive ? 'Маяк активен' : 'Маяк выключен'}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {isBeaconActive
                          ? `Вас видят ${activeBeaconCount} человек рядом`
                          : 'Включите, чтобы вас нашли поблизости'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsBeaconActive(!isBeaconActive)
                      toast.success(isBeaconActive ? 'Маяк выключен' : 'Маяк активирован!', {
                        description: isBeaconActive ? 'Теперь вас не видно поблизости' : 'Люди рядом увидят вас'
                      })
                    }}
                    className={cn(
                      'relative w-14 h-8 rounded-full transition-colors duration-300',
                      isBeaconActive ? 'bg-green-500' : 'bg-muted'
                    )}
                  >
                    <motion.div
                      className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-md"
                      animate={{ left: isBeaconActive ? '30px' : '4px' }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {isBeaconActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 flex items-center gap-2"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-green-600 bg-green-500/10 px-2 py-1 rounded-full">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      Онлайн
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3" />
                      Активностей рядом: {activeBeaconCount}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Map Preview */}
            <div className="px-4 mb-4">
              <MapPreview beaconUsersData={beaconUsers} />
            </div>

            {/* Activity Type Filter */}
            <div className="px-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Filter className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Тип активности</span>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {activityTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setActiveFilter(type.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border',
                      activeFilter === type.id
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-card border-border text-muted-foreground hover:border-primary/30'
                    )}
                  >
                    <span>{type.icon}</span>
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Nearby Beacons */}
            <div className="px-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Рядом с вами</h3>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    {filteredUsers.length}
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                {filteredUsers.map((user, idx) => (
                  <BeaconUserCard key={user.id} user={user} index={idx} />
                ))}
              </div>
            </div>

            {/* My Invitations Section */}
            <div className="px-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  <h3 className="font-bold text-sm">Мои предложения</h3>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setShowCreateInvitation(true)}
                >
                  <Plus className="size-3 mr-1" />
                  Создать
                </Button>
              </div>

              {myInvitations.map((inv, idx) => (
                <motion.div
                  key={inv.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-3 mb-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm">{inv.title}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">{inv.time}</span>
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                          {inv.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Users className="size-3 text-primary" />
                        <span className="text-xs font-medium">{inv.responses}/{inv.maxPeople}</span>
                      </div>
                      <div className="w-16 h-1.5 bg-muted rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${(inv.responses / inv.maxPeople) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Create Invitation Modal */}
            <AnimatePresence>
              {showCreateInvitation && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center"
                  onClick={() => setShowCreateInvitation(false)}
                >
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="w-full max-w-lg bg-background rounded-t-2xl p-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-4">Создать предложение</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Что планируете?</label>
                        <input
                          type="text"
                          placeholder="Например: Прогулка по парку"
                          className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium mb-1 block">Тип активности</label>
                        <div className="flex gap-2 flex-wrap">
                          {activityTypes.filter(a => a.id !== 'all').map((type) => (
                            <button
                              key={type.id}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border border-border hover:border-primary/30 transition-colors"
                            >
                              <span>{type.icon}</span>
                              {type.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-sm font-medium mb-1 block">Когда?</label>
                          <input
                            type="text"
                            placeholder="Сегодня, 18:00"
                            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1 block">Максимум людей</label>
                          <input
                            type="number"
                            placeholder="8"
                            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>
                      </div>

                      <Button
                        className="w-full bg-primary hover:bg-primary/90 text-white"
                        onClick={() => {
                          setShowCreateInvitation(false)
                          toast.success('Предложение создано!', { description: 'Люди рядом увидят вашу активность' })
                        }}
                      >
                        <Sparkles className="size-4 mr-2" />
                        Опубликовать
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
