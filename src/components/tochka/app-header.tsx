'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, LayoutGrid, FileText, Video, Music, Users, MapPin, TrendingUp, Gift, X, Compass } from 'lucide-react'
import { useAppStore, type FeedFilter } from '@/stores/app-store'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const feedFilters: { id: FeedFilter; label: string; icon: React.ElementType }[] = [
  { id: 'all', label: 'Все', icon: LayoutGrid },
  { id: 'posts', label: 'Посты', icon: FileText },
  { id: 'clips', label: 'Клипы', icon: Video },
  { id: 'video', label: 'Видео', icon: Video },
  { id: 'audio', label: 'Аудио', icon: Music },
  { id: 'subscriptions', label: 'Подписки', icon: Users },
  { id: 'district', label: 'Район', icon: MapPin },
]

function FilterIconDisplay ({ icon, className }: { icon: React.ElementType; className?: string }) {
  const Icon = icon
  return <Icon className={className} />
}

export function AppHeader() {
  const {
    currentUser,
    toggleSideMenu,
    feedFilter,
    setFeedFilter,
    searchOpen,
    setSearchOpen,
    unreadNotifications,
    setNotificationsOpen,
    setTrendingOpen,
    setCheckinOpen,
    setDiscoverOpen,
  } = useAppStore()

  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!currentUser) return null

  const currentFilter = feedFilters.find((f) => f.id === feedFilter) || feedFilters[0]
  const currentFilterLabel = currentFilter.label
  const currentFilterIcon = currentFilter.icon

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-30 flex items-center justify-between px-4 h-12 frosted-header header-border-gradient transition-all duration-300',
        isScrolled && 'header-scrolled'
      )}
    >
      {/* Left: Avatar with beacon indicator */}
      <button
        onClick={toggleSideMenu}
        className="flex items-center press-scale"
        aria-label="Открыть меню"
      >
        <div className="relative">
          <Avatar className="size-8 cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-primary/20">
            <AvatarImage src={currentUser?.avatar ?? ''} alt={currentUser?.name ?? ''} />
            <AvatarFallback className="text-xs">
              {(currentUser?.name ?? '?').slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {/* Beacon indicator - green dot when beacon is active */}
          {currentUser?.isBeaconActive && (
            <div className="beacon-dot" />
          )}
        </div>
      </button>

      {/* Center: Feed Filter Dropdown or Search */}
      <AnimatePresence mode="wait">
        {searchOpen ? (
          <motion.div
            key="search-bar"
            initial={{ opacity: 0, width: 0, scaleX: 0 }}
            animate={{ opacity: 1, width: 'auto', scaleX: 1 }}
            exit={{ opacity: 0, width: 0, scaleX: 0 }}
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex-1 max-w-[200px] mx-2 search-bar-animated"
          >
            <div className="relative flex items-center">
              <Search className="absolute left-2.5 size-3.5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск..."
                className="h-8 pl-8 pr-8 text-sm rounded-full bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary/30"
                autoFocus
              />
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute right-2 size-4 rounded-full bg-muted-foreground/20 flex items-center justify-center"
                  onClick={() => setSearchQuery('')}
                >
                  <X className="size-2.5 text-muted-foreground" />
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="filter-dropdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-accent/70 transition-all press-scale">
                  <FilterIconDisplay icon={currentFilterIcon} className="size-3.5 text-primary" />
                  <span className="font-semibold text-sm">{currentFilterLabel}</span>
                  <ChevronDown className="size-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Фильтр ленты
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {feedFilters.map((filter) => (
                  <DropdownMenuItem
                    key={filter.id}
                    onClick={() => setFeedFilter(filter.id)}
                    className={cn(
                      'cursor-pointer gap-2',
                      feedFilter === filter.id && 'text-primary font-medium'
                    )}
                  >
                    <FilterIconDisplay icon={filter.icon} className="size-4 text-muted-foreground" />
                    {filter.label}
                    {feedFilter === filter.id && (
                      <span className="ml-auto size-2 rounded-full bg-primary" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right: Discover + Trending + Daily Reward + Search + Notifications */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => setDiscoverOpen(true)}
          className="p-2 rounded-full hover:bg-accent/70 transition-all press-scale"
          aria-label="Обзор"
        >
          <Compass className="size-4.5 text-primary" />
        </button>
        <button
          onClick={() => setTrendingOpen(true)}
          className="p-2 rounded-full hover:bg-accent/70 transition-all press-scale"
          aria-label="Актуальное"
        >
          <TrendingUp className="size-4.5 text-[#6C5CE7]" />
        </button>
        <button
          onClick={() => setCheckinOpen(true)}
          className="p-2 rounded-full hover:bg-accent/70 transition-all press-scale relative"
          aria-label="Награда"
        >
          <Gift className="size-4.5 text-amber-500" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        </button>
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className={cn(
            'p-2 rounded-full transition-all press-scale group',
            searchOpen ? 'bg-primary/10 text-primary' : 'hover:bg-accent/70'
          )}
          aria-label="Поиск"
        >
          <motion.div
            animate={{ rotate: searchOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Search className={cn('size-4.5 transition-colors', searchOpen ? 'text-primary' : 'group-hover:text-primary')} />
          </motion.div>
        </button>
        <button
          onClick={() => setNotificationsOpen(true)}
          className="relative p-2 rounded-full hover:bg-accent/70 transition-all press-scale ring-1 ring-transparent hover:ring-primary/10"
          aria-label="Уведомления"
        >
          <Bell className="size-4.5" />
          {unreadNotifications > 0 && (
            <motion.span
              className="notification-badge-enhanced"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              {unreadNotifications > 99 ? '99+' : unreadNotifications}
              <motion.div
                className="absolute inset-0 rounded-full bg-red-500/40"
                animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.span>
          )}
        </button>
      </div>
    </header>
  )
}
