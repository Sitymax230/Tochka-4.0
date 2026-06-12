'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Video,
  Headphones,
  MessageCircle,
  MapIcon,
  Gamepad2,
  Briefcase,
  ShoppingCart,
  Crown,
  Wallet,
  Heart,
  MapPin,
  Users,
  GraduationCap,
  Calendar,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
  Radio,
  Trophy,
} from 'lucide-react'
import { useAppStore, type ActiveTab } from '@/stores/app-store'
import { cn } from '@/lib/utils'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

// --------------------------------------------
// Navigation item type
// --------------------------------------------

type NavAction =
  | { type: 'tab'; tab: ActiveTab; feedFilter?: string }
  | { type: 'overlay'; setter: string }

interface NavItem {
  id: string
  label: string
  emoji: string
  icon: React.ElementType
  group: 'main' | 'social' | 'business' | 'profile' | 'system'
  action: NavAction
}

const navItems: NavItem[] = [
  // Main
  { id: 'home', label: 'Главная', emoji: '🏠', icon: Home, group: 'main', action: { type: 'tab', tab: 'home', feedFilter: 'all' } },
  { id: 'video', label: 'Видео', emoji: '📹', icon: Video, group: 'main', action: { type: 'tab', tab: 'home', feedFilter: 'video' } },
  { id: 'audio', label: 'Аудио', emoji: '🎧', icon: Headphones, group: 'main', action: { type: 'tab', tab: 'home', feedFilter: 'audio' } },
  { id: 'messages', label: 'Мессенджер', emoji: '💬', icon: MessageCircle, group: 'main', action: { type: 'tab', tab: 'messages' } },
  { id: 'map', label: 'Карта', emoji: '🗺️', icon: MapIcon, group: 'main', action: { type: 'tab', tab: 'map' } },

  // Social
  { id: 'rooms', label: 'Комнаты', emoji: '🎮', icon: Radio, group: 'social', action: { type: 'overlay', setter: 'roomsOpen' } },
  { id: 'communities', label: 'Сообщества', emoji: '👥', icon: Users, group: 'social', action: { type: 'overlay', setter: 'communitiesOpen' } },
  { id: 'events', label: 'События', emoji: '📅', icon: Calendar, group: 'social', action: { type: 'overlay', setter: 'eventsOpen' } },
  { id: 'beacon', label: 'Маяк', emoji: '🗺️', icon: MapPin, group: 'social', action: { type: 'overlay', setter: 'beaconOpen' } },

  // Business
  { id: 'business', label: 'Бизнес', emoji: '🏢', icon: Briefcase, group: 'business', action: { type: 'overlay', setter: 'businessOpen' } },
  { id: 'shop', label: 'Магазин', emoji: '🛒', icon: ShoppingCart, group: 'business', action: { type: 'overlay', setter: 'shopOpen' } },
  { id: 'wallet', label: 'Кошелёк', emoji: '💰', icon: Wallet, group: 'business', action: { type: 'overlay', setter: 'walletOpen' } },
  { id: 'volunteer', label: 'Волонтёрство', emoji: '🤝', icon: Heart, group: 'business', action: { type: 'overlay', setter: 'volunteerOpen' } },
  { id: 'mentorship', label: 'Наставничество', emoji: '🎓', icon: GraduationCap, group: 'business', action: { type: 'overlay', setter: 'mentorshipOpen' } },

  // Profile
  { id: 'kodex', label: 'Кодекс', emoji: '👑', icon: Trophy, group: 'profile', action: { type: 'overlay', setter: 'kodexOpen' } },
  { id: 'game-center', label: 'Игровой центр', emoji: '🎮', icon: Gamepad2, group: 'profile', action: { type: 'overlay', setter: 'gameCenterOpen' } },
  { id: 'ai-assistant', label: 'ИИ-помощник', emoji: '🤖', icon: Bot, group: 'profile', action: { type: 'overlay', setter: 'aiAssistantOpen' } },

  // System
  { id: 'settings', label: 'Настройки', emoji: '⚙️', icon: Settings, group: 'system', action: { type: 'overlay', setter: 'settingsOpen' } },
]

const groupLabels: Record<string, string> = {
  main: 'Основное',
  social: 'Социальное',
  business: 'Бизнес',
  profile: 'Профиль',
  system: '',
}

const groupOrder = ['main', 'social', 'business', 'profile', 'system']

// --------------------------------------------
// Sidebar nav item button
// --------------------------------------------

function SidebarNavItem({
  item,
  isActive,
  collapsed,
  onClick,
}: {
  item: NavItem
  isActive: boolean
  collapsed: boolean
  onClick: () => void
}) {
  const iconEl = (
    <motion.div
      className={cn(
        'flex items-center gap-3 h-10 rounded-lg cursor-pointer transition-colors duration-150',
        collapsed ? 'justify-center w-10 mx-auto' : 'pl-4 pr-3 w-full',
        isActive
          ? 'bg-[rgba(108,92,231,0.1)] text-primary'
          : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
      )}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      <item.icon className="size-5 shrink-0" />
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            className="text-[14px] font-medium whitespace-nowrap overflow-hidden"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )

  if (collapsed) {
    return (
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>{iconEl}</TooltipTrigger>
        <TooltipContent side="right" sideOffset={8} className="text-sm font-medium">
          {item.emoji} {item.label}
        </TooltipContent>
      </Tooltip>
    )
  }

  return iconEl
}

// --------------------------------------------
// Main DesktopSidebar component
// --------------------------------------------

export function DesktopSidebar() {
  const store = useAppStore()

  // Responsive: auto-collapse on md (768-1024px), allow toggle on lg+ (>=1024px)
  const [isMedium, setIsMedium] = useState(false)

  useEffect(() => {
    function checkSize() {
      const w = window.innerWidth
      setIsMedium(w >= 768 && w < 1024)
    }
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [])

  // On medium screens, always show collapsed; on lg+ use store value
  const collapsed = isMedium || store.desktopSidebarCollapsed

  // Figure out which nav item is "active"
  const { feedFilter, activeTab } = store

  const getIsActive = (item: NavItem): boolean => {
    if (item.action.type === 'tab') {
      if (item.action.tab === 'home' && activeTab === 'home') {
        return item.action.feedFilter === feedFilter || (!item.action.feedFilter && feedFilter === 'all')
      }
      if (item.action.tab === 'messages' && activeTab === 'messages') return true
      if (item.action.tab === 'map' && activeTab === 'map') return true
      if (item.action.tab === 'profile' && activeTab === 'profile') return true
    }
    // Overlay items — check if the corresponding overlay is open
    if (item.action.type === 'overlay') {
      const key = item.action.setter as keyof typeof store
      return store[key] === true
    }
    return false
  }

  const handleNavClick = (item: NavItem) => {
    if (item.action.type === 'tab') {
      store.setActiveTab(item.action.tab)
      if (item.action.feedFilter) {
        store.setFeedFilter(item.action.feedFilter as 'all' | 'posts' | 'clips' | 'video' | 'audio' | 'subscriptions' | 'district')
      } else if (item.action.tab === 'home') {
        store.setFeedFilter('all')
      }
      if (item.action.tab !== 'messages') {
        store.setActiveChatId(null)
      }
    } else if (item.action.type === 'overlay') {
      const setterName = item.action.setter as keyof typeof store
      const currentVal = store[setterName]
      // Toggle: if already open, close; otherwise open
      if (typeof currentVal === 'boolean') {
        const setter = store[`set${setterName.charAt(0).toUpperCase()}${setterName.slice(1)}`] as ((v: boolean) => void) | undefined
        if (setter) {
          setter(!currentVal)
        }
      }
    }
  }

  // Group nav items for dividers
  const groups = useMemo(() => {
    const groupMap = new globalThis.Map<string, NavItem[]>()
    for (const item of navItems) {
      if (!groupMap.has(item.group)) groupMap.set(item.group, [])
      groupMap.get(item.group)!.push(item)
    }
    return groupMap
  }, [])

  return (
    <TooltipProvider>
      <motion.aside
        className={cn(
          'hidden md:flex flex-col h-screen bg-card border-r border-border shrink-0 relative z-40',
          'shadow-sm'
        )}
        animate={{
          width: collapsed ? 72 : 240,
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        {/* ---- Top: Logo + Hamburger ---- */}
        <div
          className={cn(
            'flex items-center h-14 shrink-0 border-b border-border',
            collapsed ? 'justify-center' : 'px-4 gap-3'
          )}
        >
          {/* Logo icon */}
          <div className="flex items-center justify-center size-8 rounded-lg bg-primary/10 shrink-0">
            <span className="text-lg font-black text-primary select-none">Т</span>
          </div>

          {/* Logo text */}
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                className="text-lg font-bold tochka-gradient-text whitespace-nowrap overflow-hidden"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
              >
                Точка
              </motion.span>
            )}
          </AnimatePresence>

          {/* Collapse toggle button (only on lg+) */}
          <AnimatePresence>
            {!collapsed && !isMedium && (
              <motion.button
                className="ml-auto p-1.5 rounded-md hover:bg-accent/60 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                onClick={() => store.setDesktopSidebarCollapsed(true)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                aria-label="Свернуть панель"
              >
                <ChevronLeft className="size-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ---- Navigation items ---- */}
        <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-1 scrollbar-thin">
          {groupOrder.map((groupKey, gi) => {
            const items = groups.get(groupKey)
            if (!items) return null
            return (
              <div key={groupKey}>
                {gi > 0 && <Separator className="my-2 mx-2" />}
                {/* Group label (only shown when not collapsed) */}
                {!collapsed && groupLabels[groupKey] && (
                  <p className="px-4 pt-1 pb-0.5 text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider">
                    {groupLabels[groupKey]}
                  </p>
                )}
                {items.map((item) => (
                  <SidebarNavItem
                    key={item.id}
                    item={item}
                    isActive={getIsActive(item)}
                    collapsed={collapsed}
                    onClick={() => handleNavClick(item)}
                  />
                ))}
              </div>
            )
          })}
        </nav>

        {/* ---- Expand button (when collapsed, only on lg+) ---- */}
        <AnimatePresence>
          {collapsed && !isMedium && (
            <motion.button
              className="flex items-center justify-center h-10 w-10 mx-auto mb-2 rounded-lg hover:bg-accent/60 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => store.setDesktopSidebarCollapsed(false)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              aria-label="Развернуть панель"
            >
              <ChevronRight className="size-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* ---- Bottom: User profile ---- */}
        <div
          className={cn(
            'shrink-0 border-t border-border py-3',
            collapsed ? 'px-2' : 'px-4'
          )}
        >
          {store.currentUser ? (
          <div
            className={cn(
              'flex items-center gap-3',
              collapsed && 'justify-center'
            )}
          >
            {/* Avatar */}
            <div className="shrink-0">
              <Avatar className="size-9 border border-border">
                <AvatarImage src={store.currentUser.avatar} alt={store.currentUser.name} />
                <AvatarFallback className="text-xs font-semibold">
                  {store.currentUser.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* User info */}
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  className="flex-1 min-w-0 overflow-hidden"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <p className="text-sm font-semibold truncate text-foreground">
                    {store.currentUser.name}
                  </p>
                  <p className="text-[11px] text-primary font-medium truncate">
                    {store.currentUser.kodexLevelName} • {store.currentUser.kodexPoints} XP
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Settings gear */}
            <AnimatePresence>
              {!collapsed && (
                <motion.button
                  className="shrink-0 p-1.5 rounded-md hover:bg-accent/60 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => store.setSettingsOpen(true)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  aria-label="Настройки"
                >
                  <Settings className="size-4" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          ) : (
            <div className={cn('flex items-center', collapsed ? 'justify-center' : 'px-2')}>
              <div className="size-9 rounded-full bg-muted flex items-center justify-center">
                <span className="text-xs text-muted-foreground">?</span>
              </div>
            </div>
          )}
        </div>

        {/* Unread messages badge (collapsed mode) */}
        {collapsed && store.unreadMessages > 0 && (
          <div className="absolute top-[calc(14px+40px*4+8px)] right-1 size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shadow-md pointer-events-none">
            {store.unreadMessages > 99 ? '99+' : store.unreadMessages}
          </div>
        )}
      </motion.aside>
    </TooltipProvider>
  )
}
