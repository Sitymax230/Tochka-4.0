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
  Calendar,
  MapPin,
  TrendingUp,
  Gift,
  Bookmark,
  Users,
  QrCode,
  Gamepad2,
  Smile,
  Compass,
  Bot,
  Radio,
  Crown,
  GraduationCap,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { getKodexLevelProgress, getKodexLevelBadgeClass, formatNumber, getKodexLevelColor } from '@/lib/utils-tochka'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface MenuItem {
  icon: React.ElementType
  label: string
  section?: string
  action?: () => void
  toggle?: boolean
}

export function SideMenu() {
  const { sideMenuOpen, setSideMenuOpen, currentUser, closeAllOverlays, setAdminPanelOpen, setShopOpen, setNotificationsOpen, setBusinessOpen, setRoomsOpen, setKodexOpen, setWalletOpen, setVolunteerOpen, setSettingsOpen, setEventsOpen, setTrendingOpen, setCheckinOpen, setBookmarksOpen, setFriendsOpen, setQRProfileOpen, setGameCenterOpen, setMoodStatusOpen, setDiscoverOpen, setAiAssistantOpen, setBeaconOpen, setCommunitiesOpen, setSubscriptionsOpen, setMentorshipOpen, setDistrictFeedOpen, setAchievementsOpen, setCreativeStudioOpen } = useAppStore()
  const { theme, setTheme } = useTheme()
  const isAdmin = currentUser?.badges?.includes('admin') ?? false

  const kodexProgress = currentUser ? getKodexLevelProgress(currentUser.kodexPoints) : { percentage: 0 }
  const kodexColor = currentUser ? getKodexLevelColor(currentUser.kodexLevel) : '#6C5CE7'

  // Don't render if no user (not authenticated yet)
  if (!currentUser) {
    return (
      <Sheet open={sideMenuOpen} onOpenChange={setSideMenuOpen}>
        <SheetContent side="left" className="w-[300px] sm:w-[340px] p-0 flex flex-col frosted-menu">
          <SheetHeader className="p-0">
            <SheetTitle className="sr-only">Меню</SheetTitle>
            <SheetDescription className="sr-only">Навигационное меню приложения</SheetDescription>
          </SheetHeader>
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
            Войдите в аккаунт
          </div>
        </SheetContent>
      </Sheet>
    )
  }

  const menuItems: MenuItem[] = [
    { icon: TrendingUp, label: '🔥 Актуальное', action: () => { closeAllOverlays(); setTrendingOpen(true) }, section: 'Контент' },
    { icon: Bot, label: '🤖 ИИ-ассистент', action: () => { closeAllOverlays(); setAiAssistantOpen(true) } },
    { icon: Compass, label: '🧭 Обзор', action: () => { closeAllOverlays(); setDiscoverOpen(true) } },
    { icon: FileText, label: 'Мои черновики', action: () => { closeAllOverlays(); setBookmarksOpen(true) } },
    { icon: Calendar, label: '🎉 События', action: () => { closeAllOverlays(); setEventsOpen(true) } },
    { icon: MapPin, label: '📍 Районная лента', action: () => { closeAllOverlays(); setDistrictFeedOpen(true) } },
    { icon: Briefcase, label: '💼 Дело', action: () => { closeAllOverlays(); setBusinessOpen(true) } },
    { icon: Mic, label: '🎙️ Комнаты', action: () => { closeAllOverlays(); setRoomsOpen(true) } },
    { icon: Trophy, label: '🏆 Кодекс', action: () => { closeAllOverlays(); setKodexOpen(true) } },
    { icon: Wallet, label: '💰 Кошелёк', action: () => { closeAllOverlays(); setWalletOpen(true) } },
    { icon: Gift, label: '🎁 Награда', action: () => { closeAllOverlays(); setCheckinOpen(true) } },
    { icon: Heart, label: '❤️ Добрые дела', action: () => { closeAllOverlays(); setVolunteerOpen(true) } },
    { icon: Radio, label: '🔦 Маяк', action: () => { closeAllOverlays(); setBeaconOpen(true) } },
    { icon: Users, label: '🏘️ Сообщества', action: () => { closeAllOverlays(); setCommunitiesOpen(true) } },
    { icon: Store, label: 'Кодекс-магазин', action: () => { closeAllOverlays(); setShopOpen(true) }, section: 'Социальное' },
    { icon: Crown, label: '👑 Подписки', action: () => { closeAllOverlays(); setSubscriptionsOpen(true) } },
    { icon: Gamepad2, label: '🎮 Игровой центр', action: () => { closeAllOverlays(); setGameCenterOpen(true) } },
    { icon: GraduationCap, label: '🎓 Наставничество', action: () => { closeAllOverlays(); setMentorshipOpen(true) } },
    { icon: Smile, label: '😊 Настроение', action: () => { closeAllOverlays(); setMoodStatusOpen(true) } },
    { icon: Users, label: '👥 Друзья', action: () => { closeAllOverlays(); setFriendsOpen(true) } },
    { icon: Bookmark, label: '🔖 Закладки', action: () => { closeAllOverlays(); setBookmarksOpen(true) } },
    { icon: QrCode, label: 'QR-код', action: () => { closeAllOverlays(); setQRProfileOpen(true) } },
    { icon: Star, label: 'Избранное', action: () => { closeAllOverlays(); setBookmarksOpen(true) } },
    { icon: Target, label: 'Цели и сезон', action: () => { closeAllOverlays(); setAchievementsOpen(true) } },
    { icon: Palette, label: 'Стать креатором', action: () => { closeAllOverlays(); setCreativeStudioOpen(true) }, section: 'Настройки' },
    { icon: Settings, label: 'Настройки', action: () => { closeAllOverlays(); setSettingsOpen(true) } },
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
      <SheetContent side="left" className="w-[300px] sm:w-[340px] p-0 flex flex-col frosted-menu">
        <SheetHeader className="p-0">
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <SheetDescription className="sr-only">Навигационное меню приложения</SheetDescription>
        </SheetHeader>

        {/* User Profile Header - Animated gradient with frosted overlay */}
        <div className="tochka-gradient-animated p-6 pt-12 pb-5 relative">
          {/* Subtle glass overlay for depth */}
          <div className="absolute inset-0 bg-black/5" />
          
          <div className="relative flex items-center gap-3">
            {/* Avatar with gradient border matching Kodex level */}
            <div
              className="gradient-avatar-border shrink-0"
              style={{
                background: `linear-gradient(135deg, ${kodexColor}, #a29bfe, #fd79a8)`,
                padding: '3px',
                borderRadius: '50%',
              }}
            >
              <Avatar className="size-13 border-2 border-white/20" style={{ width: '52px', height: '52px' }}>
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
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
          <div className="relative mt-4">
            <div className="flex justify-between items-center text-[11px] text-white/80 mb-1.5">
              <span>Уровень {currentUser.kodexLevel}</span>
              <span>{kodexProgress.percentage}% до след.</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="h-full rounded-full progress-gradient transition-all duration-500"
                style={{ width: `${kodexProgress.percentage}%` }}
              />
            </div>
          </div>

          {/* Stats Row */}
          <div className="relative flex gap-4 mt-4 text-white/90 text-xs">
            <span><strong className="text-white">{formatNumber(currentUser.followers)}</strong> подписчиков</span>
            <span><strong className="text-white">{formatNumber(currentUser.following)}</strong> подписок</span>
          </div>
        </div>

        {/* Gradient Divider after header */}
        <div className="gradient-divider" />

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-1">
          {menuItems.map((item, idx) => {
            const showSection = item.section && item.section !== lastSection
            if (item.section) lastSection = item.section

            return (
              <div key={`menu-${item.label}-${idx}`}>
                {showSection && (
                  <>
                    <div className="gradient-divider" />
                    <p className="px-5 py-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                      {item.section}
                    </p>
                  </>
                )}
                <button
                  onClick={item.action}
                  className="menu-item-slide flex items-center gap-3 w-full px-5 py-3 text-sm text-foreground hover:bg-accent/50 transition-all"
                >
                  <item.icon className="size-5 text-muted-foreground" />
                  <span className="relative z-10">{item.label}</span>
                  {item.toggle && (
                    <div className="ml-auto relative z-10">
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
              <div className="gradient-divider" />
              <p className="px-5 py-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                Администрирование
              </p>
              {adminItems.map((item) => (
                <button
                  key={`admin-${item.label}`}
                  onClick={item.action}
                  className="menu-item-slide flex items-center gap-3 w-full px-5 py-3 text-sm text-foreground hover:bg-accent/50 transition-all"
                >
                  <item.icon className="size-5 text-primary" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </>
          )}

          <div className="gradient-divider" />

          <button onClick={() => { closeAllOverlays(); toast.info('Выход из аккаунта', { description: 'Функция будет доступна в следующей версии' }) }} className="menu-item-slide flex items-center gap-3 w-full px-5 py-3 text-sm text-destructive hover:bg-destructive/10 transition-all">
            <LogOut className="size-5" />
            <span className="relative z-10">Выйти</span>
          </button>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-border">
          <p className="text-xs font-semibold gradient-text">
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
