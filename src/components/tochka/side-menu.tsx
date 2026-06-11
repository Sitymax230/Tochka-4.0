'use client'

import { useTheme } from 'next-themes'
import {
  FileText,
  Store,
  Star,
  Target,
  Palette,
  Settings,
  Moon,
  Sun,
  Bell,
  Shield,
  LogOut,
  Heart,
  Briefcase,
  Mic,
  Trophy,
  Wallet,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { getKodexLevelProgress, getKodexLevelBadgeClass, formatNumber } from '@/lib/utils-tochka'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

interface MenuItem {
  icon: React.ElementType
  label: string
  section?: string
  action?: () => void
  toggle?: boolean
}

export function SideMenu() {
  const { sideMenuOpen, setSideMenuOpen, currentUser, closeAllOverlays, setAdminPanelOpen, setShopOpen, setNotificationsOpen, setBusinessOpen, setRoomsOpen, setKodexOpen, setWalletOpen, setVolunteerOpen } = useAppStore()
  const { theme, setTheme } = useTheme()
  const isAdmin = currentUser.badges.includes('admin')

  const kodexProgress = getKodexLevelProgress(currentUser.kodexPoints)

  const menuItems: MenuItem[] = [
    { icon: FileText, label: 'Мои черновики', section: 'Контент' },
    { icon: Briefcase, label: '💼 Дело', action: () => { closeAllOverlays(); setBusinessOpen(true) } },
    { icon: Mic, label: '🎙️ Комнаты', action: () => { closeAllOverlays(); setRoomsOpen(true) } },
    { icon: Trophy, label: '🏆 Кодекс', action: () => { closeAllOverlays(); setKodexOpen(true) } },
    { icon: Wallet, label: '💰 Кошелёк', action: () => { closeAllOverlays(); setWalletOpen(true) } },
    { icon: Heart, label: '❤️ Добрые дела', action: () => { closeAllOverlays(); setVolunteerOpen(true) } },
    { icon: Store, label: 'Кодекс-магазин', action: () => { closeAllOverlays(); setShopOpen(true) }, section: 'Социальное' },
    { icon: Star, label: 'Избранное' },
    { icon: Heart, label: 'Закладки' },
    { icon: Target, label: 'Цели и сезон' },
    { icon: Palette, label: 'Стать креатором', section: 'Настройки' },
    { icon: Settings, label: 'Настройки' },
    {
      icon: theme === 'dark' ? Sun : Moon,
      label: theme === 'dark' ? 'Светлая тема' : 'Тёмная тема',
      toggle: true,
      action: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    },
    { icon: Bell, label: 'Уведомления', action: () => { closeAllOverlays(); setNotificationsOpen(true) } },
  ]

  const adminItems: MenuItem[] = [
    { icon: Shield, label: 'Администрирование', action: () => { closeAllOverlays(); setAdminPanelOpen(true) } },
  ]

  // Track which items have section headers
  let lastSection = ''

  return (
    <Sheet open={sideMenuOpen} onOpenChange={setSideMenuOpen}>
      <SheetContent side="left" className="w-[300px] sm:w-[340px] p-0 flex flex-col">
        <SheetHeader className="p-0">
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <SheetDescription className="sr-only">Навигационное меню приложения</SheetDescription>
        </SheetHeader>

        {/* User Profile Header - Animated gradient */}
        <div className="tochka-gradient-animated p-6 pt-12 pb-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-14 border-2 border-white/30">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white text-base truncate">
                {currentUser.name}
              </h3>
              <p className="text-white/70 text-sm truncate">
                @{currentUser.username}
              </p>
              <Badge
                className={cn(
                  'mt-1.5 text-[10px] font-semibold',
                  getKodexLevelBadgeClass(currentUser.kodexLevel)
                )}
              >
                {currentUser.kodexLevelName} • {formatNumber(currentUser.kodexPoints)} XP
              </Badge>
            </div>
          </div>

          {/* Kodex Progress Bar - Gradient fill */}
          <div className="mt-4">
            <div className="flex justify-between items-center text-[11px] text-white/80 mb-1.5">
              <span>Уровень {currentUser.kodexLevel}</span>
              <span>{kodexProgress.percentage}% до след.</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-gradient transition-all duration-500"
                style={{ width: `${kodexProgress.percentage}%` }}
              />
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex gap-4 mt-4 text-white/90 text-xs">
            <span><strong className="text-white">{formatNumber(currentUser.followers)}</strong> подписчиков</span>
            <span><strong className="text-white">{formatNumber(currentUser.following)}</strong> подписок</span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-2">
          {menuItems.map((item) => {
            const showSection = item.section && item.section !== lastSection
            if (item.section) lastSection = item.section

            return (
              <div key={`menu-${item.label}`}>
                {showSection && (
                  <p className="px-5 py-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                    {item.section}
                  </p>
                )}
                <button
                  onClick={item.action}
                  className="menu-item-accent flex items-center gap-3 w-full px-5 py-3 text-sm text-foreground hover:bg-accent transition-all"
                >
                  <item.icon className="size-5 text-muted-foreground" />
                  <span>{item.label}</span>
                  {item.toggle && (
                    <div className="ml-auto">
                      {theme === 'dark' ? (
                        <Moon className="size-4 text-primary" />
                      ) : (
                        <Sun className="size-4 text-yellow-500" />
                      )}
                    </div>
                  )}
                </button>
              </div>
            )
          })}

          {/* Admin Section */}
          {isAdmin && (
            <>
              <Separator className="my-2" />
              <p className="px-5 py-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                Администрирование
              </p>
              {adminItems.map((item) => (
                <button
                  key={`admin-${item.label}`}
                  onClick={item.action}
                  className="menu-item-accent flex items-center gap-3 w-full px-5 py-3 text-sm text-foreground hover:bg-accent transition-all"
                >
                  <item.icon className="size-5 text-primary" />
                  <span>{item.label}</span>
                </button>
              ))}
            </>
          )}

          <Separator className="my-2" />

          <button className="menu-item-accent flex items-center gap-3 w-full px-5 py-3 text-sm text-destructive hover:bg-destructive/10 transition-all">
            <LogOut className="size-5" />
            <span>Выйти</span>
          </button>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground">
            Точка 4.0
          </p>
          <p className="text-[11px] text-muted-foreground/70 mt-0.5">
            Весь интернет. Все люди. Одна Точка
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
