'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Video,
  Headphones,
  MessageCircle,
  MapIcon,
  ShoppingCart,
  Settings,
  ChevronLeft,
  ChevronRight,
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

interface NavItem {
  id: ActiveTab | 'video' | 'audio' | 'shop' | 'settings'
  label: string
  icon: React.ElementType
  group: 'main' | 'media' | 'extra'
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Главная', icon: Home, group: 'main' },
  { id: 'video', label: 'Видео', icon: Video, group: 'media' },
  { id: 'audio', label: 'Аудио', icon: Headphones, group: 'media' },
  { id: 'messages', label: 'Мессенджер', icon: MessageCircle, group: 'main' },
  { id: 'map', label: 'Карта', icon: MapIcon, group: 'main' },
  { id: 'shop', label: 'Магазин', icon: ShoppingCart, group: 'extra' },
  { id: 'settings', label: 'Настройки', icon: Settings, group: 'extra' },
]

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
      <item.icon className="size-6 shrink-0" />
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            className="text-[15px] font-medium whitespace-nowrap overflow-hidden"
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
          {item.label}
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
  const {
    activeTab,
    setActiveTab,
    desktopSidebarCollapsed,
    setDesktopSidebarCollapsed,
    currentUser,
    unreadMessages,
    setShopOpen,
    setSettingsOpen,
    setFeedFilter,
  } = useAppStore()

  // Responsive: auto-collapse on md (768-1024px), allow toggle on lg+ (>=1024px)
  const [isMedium, setIsMedium] = useState(false)

  useEffect(() => {
    function checkSize() {
      const w = window.innerWidth
      // 768–1023px → medium (auto-collapsed)
      setIsMedium(w >= 768 && w < 1024)
    }
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [])

  // On medium screens, always show collapsed; on lg+ use store value
  const collapsed = isMedium || desktopSidebarCollapsed

  // Figure out which nav item is "active"
  const { feedFilter } = useAppStore()
  const getIsActive = (item: NavItem): boolean => {
    if (item.id === 'home' && activeTab === 'home' && feedFilter === 'all') return true
    if (item.id === 'video' && activeTab === 'home' && feedFilter === 'video') return true
    if (item.id === 'audio' && activeTab === 'home' && feedFilter === 'audio') return true
    if (item.id === 'messages' && activeTab === 'messages') return true
    if (item.id === 'map' && activeTab === 'map') return true
    return false
  }

  const handleNavClick = (item: NavItem) => {
    switch (item.id) {
      case 'home':
        setActiveTab('home')
        setFeedFilter('all')
        break
      case 'map':
      case 'messages':
      case 'profile':
        setActiveTab(item.id as ActiveTab)
        break
      case 'video':
        setActiveTab('home')
        setFeedFilter('video')
        break
      case 'audio':
        setActiveTab('home')
        setFeedFilter('audio')
        break
      case 'shop':
        setShopOpen(true)
        break
      case 'settings':
        setSettingsOpen(true)
        break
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

  const groupOrder = ['main', 'media', 'extra']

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
                onClick={() => setDesktopSidebarCollapsed(true)}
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
              onClick={() => setDesktopSidebarCollapsed(false)}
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
          <div
            className={cn(
              'flex items-center gap-3',
              collapsed && 'justify-center'
            )}
          >
            {/* Avatar */}
            <div className="shrink-0">
              <Avatar className="size-9 border border-border">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback className="text-xs font-semibold">
                  {currentUser.name.slice(0, 2).toUpperCase()}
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
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-primary font-medium truncate">
                    {currentUser.kodexLevelName} • {currentUser.kodexPoints} XP
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Settings gear */}
            <AnimatePresence>
              {!collapsed && (
                <motion.button
                  className="shrink-0 p-1.5 rounded-md hover:bg-accent/60 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setSettingsOpen(true)}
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
        </div>

        {/* Unread messages badge (collapsed mode, shown near messages icon) */}
        {collapsed && unreadMessages > 0 && (
          <div className="absolute top-[calc(14px+40px*3+8px)] right-1 size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shadow-md pointer-events-none">
            {unreadMessages > 99 ? '99+' : unreadMessages}
          </div>
        )}
      </motion.aside>
    </TooltipProvider>
  )
}
