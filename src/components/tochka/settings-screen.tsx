'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  User,
  Shield,
  Bell,
  Palette,
  Play,
  Info,
  LogOut,
  Camera,
  Lock,
  Eye,
  Volume2,
  Globe,
  Type,
  Monitor,
  Moon,
  Sun,
  Smartphone,
  AlertTriangle,
  Heart,
  Star,
  MessageCircle,
  AtSign,
  Key,
  Fingerprint,
  Ban,
  FileText,
  WifiOff,
  HardDrive,
  Trash2,
  CloudDownload,
  Baby,
  Crown,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { getKodexLevelColor, getKodexLevelName, cn } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// ============================================
// Pill Selector Component
// ============================================
function PillSelector({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex gap-1 bg-muted/60 rounded-lg p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
            value === option.value
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

// ============================================
// Settings Item Component
// ============================================
function SettingsItem({
  icon: Icon,
  label,
  children,
  showChevron = false,
  destructive = false,
  onClick,
}: {
  icon?: React.ElementType
  label: string
  children?: React.ReactNode
  showChevron?: boolean
  destructive?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 w-full px-4 py-3 text-sm transition-colors',
        destructive
          ? 'text-destructive hover:bg-destructive/5'
          : 'text-foreground hover:bg-accent/30'
      )}
    >
      {Icon && (
        <Icon
          className={cn(
            'size-[18px] shrink-0',
            destructive ? 'text-destructive' : 'text-muted-foreground'
          )}
        />
      )}
      <span className="flex-1 text-left">{label}</span>
      {children}
      {showChevron && (
        <ChevronRight className="size-4 text-muted-foreground/50 shrink-0" />
      )}
    </button>
  )
}

// ============================================
// Section Header Component
// ============================================
function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType
  title: string
}) {
  return (
    <div className="flex items-center gap-2 px-4 pt-5 pb-2">
      <Icon className="size-4 text-primary shrink-0" />
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
    </div>
  )
}

// ============================================
// Main Settings Screen
// ============================================
export function SettingsScreen() {
  const { settingsOpen, setSettingsOpen, currentUser, theme, setTheme } =
    useAppStore()

  // Profile edit state (mock)
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  // Privacy toggles
  const [privateAccount, setPrivateAccount] = useState(false)
  const [showOnline, setShowOnline] = useState(true)
  const [showBeacon, setShowBeacon] = useState(true)

  // Notification toggles
  const [pushNotifications, setPushNotifications] = useState(true)
  const [notifyLikes, setNotifyLikes] = useState(true)
  const [notifyComments, setNotifyComments] = useState(true)
  const [notifySubscriptions, setNotifySubscriptions] = useState(true)
  const [notifyMessages, setNotifyMessages] = useState(true)
  const [notifyMentions, setNotifyMentions] = useState(true)

  // Appearance
  const [fontSize, setFontSize] = useState('medium')

  // Content toggles
  const [autoplayClips, setAutoplayClips] = useState(true)
  const [videoQuality, setVideoQuality] = useState('auto')
  const [showAdultContent, setShowAdultContent] = useState(false)

  // Offline cache
  const { offlineCacheSettings, setOfflineCacheSettings, isMinor, setParentalControlOpen, parentalControls, setParentalControls, setUserSubscriptionsOpen } = useAppStore()

  // About sub-screen
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const kodexColor = getKodexLevelColor(currentUser?.kodexLevel ?? 1)
  const kodexName = getKodexLevelName(currentUser?.kodexLevel ?? 1)

  return (
    <AnimatePresence>
      {settingsOpen && (
        <motion.div
          className="fixed inset-0 z-[60] bg-background"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        >
          {/* Header */}
          <header className="sticky top-0 z-10 flex items-center gap-3 px-4 h-14 bg-background/95 backdrop-blur-md border-b border-border">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => {
                if (showPrivacyPolicy || showTerms) {
                  setShowPrivacyPolicy(false)
                  setShowTerms(false)
                } else if (isEditingProfile) {
                  setIsEditingProfile(false)
                } else {
                  setSettingsOpen(false)
                }
              }}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <h1 className="text-lg font-bold">
              {showPrivacyPolicy
                ? 'Политика конфиденциальности'
                : showTerms
                  ? 'Условия использования'
                  : isEditingProfile
                    ? 'Редактировать профиль'
                    : 'Настройки'}
            </h1>
          </header>

          {/* Privacy Policy Sub-screen */}
          {showPrivacyPolicy && (
            <div className="p-6 text-sm text-muted-foreground leading-relaxed space-y-4">
              <p>
                Настоящая Политика конфиденциальности описывает, как Точка 4.0
                собирает, использует и защищает ваши персональные данные.
              </p>
              <p>
                Мы собираем минимально необходимый объём данных для обеспечения
                работы приложения: имя пользователя, адрес электронной почты,
                данные профиля и информацию о взаимодействии с контентом.
              </p>
              <p>
                Ваши данные не передаются третьим лицам без вашего согласия, за
                исключением случаев, предусмотренных законодательством.
              </p>
              <p>
                Вы можете в любой момент запросить удаление своих персональных
                данных, обратившись в поддержку.
              </p>
              <p className="text-xs text-muted-foreground/60 pt-4">
                Последнее обновление: 1 марта 2025 г.
              </p>
            </div>
          )}

          {/* Terms Sub-screen */}
          {showTerms && (
            <div className="p-6 text-sm text-muted-foreground leading-relaxed space-y-4">
              <p>
                Используя приложение Точка 4.0, вы соглашаетесь с настоящими
                Условиями использования.
              </p>
              <p>
                Пользователи обязуются не публиковать контент, нарушающий
                законодательство, права третьих лиц или правила сообщества.
              </p>
              <p>
                Администрация оставляет за собой право модерации контента и
                блокировки пользователей, нарушающих правила.
              </p>
              <p>
                Все материалы, размещённые пользователями, остаются
                интеллектуальной собственностью их авторов.
              </p>
              <p className="text-xs text-muted-foreground/60 pt-4">
                Последнее обновление: 1 марта 2025 г.
              </p>
            </div>
          )}

          {/* Main Settings Content */}
          {!showPrivacyPolicy && !showTerms && !isEditingProfile && (
            <div className="overflow-y-auto" style={{ height: 'calc(100vh - 56px)' }}>
              {/* ===== Section 1: Profile ===== */}
              <SectionHeader icon={User} title="Профиль" />

              {/* Profile Card */}
              <button
                onClick={() => setIsEditingProfile(true)}
                className="flex items-center gap-3 w-full px-4 py-3 hover:bg-accent/30 transition-colors"
              >
                <div className="relative shrink-0">
                  <Avatar className="size-14 border-2" style={{ borderColor: kodexColor }}>
                    <AvatarImage src={currentUser?.avatar ?? ''} alt={currentUser?.name ?? ''} />
                    <AvatarFallback>
                      {(currentUser?.name ?? '?').slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-0.5 -right-0.5 size-5 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                    <Camera className="size-2.5 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="font-semibold text-sm truncate">
                    {currentUser?.name ?? 'Пользователь'}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    @{currentUser?.username ?? 'user'}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Badge
                      variant="outline"
                      className="text-[10px] px-1.5 py-0"
                      style={{ borderColor: kodexColor, color: kodexColor }}
                    >
                      Ур. {currentUser?.kodexLevel ?? 1} • {kodexName}
                    </Badge>
                  </div>
                </div>
                <ChevronRight className="size-4 text-muted-foreground/50 shrink-0" />
              </button>

              <Separator />

              {/* ===== Section 2: Account ===== */}
              <SectionHeader icon={Shield} title="Аккаунт" />

              {/* Privacy */}
              <SettingsItem icon={Eye} label="Приватность" showChevron />
              <div className="pl-11 pr-4 pb-1 space-y-2">
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-xs text-muted-foreground">
                    Приватный аккаунт
                  </span>
                  <Switch
                    checked={privateAccount}
                    onCheckedChange={setPrivateAccount}
                  />
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-xs text-muted-foreground">
                    Показывать онлайн
                  </span>
                  <Switch checked={showOnline} onCheckedChange={setShowOnline} />
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-xs text-muted-foreground">
                    Показывать маяк
                  </span>
                  <Switch checked={showBeacon} onCheckedChange={setShowBeacon} />
                </div>
              </div>

              {/* Security */}
              <SettingsItem icon={Lock} label="Безопасность" showChevron />
              <div className="pl-11 pr-4 pb-1 space-y-1">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Key className="size-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Изменить пароль
                    </span>
                  </div>
                  <ChevronRight className="size-3.5 text-muted-foreground/50" />
                </div>
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="size-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      Двухфакторная аутентификация
                    </span>
                  </div>
                  <ChevronRight className="size-3.5 text-muted-foreground/50" />
                </div>
              </div>

              {/* Blocked Users */}
              <SettingsItem icon={Ban} label="Блокировки">
                <span className="text-xs text-muted-foreground mr-1">3</span>
                <ChevronRight className="size-4 text-muted-foreground/50 shrink-0" />
              </SettingsItem>

              {/* Subscription Management */}
              <SettingsItem
                icon={Crown}
                label="Управление подпиской"
                showChevron
                onClick={() => setUserSubscriptionsOpen(true)}
              />

              {/* Parental Control - visible for minors or linked parents */}
              {(isMinor || true) && (
                <SettingsItem
                  icon={Baby}
                  label="Родительский контроль"
                  showChevron
                  onClick={() => setParentalControlOpen(true)}
                />
              )}

              {/* Minor restrictions notice */}
              {isMinor && (
                <div className="mx-4 mb-2 p-3 rounded-xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-2 mb-1">
                    <Lock className="size-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">Ограничения для несовершеннолетних</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground pl-5">
                    Некоторые функции ограничены до 18 лет. Подробнее в Настройках безопасности.
                  </p>
                </div>
              )}

              <Separator />

              {/* ===== Section 3: Notifications ===== */}
              <SectionHeader icon={Bell} title="Уведомления" />

              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Volume2 className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Push-уведомления</span>
                </div>
                <Switch
                  checked={pushNotifications}
                  onCheckedChange={setPushNotifications}
                />
              </div>

              {pushNotifications && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-11 pr-4 pb-2 space-y-0.5"
                >
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Heart className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Лайки</span>
                    </div>
                    <Switch
                      checked={notifyLikes}
                      onCheckedChange={setNotifyLikes}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        Комментарии
                      </span>
                    </div>
                    <Switch
                      checked={notifyComments}
                      onCheckedChange={setNotifyComments}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Star className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        Подписки
                      </span>
                    </div>
                    <Switch
                      checked={notifySubscriptions}
                      onCheckedChange={setNotifySubscriptions}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        Сообщения
                      </span>
                    </div>
                    <Switch
                      checked={notifyMessages}
                      onCheckedChange={setNotifyMessages}
                    />
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <AtSign className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        Упоминания
                      </span>
                    </div>
                    <Switch
                      checked={notifyMentions}
                      onCheckedChange={setNotifyMentions}
                    />
                  </div>
                </motion.div>
              )}

              <Separator />

              {/* ===== Section 4: Appearance ===== */}
              <SectionHeader icon={Palette} title="Внешний вид" />

              {/* Theme */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? (
                    <Moon className="size-[18px] text-muted-foreground shrink-0" />
                  ) : theme === 'light' ? (
                    <Sun className="size-[18px] text-muted-foreground shrink-0" />
                  ) : (
                    <Monitor className="size-[18px] text-muted-foreground shrink-0" />
                  )}
                  <span className="text-sm">Тема</span>
                </div>
                <PillSelector
                  options={[
                    { label: 'Светлая', value: 'light' },
                    { label: 'Тёмная', value: 'dark' },
                    { label: 'Авто', value: 'auto' },
                  ]}
                  value={theme}
                  onChange={(v) => setTheme(v as 'light' | 'dark' | 'auto')}
                />
              </div>

              {/* Language */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Globe className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Язык</span>
                </div>
                <span className="text-sm text-muted-foreground">Русский</span>
              </div>

              {/* Font Size */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Type className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Размер шрифта</span>
                </div>
                <PillSelector
                  options={[
                    { label: 'S', value: 'small' },
                    { label: 'M', value: 'medium' },
                    { label: 'L', value: 'large' },
                  ]}
                  value={fontSize}
                  onChange={setFontSize}
                />
              </div>

              <Separator />

              {/* ===== Section 5: Content ===== */}
              <SectionHeader icon={Play} title="Контент" />

              {/* Autoplay clips */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Play className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Автовоспроизведение клипов</span>
                </div>
                <Switch
                  checked={autoplayClips}
                  onCheckedChange={setAutoplayClips}
                />
              </div>

              {/* Video Quality */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Monitor className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Качество видео</span>
                </div>
                <Select value={videoQuality} onValueChange={setVideoQuality}>
                  <SelectTrigger className="w-[110px] h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Авто</SelectItem>
                    <SelectItem value="hd">HD</SelectItem>
                    <SelectItem value="economy">Эконом</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Adult Content */}
              <div className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="size-[18px] text-muted-foreground shrink-0" />
                    <span className="text-sm">Контент для взрослых</span>
                  </div>
                  <Switch
                    checked={showAdultContent}
                    onCheckedChange={setShowAdultContent}
                  />
                </div>
                {showAdultContent && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-[11px] text-destructive/70 mt-1.5 pl-[30px]"
                  >
                    Вы увидите контент, предназначенный только для взрослых. Это
                    может включать откровенные материалы.
                  </motion.p>
                )}
              </div>

              <Separator />

              {/* ===== Section 6: Offline Cache ===== */}
              <SectionHeader icon={WifiOff} title="Офлайн-доступ" />

              {/* Feed cache toggle */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <HardDrive className="size-[18px] text-muted-foreground shrink-0" />
                  <div>
                    <span className="text-sm block">Сохранять ленту для офлайн-доступа</span>
                    <span className="text-[11px] text-muted-foreground">Кэширование постов при подключении</span>
                  </div>
                </div>
                <Switch
                  checked={offlineCacheSettings.feedCacheEnabled}
                  onCheckedChange={(checked) => setOfflineCacheSettings({ feedCacheEnabled: checked })}
                />
              </div>

              {/* Cache size selector */}
              {offlineCacheSettings.feedCacheEnabled && (
                <div className="pl-11 pr-4 pb-2">
                  <span className="text-xs text-muted-foreground block mb-2">Размер кэша</span>
                  <div className="flex gap-2">
                    {[
                      { label: '100 МБ', value: '100' as const },
                      { label: '500 МБ', value: '500' as const },
                      { label: '1 ГБ', value: '1000' as const },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setOfflineCacheSettings({ cacheSize: option.value })}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                          offlineCacheSettings.cacheSize === option.value
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'bg-muted/60 text-muted-foreground hover:bg-muted'
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Clear offline data */}
              {offlineCacheSettings.feedCacheEnabled && (
                <div className="pl-11 pr-4 pb-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
                  >
                    <Trash2 className="size-3 mr-1" />
                    Очистить офлайн-данные
                  </Button>
                </div>
              )}

              {/* Media offline toggle */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <CloudDownload className="size-[18px] text-muted-foreground shrink-0" />
                  <div>
                    <span className="text-sm block">Загружать для офлайн-просмотра</span>
                    <span className="text-[11px] text-muted-foreground">Аудио и видео</span>
                  </div>
                </div>
                <Switch
                  checked={offlineCacheSettings.mediaOfflineEnabled}
                  onCheckedChange={(checked) => setOfflineCacheSettings({ mediaOfflineEnabled: checked })}
                />
              </div>

              <Separator />

              {/* ===== Section 7: About ===== */}
              <SectionHeader icon={Info} title="О приложении" />

              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <Info className="size-[18px] text-muted-foreground shrink-0" />
                  <span className="text-sm">Версия</span>
                </div>
                <span className="text-sm text-muted-foreground">4.0.1</span>
              </div>

              <SettingsItem
                icon={FileText}
                label="Условия использования"
                showChevron
                onClick={() => setShowTerms(true)}
              />

              <SettingsItem
                icon={Shield}
                label="Политика конфиденциальности"
                showChevron
                onClick={() => setShowPrivacyPolicy(true)}
              />

              <SettingsItem
                icon={Info}
                label="Лицензии открытого ПО"
                showChevron
              />

              <SettingsItem icon={Star} label="Оценить приложение" showChevron />

              <Separator />

              {/* ===== Section 7: Logout ===== */}
              <div className="px-4 py-6">
                <Button
                  variant="ghost"
                  className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 font-semibold"
                  onClick={() => setSettingsOpen(false)}
                >
                  <LogOut className="size-4 mr-2" />
                  Выйти из аккаунта
                </Button>
              </div>

              {/* Bottom spacer */}
              <div className="h-8" />
            </div>
          )}

          {/* Edit Profile Sub-screen */}
          {!showPrivacyPolicy && !showTerms && isEditingProfile && (
            <div
              className="overflow-y-auto"
              style={{ height: 'calc(100vh - 56px)' }}
            >
              <div className="p-6">
                {/* Avatar edit */}
                <div className="flex flex-col items-center gap-3 mb-8">
                  <div className="relative">
                    <Avatar
                      className="size-20 border-2"
                      style={{ borderColor: kodexColor }}
                    >
                      <AvatarImage
                        src={currentUser?.avatar ?? ''}
                        alt={currentUser?.name ?? ''}
                      />
                      <AvatarFallback>
                        {(currentUser?.name ?? 'U').slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 size-7 bg-primary rounded-full flex items-center justify-center border-2 border-background shadow-md">
                      <Camera className="size-3.5 text-primary-foreground" />
                    </button>
                  </div>
                  <p className="text-xs text-primary font-medium">
                    Изменить фото
                  </p>
                </div>

                {/* Profile fields */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                      Имя
                    </label>
                    <div className="h-10 px-3 rounded-md border border-input bg-muted/30 flex items-center text-sm">
                      {currentUser?.name ?? 'Пользователь'}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                      Имя пользователя
                    </label>
                    <div className="h-10 px-3 rounded-md border border-input bg-muted/30 flex items-center text-sm">
                      @{currentUser?.username ?? 'user'}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                      О себе
                    </label>
                    <div className="h-20 px-3 py-2 rounded-md border border-input bg-muted/30 text-sm text-muted-foreground">
                      Расскажите о себе...
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                      Уровень Кодекса
                    </label>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-xs px-2 py-0.5"
                        style={{ borderColor: kodexColor, color: kodexColor }}
                      >
                        Уровень {currentUser?.kodexLevel ?? 1} • {kodexName}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">
                        ({currentUser?.kodexPoints ?? 0} XP)
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground/60 mt-1">
                      Уровень Кодекса нельзя изменить вручную
                    </p>
                  </div>
                </div>

                {/* Save button */}
                <Button
                  className="w-full mt-8"
                  onClick={() => setIsEditingProfile(false)}
                >
                  Сохранить
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
