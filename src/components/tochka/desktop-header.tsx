'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, X } from 'lucide-react'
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

const feedFilters: { id: FeedFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'posts', label: 'Посты' },
  { id: 'clips', label: 'Клипы' },
  { id: 'video', label: 'Видео' },
  { id: 'audio', label: 'Аудио' },
  { id: 'subscriptions', label: 'Подписки' },
  { id: 'district', label: 'Район' },
]

export function DesktopHeader() {
  const {
    currentUser,
    feedFilter,
    setFeedFilter,
    searchOpen,
    setSearchOpen,
    unreadNotifications,
    setNotificationsOpen,
    setActiveTab,
  } = useAppStore()

  const [searchQuery, setSearchQuery] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentFilter = feedFilters.find((f) => f.id === feedFilter) || feedFilters[0]

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-30 flex items-center justify-between px-6 h-14 bg-card/80 backdrop-blur-md border-b border-border transition-all duration-300',
        isScrolled && 'shadow-sm'
      )}
    >
      {/* Left: Feed filter tabs */}
      <div className="flex items-center gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-accent/60 transition-colors">
              <span className="font-semibold text-sm text-foreground">{currentFilter.label}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-muted-foreground">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Фильтр ленты
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {feedFilters.map((filter) => (
              <DropdownMenuItem
                key={filter.id}
                onClick={() => {
                  setFeedFilter(filter.id)
                  setActiveTab('home')
                }}
                className={cn(
                  'cursor-pointer',
                  feedFilter === filter.id && 'text-primary font-medium'
                )}
              >
                {filter.label}
                {feedFilter === filter.id && (
                  <span className="ml-auto size-2 rounded-full bg-primary" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Center: Search bar */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative flex items-center">
          <Search className="absolute left-3 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchOpen(true)}
            placeholder="Поиск в Точке..."
            className="h-9 pl-10 pr-8 text-sm rounded-xl bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              className="absolute right-3 size-4 rounded-full bg-muted-foreground/20 flex items-center justify-center"
              onClick={() => setSearchQuery('')}
            >
              <X className="size-2.5 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Right: Notifications + Avatar */}
      <div className="flex items-center gap-2">
        {/* Notifications bell */}
        <button
          onClick={() => setNotificationsOpen(true)}
          className="relative p-2 rounded-lg hover:bg-accent/60 transition-colors"
          aria-label="Уведомления"
        >
          <Bell className="size-5 text-muted-foreground" />
          {unreadNotifications > 0 && (
            <motion.span
              className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              {unreadNotifications > 99 ? '99+' : unreadNotifications}
            </motion.span>
          )}
        </button>

        {/* User avatar — opens profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-accent/60 transition-colors"
        >
          <Avatar className="size-8 border border-border">
            <AvatarImage src={currentUser?.avatar} alt={currentUser?.name ?? 'Пользователь'} />
            <AvatarFallback className="text-xs font-semibold">
              {currentUser?.name?.slice(0, 2).toUpperCase() ?? '?'}
            </AvatarFallback>
          </Avatar>
        </button>
      </div>
    </header>
  )
}
