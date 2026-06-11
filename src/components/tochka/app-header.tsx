'use client'

import { Search, Bell, ChevronDown } from 'lucide-react'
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
  } = useAppStore()

  const currentFilterLabel = feedFilters.find((f) => f.id === feedFilter)?.label || 'Все'

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-background/80 backdrop-blur-lg border-b border-border">
      {/* Left: Avatar */}
      <button
        onClick={toggleSideMenu}
        className="flex items-center"
        aria-label="Открыть меню"
      >
        <Avatar className="size-8 cursor-pointer hover:opacity-80 transition-opacity">
          <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
          <AvatarFallback className="text-xs">
            {currentUser.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </button>

      {/* Center: Feed Filter Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-accent transition-colors">
            <span className="font-semibold text-sm">{currentFilterLabel}</span>
            <ChevronDown className="size-4 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="w-40">
          <DropdownMenuLabel className="text-xs text-muted-foreground">
            Фильтр ленты
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {feedFilters.map((filter) => (
            <DropdownMenuItem
              key={filter.id}
              onClick={() => setFeedFilter(filter.id)}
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

      {/* Right: Search + Notifications */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="p-2 rounded-full hover:bg-accent transition-colors"
          aria-label="Поиск"
        >
          <Search className="size-5 text-foreground" />
        </button>
        <button
          onClick={() => setNotificationsOpen(true)}
          className="relative p-2 rounded-full hover:bg-accent transition-colors"
          aria-label="Уведомления"
        >
          <Bell className="size-5 text-foreground" />
          {unreadNotifications > 0 && (
            <span className="notification-badge">
              {unreadNotifications > 99 ? '99+' : unreadNotifications}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
