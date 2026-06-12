'use client'

import { Search, Bell, ChevronDown, LayoutGrid, FileText, Video, Music, Users, MapPin, TrendingUp, Gift } from 'lucide-react'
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
  } = useAppStore()

  const currentFilter = feedFilters.find((f) => f.id === feedFilter) || feedFilters[0]
  const currentFilterLabel = currentFilter.label
  const currentFilterIcon = currentFilter.icon

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 frosted-header header-border-gradient">
      {/* Left: Avatar with beacon indicator */}
      <button
        onClick={toggleSideMenu}
        className="flex items-center press-scale"
        aria-label="Открыть меню"
      >
        <div className="relative">
          <Avatar className="size-8 cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-primary/20">
            <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
            <AvatarFallback className="text-xs">
              {currentUser.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {/* Beacon indicator - green dot when beacon is active */}
          {currentUser.isBeaconActive && (
            <div className="beacon-dot" />
          )}
        </div>
      </button>

      {/* Center: Feed Filter Dropdown */}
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

      {/* Right: Trending + Daily Reward + Search + Notifications */}
      <div className="flex items-center gap-0.5">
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
            'p-2 rounded-full transition-all press-scale',
            searchOpen ? 'bg-accent text-primary' : 'hover:bg-accent/70'
          )}
          aria-label="Поиск"
        >
          <Search className="size-4.5" />
        </button>
        <button
          onClick={() => setNotificationsOpen(true)}
          className="relative p-2 rounded-full hover:bg-accent/70 transition-all press-scale"
          aria-label="Уведомления"
        >
          <Bell className="size-4.5" />
          {unreadNotifications > 0 && (
            <span className="notification-badge notification-intense-pulse">
              {unreadNotifications > 99 ? '99+' : unreadNotifications}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
