'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Users,
  TrendingUp,
  DollarSign,
  UserPlus,
  Shield,
  AlertTriangle,
  MessageSquare,
  Image,
  Flag,
  Search,
  Ban,
  AlertCircle,
  CheckCircle,
  Plus,
  X,
  ChevronRight,
  Megaphone,
  ShoppingBag,
  Handshake,
  FileText,
  ToggleLeft,
  ToggleRight,
  Send,
  Clock,
  Trophy,
  Zap,
  Radio,
  Swords,
  Music,
  MapPin,
  Eye,
  Activity,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { formatNumber, formatPrice, getKodexLevelName, getKodexLevelColor, formatRelativeTime, cn } from '@/lib/utils-tochka'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { users } from '@/lib/mock-data'

// ============================================
// Tab 1: Dashboard
// ============================================
function DashboardTab() {
  const stats = [
    { label: 'DAU', value: '12 450', icon: Users, color: '#6C5CE7' },
    { label: 'MAU', value: '89 300', icon: TrendingUp, color: '#2ECC71' },
    { label: 'Новые за день', value: '342', icon: UserPlus, color: '#3498DB' },
    { label: 'Доход', value: '₽1.2M', icon: DollarSign, color: '#E74C3C' },
  ]

  const weeklyData = [8200, 9100, 7800, 10200, 11500, 9800, 12450]
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
  const maxVal = Math.max(...weeklyData)

  const recentActivity = [
    { text: 'Новый пользователь зарегистрирован', time: '2 мин назад', icon: UserPlus },
    { text: 'Жалоба на контент #4521', time: '5 мин назад', icon: AlertTriangle },
    { text: 'Трансляция начата: @masha_iva', time: '12 мин назад', icon: Radio },
    { text: 'Задание «Фото дня» выполнено 50 раз', time: '30 мин назад', icon: Trophy },
    { text: 'Магазин: новый товар добавлен', time: '1 час назад', icon: ShoppingBag },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="size-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: stat.color + '20' }}
                >
                  <stat.icon className="size-4" style={{ color: stat.color }} />
                </div>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly Activity Chart */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Активность за неделю</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="flex items-end gap-2 h-32">
            {weeklyData.map((val, i) => (
              <div key={`weekly-${i}`} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  className="w-full rounded-t-md bg-primary/80"
                  initial={{ height: 0 }}
                  animate={{ height: `${(val / maxVal) * 100}%` }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                />
                <span className="text-[10px] text-muted-foreground">{weekDays[i]}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Последние события</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {recentActivity.map((item, i) => (
            <div key={`activity-${i}`}>
              <div className="flex items-center gap-3 px-4 py-2.5">
                <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <item.icon className="size-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{item.text}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
              {i < recentActivity.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

// ============================================
// Tab 2: Moderation
// ============================================
function ModerationTab() {
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('new')
  const [keywords, setKeywords] = useState<string[]>(['казино', 'скидкa', 'подписка'])
  const [newKeyword, setNewKeyword] = useState('')

  const reportTypes = [
    { value: 'all', label: 'Все' },
    { value: 'spam', label: 'Спам' },
    { value: 'abuse', label: 'Оскорбления' },
    { value: 'forbidden', label: 'Запрещённый контент' },
  ]

  const reportStatuses = [
    { value: 'new', label: 'Новые' },
    { value: 'processing', label: 'В обработке' },
  ]

  const reports = [
    {
      id: 'r-1',
      type: 'spam',
      typeIcon: Megaphone,
      content: 'Подпишись на мой канал! Скидка 90% на...',
      reporter: 'Мария Иванова',
      reason: 'Спам в комментариях',
      time: '5 мин назад',
    },
    {
      id: 'r-2',
      type: 'abuse',
      typeIcon: AlertCircle,
      content: 'Ты ничего не понимаешь, иди отсюда...',
      reporter: 'Дмитрий Козлов',
      reason: 'Оскорбление пользователя',
      time: '12 мин назад',
    },
    {
      id: 'r-3',
      type: 'forbidden',
      typeIcon: Shield,
      content: 'Фото с незаконным контентом...',
      reporter: 'Анна Кузнецова',
      reason: 'Запрещённый контент',
      time: '30 мин назад',
    },
    {
      id: 'r-4',
      type: 'spam',
      typeIcon: Megaphone,
      content: 'Заработок 100К в месяц! Переходи по ссылке...',
      reporter: 'Сергей Морозов',
      reason: 'Спам и мошенничество',
      time: '1 час назад',
    },
    {
      id: 'r-5',
      type: 'abuse',
      typeIcon: AlertCircle,
      content: 'Ненормативная лексика в клипе...',
      reporter: 'Наталья Лебедева',
      reason: 'Ненормативная лексика',
      time: '2 часа назад',
    },
  ]

  const addKeyword = useCallback(() => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords(prev => [...prev, newKeyword.trim()])
      setNewKeyword('')
    }
  }, [newKeyword, keywords])

  const removeKeyword = useCallback((kw: string) => {
    setKeywords(prev => prev.filter(k => k !== kw))
  }, [])

  return (
    <div className="p-4 space-y-4">
      {/* Filter Chips */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">Тип</p>
        <div className="flex gap-2 flex-wrap">
          {reportTypes.map(ft => (
            <button
              key={ft.value}
              onClick={() => setTypeFilter(ft.value)}
              className={cn(
                'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                typeFilter === ft.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {ft.label}
            </button>
          ))}
        </div>
        <p className="text-xs font-medium text-muted-foreground mt-2">Статус</p>
        <div className="flex gap-2 flex-wrap">
          {reportStatuses.map(fs => (
            <button
              key={fs.value}
              onClick={() => setStatusFilter(fs.value)}
              className={cn(
                'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                statusFilter === fs.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {fs.label}
            </button>
          ))}
        </div>
      </div>

      {/* Auto-filter Keywords */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Авто-фильтр по ключевым словам</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-3">
            {keywords.map((kw, kwIdx) => (
              <Badge key={`keyword-${kwIdx}-${kw}`} variant="secondary" className="gap-1">
                {kw}
                <button onClick={() => removeKeyword(kw)} className="hover:text-destructive">
                  <X className="size-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={newKeyword}
              onChange={e => setNewKeyword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addKeyword()}
              placeholder="Добавить слово..."
              className="h-8 text-xs"
            />
            <Button size="sm" variant="outline" onClick={addKeyword} className="h-8 shrink-0">
              <Plus className="size-3" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Queue */}
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted-foreground">Очередь жалоб ({reports.length})</p>
        {reports.map(report => (
          <Card key={report.id} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className="size-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <report.typeIcon className="size-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{report.content}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">от: {report.reporter}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{report.time}</span>
                  </div>
                  <p className="text-xs text-primary mt-1">{report.reason}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="destructive" className="h-7 text-xs flex-1">
                  <Ban className="size-3 mr-1" />
                  Заблокировать
                </Button>
                <Button size="sm" variant="outline" className="h-7 text-xs flex-1 border-yellow-500 text-yellow-600 hover:bg-yellow-50">
                  <AlertCircle className="size-3 mr-1" />
                  Предупредить
                </Button>
                <Button size="sm" variant="outline" className="h-7 text-xs flex-1 border-green-500 text-green-600 hover:bg-green-50">
                  <CheckCircle className="size-3 mr-1" />
                  Отклонить
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// ============================================
// Tab 3: Users
// ============================================
function UsersTab() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.id.includes(searchQuery)
  )

  const selectedUser = selectedUserId ? users.find(u => u.id === selectedUserId) : null

  const violationHistory = [
    { date: '28 фев', reason: 'Спам в комментариях', action: 'Предупреждение' },
    { date: '15 фев', reason: 'Ненормативная лексика', action: 'Снятие 50 очков' },
    { date: '3 фев', reason: 'Нарушение правил сообщества', action: 'Блокировка на 1 день' },
  ]

  return (
    <div className="p-4 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Поиск по ID / имени пользователя"
          className="pl-9"
        />
      </div>

      {/* User Detail Card */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="size-12 border-2 border-primary/30">
                    <AvatarImage src={selectedUser.avatar} />
                    <AvatarFallback>{selectedUser.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{selectedUser.name}</p>
                    <p className="text-xs text-muted-foreground">@{selectedUser.username}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        className="text-[10px]"
                        style={{
                          backgroundColor: getKodexLevelColor(selectedUser.kodexLevel) + '20',
                          color: getKodexLevelColor(selectedUser.kodexLevel),
                          borderColor: getKodexLevelColor(selectedUser.kodexLevel) + '40',
                        }}
                      >
                        Ур. {selectedUser.kodexLevel} — {getKodexLevelName(selectedUser.kodexLevel)}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{formatNumber(selectedUser.kodexPoints)} XP</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedUserId(null)}>
                    <X className="size-4" />
                  </Button>
                </div>

                {/* Violation History */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">История нарушений</p>
                  {violationHistory.map((v, i) => (
                    <div key={`violation-${i}`} className="flex items-center justify-between py-1.5 text-xs">
                      <div>
                        <span className="text-muted-foreground mr-2">{v.date}</span>
                        <span>{v.reason}</span>
                      </div>
                      <span className="text-destructive font-medium">{v.action}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button size="sm" variant="destructive" className="h-8 text-xs flex-1">
                    <Ban className="size-3 mr-1" />
                    Заблокировать
                  </Button>
                  <Button size="sm" variant="outline" className="h-8 text-xs flex-1">
                    <Zap className="size-3 mr-1" />
                    Очки
                  </Button>
                  <Button size="sm" variant="outline" className="h-8 text-xs flex-1">
                    <Award className="size-3 mr-1" />
                    Бейдж
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User List */}
      <ScrollArea className="max-h-[calc(100vh-280px)]">
        <div className="space-y-1">
          {filteredUsers.map(user => (
            <button
              key={user.id}
              onClick={() => setSelectedUserId(user.id === selectedUserId ? null : user.id)}
              className={cn(
                'flex items-center gap-3 w-full p-3 rounded-xl transition-colors text-left',
                selectedUserId === user.id ? 'bg-primary/10' : 'hover:bg-muted/50'
              )}
            >
              <Avatar className="size-10">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <Badge
                    className="text-[9px] px-1.5 py-0"
                    style={{
                      backgroundColor: getKodexLevelColor(user.kodexLevel) + '20',
                      color: getKodexLevelColor(user.kodexLevel),
                    }}
                  >
                    {user.kodexLevel}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">@{user.username}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant={user.badges.length > 0 ? 'default' : 'secondary'} className="text-[10px]">
                  {user.badges.length} бейджей
                </Badge>
                <ChevronRight className="size-4 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

// Award icon for UsersTab
function Award(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

// ============================================
// Tab 4: Content & Partners
// ============================================
function ContentTab() {
  const sections = [
    {
      title: 'Задания',
      icon: Trophy,
      items: [
        { name: 'Фото дня', status: 'Активно', statusColor: '#2ECC71' },
        { name: 'Клип-челлендж', status: 'Активно', statusColor: '#2ECC71' },
        { name: 'Марафон историй', status: 'Завершено', statusColor: '#95A5A6' },
      ],
    },
    {
      title: 'Магазин',
      icon: ShoppingBag,
      items: [
        { name: 'Мерч «Точка»', status: 'В наличии', statusColor: '#2ECC71' },
        { name: 'Стикерпак «Лето»', status: 'Распродан', statusColor: '#E74C3C' },
        { name: 'VIP-подписка', status: 'Активна', statusColor: '#6C5CE7' },
      ],
    },
    {
      title: 'Реклама',
      icon: Megaphone,
      items: [
        { name: 'Баннер «Яндекс»', status: 'Активна', statusColor: '#2ECC71' },
        { name: 'Нативная интеграция', status: 'На модерации', statusColor: '#F1C40F' },
      ],
    },
    {
      title: 'Партнёры',
      icon: Handshake,
      items: [
        { name: 'Книжный клуб «Читатель»', status: 'Подключён', statusColor: '#2ECC71' },
        { name: 'Фитнес-центр «СпортЛайф»', status: 'Ожидает', statusColor: '#F1C40F' },
      ],
    },
  ]

  return (
    <div className="p-4 space-y-4">
      {/* Create Task Button */}
      <Button className="w-full tochka-gradient text-white">
        <Plus className="size-4 mr-2" />
        Создать задание
      </Button>

      {/* Content Sections */}
      {sections.map(section => (
        <Card key={section.title} className="border-border/50">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <section.icon className="size-4 text-primary" />
              <CardTitle className="text-sm font-semibold">{section.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {section.items.map((item, i) => (
              <div key={`section-item-${section.title}-${i}`}>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-sm">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: item.statusColor + '20',
                        color: item.statusColor,
                      }}
                    >
                      {item.status}
                    </span>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <ChevronRight className="size-3" />
                    </Button>
                  </div>
                </div>
                {i < section.items.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

// ============================================
// Tab 5: Platform
// ============================================
function PlatformTab() {
  const [features, setFeatures] = useState<Record<string, boolean>>({
    'Карта': true,
    'Маяк': true,
    'Дуэли': true,
    'Гео-сторис': true,
    'Аудио': true,
    'Магазин': true,
    'Трансляции': false,
    'Рейды': false,
  })

  const [limits, setLimits] = useState({
    videoLength: '60',
    groupSize: '50',
    fileSize: '100',
  })

  const [pushText, setPushText] = useState('')

  const toggleFeature = useCallback((name: string) => {
    setFeatures(prev => ({ ...prev, [name]: !prev[name] }))
  }, [])

  const moderatorLogs = [
    { mod: 'Админ', action: 'Заблокирован контент #4521', time: '5 мин назад' },
    { mod: 'Мод.Анна', action: 'Предупреждение пользователю @spammer_123', time: '20 мин назад' },
    { mod: 'Админ', action: 'Отклонена жалоба #4508', time: '45 мин назад' },
    { mod: 'Мод.Дмитрий', action: 'Заблокирован аккаунт @bot_user', time: '1 час назад' },
    { mod: 'Админ', action: 'Добавлено ключевое слово «лотерея»', time: '2 часа назад' },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Feature Toggles */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Функции платформы</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {Object.entries(features).map(([name, enabled], i) => (
            <div key={`feature-${name}`}>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm">{name}</span>
                <Switch
                  checked={enabled}
                  onCheckedChange={() => toggleFeature(name)}
                />
              </div>
              {i < Object.entries(features).length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Limits Configuration */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Лимиты</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <label className="text-sm text-muted-foreground w-28 shrink-0">Длина видео</label>
            <Input
              type="number"
              value={limits.videoLength}
              onChange={e => setLimits(prev => ({ ...prev, videoLength: e.target.value }))}
              className="h-8 text-sm"
            />
            <span className="text-xs text-muted-foreground">сек</span>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm text-muted-foreground w-28 shrink-0">Размер группы</label>
            <Input
              type="number"
              value={limits.groupSize}
              onChange={e => setLimits(prev => ({ ...prev, groupSize: e.target.value }))}
              className="h-8 text-sm"
            />
            <span className="text-xs text-muted-foreground">чел</span>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm text-muted-foreground w-28 shrink-0">Размер файла</label>
            <Input
              type="number"
              value={limits.fileSize}
              onChange={e => setLimits(prev => ({ ...prev, fileSize: e.target.value }))}
              className="h-8 text-sm"
            />
            <span className="text-xs text-muted-foreground">МБ</span>
          </div>
        </CardContent>
      </Card>

      {/* Kodex Seasons */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Сезоны Кодекса</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Trophy className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Сезон 3: «Цифровой рассвет»</p>
              <p className="text-xs text-muted-foreground">До 1 мая 2025 • 45 дней осталось</p>
            </div>
          </div>
          <Button variant="outline" className="w-full" size="sm">
            <Plus className="size-3 mr-1" />
            Новый сезон
          </Button>
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Push-уведомления</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            value={pushText}
            onChange={e => setPushText(e.target.value)}
            placeholder="Текст уведомления для всех пользователей..."
          />
          <Button className="w-full" disabled={!pushText.trim()}>
            <Send className="size-4 mr-2" />
            Отправить всем
          </Button>
        </CardContent>
      </Card>

      {/* Moderator Logs */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Логи модераторов</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {moderatorLogs.map((log, i) => (
            <div key={`modlog-${i}`}>
              <div className="px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-primary">{log.mod}</span>
                  <span className="text-xs text-muted-foreground">• {log.time}</span>
                </div>
                <p className="text-xs mt-0.5">{log.action}</p>
              </div>
              {i < moderatorLogs.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

// ============================================
// Main Admin Panel Component
// ============================================
export function AdminPanel() {
  const { adminPanelOpen, setAdminPanelOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState('dashboard')

  if (!adminPanelOpen) return null

  const tabs = [
    { value: 'dashboard', label: 'Дашборд', icon: Activity },
    { value: 'moderation', label: 'Модерация', icon: Shield },
    { value: 'users', label: 'Пользователи', icon: Users },
    { value: 'content', label: 'Контент', icon: FileText },
    { value: 'platform', label: 'Платформа', icon: ToggleLeft },
  ]

  return (
    <AnimatePresence>
      {adminPanelOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-background"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border sticky top-0 bg-background z-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAdminPanelOpen(false)}
                className="shrink-0"
              >
                <ArrowLeft className="size-5" />
              </Button>
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Администрирование</h1>
              </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
              <div className="border-b border-border px-2 overflow-x-auto no-scrollbar">
                <TabsList className="bg-transparent h-auto p-0 w-max">
                  {tabs.map(tab => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="flex items-center gap-1.5 px-3 py-2.5 text-xs data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent rounded-none data-[state=active]:border-primary"
                    >
                      <tab.icon className="size-3.5" />
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Tab Content */}
              <ScrollArea className="flex-1">
                <TabsContent value="dashboard" className="mt-0">
                  <DashboardTab />
                </TabsContent>
                <TabsContent value="moderation" className="mt-0">
                  <ModerationTab />
                </TabsContent>
                <TabsContent value="users" className="mt-0">
                  <UsersTab />
                </TabsContent>
                <TabsContent value="content" className="mt-0">
                  <ContentTab />
                </TabsContent>
                <TabsContent value="platform" className="mt-0">
                  <PlatformTab />
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
