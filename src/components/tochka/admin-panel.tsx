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
  BarChart3,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Bell,
  Calendar,
  Edit,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  MessageCircle,
  Store,
  AdClick,
  Package,
  Settings,
  Lock,
  Globe,
  Database,
  MonitorSpeaker,
  Baby,
  Crown,
  Gift,
  Percent,
  Tag,
  Shuffle,
  CreditCard,
  Check,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { formatNumber, formatPrice, getKodexLevelName, getKodexLevelColor, formatRelativeTime, cn } from '@/lib/utils-tochka'
import { subscriptionPlans, promoCodes, type SubscriptionPlan, type PromoCode } from '@/lib/mock-data'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { users } from '@/lib/mock-data'

// ============================================
// Tab 1: Дашборд
// ============================================
function DashboardTab() {
  const stats = [
    { label: 'DAU', value: '12 450', change: '+5.2%', icon: Users, color: '#6C5CE7' },
    { label: 'MAU', value: '89 300', change: '+3.1%', icon: TrendingUp, color: '#2ECC71' },
    { label: 'Новые за день', value: '342', change: '+12%', icon: UserPlus, color: '#3498DB' },
    { label: 'Доход', value: '₽1.2M', change: '+8.4%', icon: DollarSign, color: '#E74C3C' },
  ]

  const weeklyData = [8200, 9100, 7800, 10200, 11500, 9800, 12450]
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
  const maxVal = Math.max(...weeklyData)

  const recentActivity = [
    { text: 'Новый пользователь зарегистрирован', time: '2 мин назад', icon: UserPlus, color: '#3498DB' },
    { text: 'Жалоба на контент #4521', time: '5 мин назад', icon: AlertTriangle, color: '#E74C3C' },
    { text: 'Трансляция начата: @masha_iva', time: '12 мин назад', icon: Radio, color: '#6C5CE7' },
    { text: 'Задание «Фото дня» выполнено 50 раз', time: '30 мин назад', icon: Trophy, color: '#F1C40F' },
    { text: 'Магазин: новый товар добавлен', time: '1 час назад', icon: ShoppingBag, color: '#2ECC71' },
    { text: 'Клип-челлендж: 120 участников', time: '2 часа назад', icon: Swords, color: '#9B59B6' },
  ]

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-border/50 overflow-hidden relative">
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
                  <p className="text-[11px] font-medium mt-0.5" style={{ color: '#2ECC71' }}>{stat.change}</p>
                </CardContent>
              </Card>
            </motion.div>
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
                    className="w-full rounded-t-md bg-gradient-to-t from-primary/60 to-primary"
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
                  <div className="size-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: item.color + '15' }}>
                    <item.icon className="size-4" style={{ color: item.color }} />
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
    </ScrollArea>
  )
}

// ============================================
// Tab 2: Жалобы (Оперативный центр модерации)
// ============================================
function ComplaintsTab() {
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null)
  const [keywords, setKeywords] = useState<string[]>(['казино', 'скидкa', 'подписка', 'лотерея'])
  const [newKeyword, setNewKeyword] = useState('')

  const complaintTypes = [
    { value: 'all', label: 'Все', color: '' },
    { value: 'spam', label: 'Спам', color: '#F39C12' },
    { value: 'abuse', label: 'Оскорбления', color: '#E74C3C' },
    { value: 'forbidden', label: 'Запрещённое', color: '#8E44AD' },
  ]

  const complaintStatuses = [
    { value: 'all', label: 'Все' },
    { value: 'new', label: 'Новые' },
    { value: 'processing', label: 'В обработке' },
    { value: 'resolved', label: 'Решена' },
  ]

  const complaints = [
    {
      id: 'c-1',
      type: 'spam',
      contentType: 'Комментарий',
      content: 'Подпишись на мой канал! Скидка 90% на все курсы! Переходи по ссылке...',
      author: { name: 'Спам Бот', username: '@spammer_123', avatar: '', level: 1 },
      reporter: { name: 'Мария Иванова', username: '@masha_iva' },
      reason: 'Спам в комментариях',
      time: '5 мин назад',
      status: 'new',
    },
    {
      id: 'c-2',
      type: 'abuse',
      contentType: 'Пост',
      content: 'Ты ничего не понимаешь, иди отсюда! Никому не нужен твой контент...',
      author: { name: 'Агрессор2024', username: '@agressor_24', avatar: '', level: 2 },
      reporter: { name: 'Дмитрий Козлов', username: '@dim_koz' },
      reason: 'Оскорбление пользователя',
      time: '12 мин назад',
      status: 'new',
    },
    {
      id: 'c-3',
      type: 'forbidden',
      contentType: 'Клип',
      content: 'Клип с незаконным контентом — демонстрация запрещённых веществ',
      author: { name: 'Наркоман Видео', username: '@narco_vid', avatar: '', level: 1 },
      reporter: { name: 'Анна Кузнецова', username: '@anna_kuz' },
      reason: 'Запрещённый контент',
      time: '30 мин назад',
      status: 'new',
    },
    {
      id: 'c-4',
      type: 'spam',
      contentType: 'Чат',
      content: 'Заработок 100К в месяц! Переходи по ссылке и регистрируйся...',
      author: { name: 'Мошенник Про', username: '@scam_pro', avatar: '', level: 1 },
      reporter: { name: 'Сергей Морозов', username: '@sergey_m' },
      reason: 'Спам и мошенничество',
      time: '1 час назад',
      status: 'processing',
    },
    {
      id: 'c-5',
      type: 'abuse',
      contentType: 'Видео',
      content: 'Ненормативная лексика в клипе, оскорбления в адрес сообщества',
      author: { name: 'Токсик Стример', username: '@toxic_stream', avatar: '', level: 2 },
      reporter: { name: 'Наталья Лебедева', username: '@nat_leb' },
      reason: 'Ненормативная лексика',
      time: '2 часа назад',
      status: 'processing',
    },
    {
      id: 'c-6',
      type: 'spam',
      contentType: 'Пост',
      content: 'Реклама казино без маркировки — скрытая реклама в посте',
      author: { name: 'Рекламщик', username: '@promo_guy', avatar: '', level: 3 },
      reporter: { name: 'Алексей Попов', username: '@alex_p' },
      reason: 'Скрытая реклама',
      time: '3 часа назад',
      status: 'resolved',
    },
  ]

  const filteredComplaints = complaints.filter(c => {
    if (typeFilter !== 'all' && c.type !== typeFilter) return false
    if (statusFilter !== 'all' && c.status !== statusFilter) return false
    return true
  })

  const selected = complaints.find(c => c.id === selectedComplaint)

  const typeColor = (type: string) => {
    switch (type) {
      case 'spam': return { bg: 'bg-amber-500/15', text: 'text-amber-600', label: 'Спам' }
      case 'abuse': return { bg: 'bg-red-500/15', text: 'text-red-600', label: 'Оскорбления' }
      case 'forbidden': return { bg: 'bg-purple-500/15', text: 'text-purple-600', label: 'Запрещённое' }
      default: return { bg: 'bg-muted', text: 'text-muted-foreground', label: type }
    }
  }

  const statusBadge = (status: string) => {
    switch (status) {
      case 'new': return <Badge className="bg-blue-500/15 text-blue-600 border-0 text-[10px]">Новая</Badge>
      case 'processing': return <Badge className="bg-amber-500/15 text-amber-600 border-0 text-[10px]">В работе</Badge>
      case 'resolved': return <Badge className="bg-green-500/15 text-green-600 border-0 text-[10px]">Решена</Badge>
      default: return null
    }
  }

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
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Header with counter */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold flex items-center gap-2">
            <Flag className="size-4 text-red-500" />
            Очередь жалоб
          </h2>
          <Badge variant="secondary" className="text-xs">{filteredComplaints.length} жалоб</Badge>
        </div>

        {/* Filter pills - type */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Тип нарушения</p>
          <div className="flex gap-2 flex-wrap">
            {complaintTypes.map(ft => (
              <button
                key={ft.value}
                onClick={() => setTypeFilter(ft.value)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                  typeFilter === ft.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {ft.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter pills - status */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Статус</p>
          <div className="flex gap-2 flex-wrap">
            {complaintStatuses.map(fs => (
              <button
                key={fs.value}
                onClick={() => setStatusFilter(fs.value)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                  statusFilter === fs.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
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
            <CardTitle className="text-xs font-semibold flex items-center gap-2">
              <Shield className="size-3.5 text-primary" />
              Авто-фильтр по ключевым словам
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-3">
              {keywords.map((kw, kwIdx) => (
                <Badge key={`keyword-${kwIdx}-${kw}`} variant="secondary" className="gap-1 text-[11px]">
                  {kw}
                  <button onClick={() => removeKeyword(kw)} className="hover:text-destructive transition-colors">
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

        {/* Complaint Detail */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/30 bg-primary/5 overflow-hidden">
                <CardContent className="p-4 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {statusBadge(selected.status)}
                      <Badge className={cn('text-[10px] border-0', typeColor(selected.type).bg, typeColor(selected.type).text)}>
                        {typeColor(selected.type).label}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px]">{selected.contentType}</Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setSelectedComplaint(null)}>
                      <X className="size-3" />
                    </Button>
                  </div>

                  {/* Content Preview */}
                  <div className="bg-background/80 rounded-xl p-3 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Содержание</p>
                    <p className="text-sm">{selected.content}</p>
                  </div>

                  {/* Author & Reporter info */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-background/80 rounded-xl p-3 border border-border/50">
                      <p className="text-[10px] text-muted-foreground mb-1.5">Автор контента</p>
                      <div className="flex items-center gap-2">
                        <Avatar className="size-8">
                          <AvatarFallback className="text-[10px]">{selected.author.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate">{selected.author.name}</p>
                          <p className="text-[10px] text-muted-foreground">{selected.author.username}</p>
                        </div>
                      </div>
                      <Badge className="text-[9px] mt-1.5 border-0" style={{
                        backgroundColor: getKodexLevelColor(selected.author.level) + '20',
                        color: getKodexLevelColor(selected.author.level),
                      }}>
                        Ур. {selected.author.level} — {getKodexLevelName(selected.author.level)}
                      </Badge>
                    </div>
                    <div className="bg-background/80 rounded-xl p-3 border border-border/50">
                      <p className="text-[10px] text-muted-foreground mb-1.5">Заявитель</p>
                      <div className="flex items-center gap-2">
                        <Avatar className="size-8">
                          <AvatarFallback className="text-[10px]">{selected.reporter.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate">{selected.reporter.name}</p>
                          <p className="text-[10px] text-muted-foreground">{selected.reporter.username}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="flex items-center gap-2 text-xs">
                    <AlertTriangle className="size-3.5 text-amber-500" />
                    <span className="text-muted-foreground">Причина:</span>
                    <span className="font-medium">{selected.reason}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Button size="sm" variant="destructive" className="h-8 text-xs flex-1">
                        <Ban className="size-3 mr-1" />
                        Заблокировать
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1 border-yellow-500 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-950">
                        <AlertCircle className="size-3 mr-1" />
                        Предупредить
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1 border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                        <Ban className="size-3 mr-1" />
                        Бан 1 день
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1 border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                        <Ban className="size-3 mr-1" />
                        Бан 7 дней
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1 border-red-800 text-red-700 hover:bg-red-50 dark:hover:bg-red-950">
                        <Ban className="size-3 mr-1" />
                        Навсегда
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950">
                        <CheckCircle className="size-3 mr-1" />
                        Отклонить жалобу
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 text-xs flex-1">
                        <MessageCircle className="size-3 mr-1" />
                        Связаться с заявителем
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Complaint Queue */}
        <div className="space-y-2">
          {filteredComplaints.map(complaint => {
            const tc = typeColor(complaint.type)
            return (
              <motion.div
                key={complaint.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card
                  className={cn(
                    'border-border/50 cursor-pointer transition-all hover:shadow-md',
                    selectedComplaint === complaint.id && 'border-primary/50 bg-primary/5'
                  )}
                  onClick={() => setSelectedComplaint(selectedComplaint === complaint.id ? null : complaint.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="size-10 rounded-xl bg-muted flex items-center justify-center shrink-0 mt-0.5">
                        {complaint.type === 'spam' && <Megaphone className="size-5 text-amber-500" />}
                        {complaint.type === 'abuse' && <AlertCircle className="size-5 text-red-500" />}
                        {complaint.type === 'forbidden' && <Shield className="size-5 text-purple-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          {statusBadge(complaint.status)}
                          <Badge className={cn('text-[10px] border-0', tc.bg, tc.text)}>{tc.label}</Badge>
                          <Badge variant="secondary" className="text-[10px]">{complaint.contentType}</Badge>
                        </div>
                        <p className="text-sm font-medium truncate">{complaint.content}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] text-muted-foreground">от: {complaint.reporter.name}</span>
                          <span className="text-[11px] text-muted-foreground">•</span>
                          <span className="text-[11px] text-muted-foreground">{complaint.time}</span>
                        </div>
                      </div>
                      <ChevronRight className={cn(
                        'size-4 text-muted-foreground transition-transform shrink-0 mt-1',
                        selectedComplaint === complaint.id && 'rotate-90'
                      )} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </ScrollArea>
  )
}

// ============================================
// Tab 3: Контент и партнёры
// ============================================
function ContentTab() {
  const [activeSection, setActiveSection] = useState<string>('tasks')

  const sections = [
    { id: 'tasks', title: 'Задания', icon: Trophy },
    { id: 'shop', title: 'Магазин', icon: ShoppingBag },
    { id: 'ads', title: 'Реклама', icon: Megaphone },
    { id: 'partners', title: 'Партнёры', icon: Handshake },
  ]

  const tasks = [
    { id: 't1', name: 'Фото дня', status: 'Активно', statusColor: '#2ECC71', completions: 234, type: 'Официальное' },
    { id: 't2', name: 'Клип-челлендж «Танцы»', status: 'Активно', statusColor: '#2ECC71', completions: 156, type: 'Официальное' },
    { id: 't3', name: 'Марафон историй', status: 'Завершено', statusColor: '#95A5A6', completions: 412, type: 'Официальное' },
    { id: 't4', name: 'Обзор нового кафе ☕', status: 'Активно', statusColor: '#6C5CE7', completions: 45, type: 'Спонсорское' },
    { id: 't5', name: 'Фитнес-челлендж', status: 'Активно', statusColor: '#6C5CE7', completions: 89, type: 'Спонсорское' },
  ]

  const shopItems = [
    { id: 's1', name: 'Мерч «Точка» — Футболка', status: 'В наличии', statusColor: '#2ECC71', seller: 'ООО «Точка Мерч»', verified: true },
    { id: 's2', name: 'Стикерпак «Лето»', status: 'Распродан', statusColor: '#E74C3C', seller: 'Студия Арт', verified: true },
    { id: 's3', name: 'VIP-подписка 3 мес', status: 'Активна', statusColor: '#6C5CE7', seller: 'Точка', verified: true },
    { id: 's4', name: 'Ручная керамика', status: 'На проверке', statusColor: '#F1C40F', seller: 'ИП Смирнова', verified: false },
  ]

  const adCampaigns = [
    { id: 'a1', name: 'Яндекс — Баннер', status: 'Активна', statusColor: '#2ECC71', impressions: 45200, clicks: 1230 },
    { id: 'a2', name: 'Сбер — Нативная интеграция', status: 'На модерации', statusColor: '#F1C40F', impressions: 0, clicks: 0 },
    { id: 'a3', name: 'Вкусно и точка — Промо', status: 'Завершена', statusColor: '#95A5A6', impressions: 120000, clicks: 3400 },
  ]

  const partners = [
    { id: 'p1', name: 'Книжный клуб «Читатель»', status: 'Подключён', statusColor: '#2ECC71', coupons: 340, category: 'Книги' },
    { id: 'p2', name: 'Фитнес-центр «СпортЛайф»', status: 'Ожидает', statusColor: '#F1C40F', coupons: 0, category: 'Спорт' },
    { id: 'p3', name: 'Кофейня «Бодрость»', status: 'Подключён', statusColor: '#2ECC71', coupons: 890, category: 'Еда' },
    { id: 'p4', name: 'Такси «Быстро»', status: 'Подключён', statusColor: '#2ECC71', coupons: 1200, category: 'Транспорт' },
  ]

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Section tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
                activeSection === s.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              <s.icon className="size-3.5" />
              {s.title}
            </button>
          ))}
        </div>

        {/* Create Task Button */}
        <Button className="w-full tochka-gradient text-white border-0 font-semibold">
          <Plus className="size-4 mr-2" />
          {activeSection === 'tasks' ? 'Создать задание' : activeSection === 'shop' ? 'Добавить товар' : activeSection === 'ads' ? 'Новая кампания' : 'Добавить партнёра'}
        </Button>

        {/* Tasks section */}
        {activeSection === 'tasks' && (
          <div className="space-y-2">
            {tasks.map(task => (
              <Card key={task.id} className="border-border/50">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Trophy className="size-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{task.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="text-[10px] border-0" style={{
                          backgroundColor: task.statusColor + '20',
                          color: task.statusColor,
                        }}>
                          {task.status}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px]">{task.type}</Badge>
                        <span className="text-[11px] text-muted-foreground">{task.completions} вып.</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 shrink-0">
                      <Edit className="size-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Shop section */}
        {activeSection === 'shop' && (
          <div className="space-y-2">
            {shopItems.map(item => (
              <Card key={item.id} className="border-border/50">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                      <ShoppingBag className="size-5 text-amber-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        {item.verified && <CheckCircle className="size-3 text-green-500 shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="text-[10px] border-0" style={{
                          backgroundColor: item.statusColor + '20',
                          color: item.statusColor,
                        }}>
                          {item.status}
                        </Badge>
                        <span className="text-[11px] text-muted-foreground">{item.seller}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 shrink-0">
                      <Eye className="size-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Ads section */}
        {activeSection === 'ads' && (
          <div className="space-y-2">
            {adCampaigns.map(ad => (
              <Card key={ad.id} className="border-border/50">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                      <Megaphone className="size-5 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{ad.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="text-[10px] border-0" style={{
                          backgroundColor: ad.statusColor + '20',
                          color: ad.statusColor,
                        }}>
                          {ad.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {ad.impressions > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div className="bg-muted/50 rounded-lg p-2 text-center">
                        <p className="text-[10px] text-muted-foreground">Показы</p>
                        <p className="text-sm font-bold">{formatNumber(ad.impressions)}</p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-2 text-center">
                        <p className="text-[10px] text-muted-foreground">Клики</p>
                        <p className="text-sm font-bold">{formatNumber(ad.clicks)}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Partners section */}
        {activeSection === 'partners' && (
          <div className="space-y-2">
            {partners.map(partner => (
              <Card key={partner.id} className="border-border/50">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                      <Handshake className="size-5 text-green-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{partner.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="text-[10px] border-0" style={{
                          backgroundColor: partner.statusColor + '20',
                          color: partner.statusColor,
                        }}>
                          {partner.status}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px]">{partner.category}</Badge>
                        {partner.coupons > 0 && (
                          <span className="text-[11px] text-muted-foreground">{partner.coupons} купонов</span>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 shrink-0">
                      <ChevronRight className="size-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  )
}

// ============================================
// Tab 4: Аналитика и здоровье платформы
// ============================================
function AnalyticsTab() {
  const metrics = [
    { label: 'DAU', value: '12 450', change: '+5.2%', icon: Users, color: '#6C5CE7' },
    { label: 'MAU', value: '89 300', change: '+3.1%', icon: TrendingUp, color: '#2ECC71' },
    { label: 'Регистрации', value: '2 340', change: '+12%', icon: UserPlus, color: '#3498DB' },
    { label: 'Посты/Клипы', value: '45.2K', change: '+8%', icon: Image, color: '#E67E22' },
    { label: 'Жалобы', value: '156', change: '-3%', icon: Flag, color: '#E74C3C' },
    { label: 'Доход', value: '₽1.2M', change: '+8.4%', icon: DollarSign, color: '#9B59B6' },
  ]

  const registrationData = [120, 180, 150, 220, 340, 290, 310, 280, 350, 420, 380, 410, 450, 390]
  const regLabels = ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', '14']
  const maxReg = Math.max(...registrationData)

  const activityBySection = [
    { name: 'Лента', value: 35, color: '#6C5CE7' },
    { name: 'Клипы', value: 28, color: '#E74C3C' },
    { name: 'Видео', value: 18, color: '#2ECC71' },
    { name: 'Мессенджер', value: 12, color: '#3498DB' },
    { name: 'Комнаты', value: 4, color: '#F1C40F' },
    { name: 'Карта', value: 3, color: '#E67E22' },
  ]

  const popularTopics = [
    { name: 'Путешествия', posts: 2340, trend: '+15%' },
    { name: 'Технологии', posts: 1890, trend: '+8%' },
    { name: 'Фитнес', posts: 1560, trend: '+22%' },
    { name: 'Кулинария', posts: 1230, trend: '+5%' },
    { name: 'Музыка', posts: 980, trend: '-2%' },
  ]

  const serverHealth = [
    { name: 'CPU', value: 42, max: 100, unit: '%', icon: Cpu, color: '#2ECC71' },
    { name: 'RAM', value: 67, max: 100, unit: '%', icon: Server, color: '#F1C40F' },
    { name: 'Хранилище S3', value: 340, max: 500, unit: 'ГБ', icon: HardDrive, color: '#3498DB' },
    { name: 'Активные стримы', value: 23, max: 50, unit: '', icon: Radio, color: '#6C5CE7' },
  ]

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Key metrics */}
        <div className="grid grid-cols-3 gap-2">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="border-border/50">
                <CardContent className="p-3 text-center">
                  <div className="size-7 rounded-lg mx-auto mb-1.5 flex items-center justify-center" style={{ backgroundColor: metric.color + '20' }}>
                    <metric.icon className="size-3.5" style={{ color: metric.color }} />
                  </div>
                  <p className="text-lg font-bold leading-tight">{metric.value}</p>
                  <p className="text-[10px] text-muted-foreground">{metric.label}</p>
                  <p className="text-[10px] font-medium" style={{ color: metric.change.startsWith('+') ? '#2ECC71' : '#E74C3C' }}>{metric.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Registration chart */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Новые регистрации (14 дней)</CardTitle>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="flex items-end gap-1 h-28">
              {registrationData.map((val, i) => (
                <div key={`reg-${i}`} className="flex-1 flex flex-col items-center gap-0.5">
                  <motion.div
                    className="w-full rounded-t-sm bg-gradient-to-t from-green-500/60 to-green-500"
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / maxReg) * 100}%` }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-1 mt-1">
              {regLabels.map((label, i) => (
                <div key={`reg-label-${i}`} className="flex-1 text-center">
                  <span className="text-[8px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity by section */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Активность по разделам</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {activityBySection.map(section => (
              <div key={section.name} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">{section.name}</span>
                  <span className="text-xs text-muted-foreground">{section.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: section.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${section.value}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Popular topics */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Популярные темы</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {popularTopics.map((topic, i) => (
              <div key={topic.name}>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-muted-foreground w-5">#{i + 1}</span>
                    <span className="text-sm">{topic.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{formatNumber(topic.posts)} постов</span>
                    <span className={cn('text-[11px] font-medium', topic.trend.startsWith('+') ? 'text-green-500' : 'text-red-500')}>
                      {topic.trend}
                    </span>
                  </div>
                </div>
                {i < popularTopics.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Server Health */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Server className="size-4 text-primary" />
              Мониторинг серверов
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {serverHealth.map(server => {
              const percentage = Math.round((server.value / server.max) * 100)
              const barColor = percentage > 80 ? '#E74C3C' : percentage > 60 ? '#F1C40F' : '#2ECC71'
              return (
                <div key={server.name} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <server.icon className="size-3.5" style={{ color: barColor }} />
                      <span className="text-xs font-medium">{server.name}</span>
                    </div>
                    <span className="text-xs font-bold">
                      {server.value}{server.unit} / {server.max}{server.unit}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: barColor }}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Kodex Seasons */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Trophy className="size-4 text-primary" />
              Сезоны Кодекса
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-3 border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Trophy className="size-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Сезон 3: «Цифровой рассвет»</p>
                  <p className="text-xs text-muted-foreground">До 1 мая 2025 • 45 дней осталось</p>
                  <div className="mt-1.5 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-primary w-[60%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-muted flex items-center justify-center">
                <Trophy className="size-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Сезон 2: «Зимняя искра»</p>
                <p className="text-xs text-muted-foreground">Завершён 1 янв 2025</p>
              </div>
            </div>
            <Button variant="outline" className="w-full" size="sm">
              <Plus className="size-3 mr-1" />
              Новый сезон
            </Button>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  )
}

// ============================================
// Tab 5: Подписки и тарифы
// ============================================
function SubscriptionsTab() {
  const [activeSection, setActiveSection] = useState<string>('plans')
  const [showPlanForm, setShowPlanForm] = useState(false)
  const [editingPlan, setEditingPlan] = useState<SubscriptionPlan | null>(null)
  const [showPromoForm, setShowPromoForm] = useState(false)

  // Plan form state
  const [planForm, setPlanForm] = useState({
    name: '', identifier: '', price: '', period: 'month' as 'month' | 'year',
    type: 'user' as 'user' | 'business' | 'creator',
    trialDays: '', requirePaymentData: false,
  })

  // Promo form state
  const [promoForm, setPromoForm] = useState({
    code: '', discountType: 'percent' as 'percent' | 'free_months',
    discountValue: '', validFrom: '', validTo: '',
    maxUsage: '', applicablePlanId: '',
  })

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = ''
    for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length))
    setPromoForm(prev => ({ ...prev, code }))
  }

  const sections = [
    { id: 'plans', title: 'Тарифы', icon: Crown },
    { id: 'promos', title: 'Промокоды', icon: Tag },
    { id: 'stats', title: 'Статистика', icon: BarChart3 },
  ]

  const totalSubscribers = subscriptionPlans.reduce((sum, p) => sum + p.activeSubscribers, 0)
  const totalRevenue = subscriptionPlans.reduce((sum, p) => sum + p.monthlyRevenue, 0)
  const avgConversion = Math.round(subscriptionPlans.filter(p => p.trialToPaidConversion > 0).reduce((sum, p) => sum + p.trialToPaidConversion, 0) / subscriptionPlans.filter(p => p.trialToPaidConversion > 0).length)

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Section tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
                activeSection === s.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              <s.icon className="size-3.5" />
              {s.title}
            </button>
          ))}
        </div>

        {/* Plans Section */}
        {activeSection === 'plans' && (
          <div className="space-y-4">
            {/* Create button */}
            <Button
              className="w-full tochka-gradient text-white border-0 font-semibold"
              onClick={() => { setShowPlanForm(true); setEditingPlan(null); setPlanForm({ name: '', identifier: '', price: '', period: 'month', type: 'user', trialDays: '', requirePaymentData: false }) }}
            >
              <Plus className="size-4 mr-2" />
              Создать тариф
            </Button>

            {/* Plan form */}
            <AnimatePresence>
              {showPlanForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="border-primary/30 bg-primary/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <Crown className="size-4 text-primary" />
                        {editingPlan ? 'Редактировать тариф' : 'Новый тариф'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-2">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] text-muted-foreground">Название</label>
                          <Input value={planForm.name} onChange={e => setPlanForm(p => ({ ...p, name: e.target.value }))} placeholder="Плюс" className="h-8 text-xs" />
                        </div>
                        <div>
                          <label className="text-[11px] text-muted-foreground">Идентификатор</label>
                          <Input value={planForm.identifier} onChange={e => setPlanForm(p => ({ ...p, identifier: e.target.value }))} placeholder="plus" className="h-8 text-xs" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] text-muted-foreground">Цена (₽)</label>
                          <Input type="number" value={planForm.price} onChange={e => setPlanForm(p => ({ ...p, price: e.target.value }))} placeholder="149" className="h-8 text-xs" />
                        </div>
                        <div>
                          <label className="text-[11px] text-muted-foreground">Период</label>
                          <div className="flex gap-2 mt-1">
                            {(['month', 'year'] as const).map(p => (
                              <button
                                key={p}
                                onClick={() => setPlanForm(prev => ({ ...prev, period: p }))}
                                className={cn(
                                  'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                                  planForm.period === p ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                )}
                              >
                                {p === 'month' ? 'Месяц' : 'Год'}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="text-[11px] text-muted-foreground mb-1 block">Тип</label>
                        <div className="flex gap-2">
                          {(['user', 'business', 'creator'] as const).map(t => (
                            <button
                              key={t}
                              onClick={() => setPlanForm(prev => ({ ...prev, type: t }))}
                              className={cn(
                                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                                planForm.type === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                              )}
                            >
                              {t === 'user' ? 'Пользователь' : t === 'business' ? 'Бизнес' : 'Креатор'}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] text-muted-foreground">Пробный период (дн.)</label>
                          <Input type="number" value={planForm.trialDays} onChange={e => setPlanForm(p => ({ ...p, trialDays: e.target.value }))} placeholder="7" min="1" max="365" className="h-8 text-xs" />
                        </div>
                        <div className="flex items-end">
                          <label className="flex items-center gap-2 text-xs cursor-pointer">
                            <input
                              type="checkbox"
                              checked={planForm.requirePaymentData}
                              onChange={e => setPlanForm(p => ({ ...p, requirePaymentData: e.target.checked }))}
                              className="rounded"
                            />
                            Требовать данные оплаты
                          </label>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1" onClick={() => setShowPlanForm(false)}>
                          <Check className="size-3.5 mr-1" />
                          Сохранить
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => setShowPlanForm(false)}>Отмена</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Plans table */}
            <Card className="border-border/50 overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Тарифные планы</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {/* Table header */}
                <div className="flex items-center px-4 py-2 bg-muted/30 text-[11px] text-muted-foreground font-medium border-b border-border">
                  <span className="flex-1">Название</span>
                  <span className="w-20 text-center">Цена</span>
                  <span className="w-16 text-center">Период</span>
                  <span className="w-20 text-center">Тип</span>
                  <span className="w-16 text-center">Статус</span>
                  <span className="w-16 text-center">Действия</span>
                </div>
                {subscriptionPlans.map(plan => (
                  <div key={plan.id} className="flex items-center px-4 h-12 hover:bg-muted/30 transition-colors border-b border-border/50 last:border-0">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{plan.name}</p>
                      <p className="text-[10px] text-muted-foreground">{plan.identifier}</p>
                    </div>
                    <span className="w-20 text-center text-sm font-medium">
                      {plan.price === 0 ? 'Бесплатно' : `${formatPrice(plan.price)} ₽`}
                    </span>
                    <span className="w-16 text-center text-xs text-muted-foreground">
                      {plan.period === 'month' ? 'Мес' : 'Год'}
                    </span>
                    <span className="w-20 text-center">
                      <Badge variant="outline" className="text-[9px]">
                        {plan.type === 'user' ? 'Польз.' : plan.type === 'business' ? 'Бизнес' : 'Креатор'}
                      </Badge>
                    </span>
                    <span className="w-16 text-center">
                      <Badge className={cn(
                        'text-[9px] border-0',
                        plan.status === 'active' ? 'bg-green-500/15 text-green-600' : 'bg-muted text-muted-foreground'
                      )}>
                        {plan.status === 'active' ? 'Активен' : 'Архив'}
                      </Badge>
                    </span>
                    <span className="w-16 flex justify-center gap-1">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => {
                        setEditingPlan(plan)
                        setShowPlanForm(true)
                        setPlanForm({
                          name: plan.name, identifier: plan.identifier, price: String(plan.price),
                          period: plan.period, type: plan.type, trialDays: String(plan.trialDays),
                          requirePaymentData: plan.requirePaymentData,
                        })
                      }}>
                        <Edit className="size-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-destructive">
                        <Trash2 className="size-3" />
                      </Button>
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Promo Codes Section */}
        {activeSection === 'promos' && (
          <div className="space-y-4">
            <Button
              className="w-full tochka-gradient text-white border-0 font-semibold"
              onClick={() => { setShowPromoForm(true); setPromoForm({ code: '', discountType: 'percent', discountValue: '', validFrom: '', validTo: '', maxUsage: '', applicablePlanId: '' }) }}
            >
              <Plus className="size-4 mr-2" />
              Создать промокод
            </Button>

            {/* Promo form */}
            <AnimatePresence>
              {showPromoForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="border-primary/30 bg-primary/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <Tag className="size-4 text-primary" />
                        Новый промокод
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-2">
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="text-[11px] text-muted-foreground">Код</label>
                          <Input value={promoForm.code} onChange={e => setPromoForm(p => ({ ...p, code: e.target.value.toUpperCase() }))} placeholder="PROMO2025" className="h-8 text-xs" />
                        </div>
                        <div className="flex items-end">
                          <Button size="sm" variant="outline" className="h-8" onClick={generateRandomCode}>
                            <Shuffle className="size-3.5 mr-1" />
                            Генерировать
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] text-muted-foreground">Тип скидки</label>
                          <div className="flex gap-2 mt-1">
                            {(['percent', 'free_months'] as const).map(t => (
                              <button
                                key={t}
                                onClick={() => setPromoForm(prev => ({ ...prev, discountType: t }))}
                                className={cn(
                                  'px-3 py-1 rounded-lg text-xs font-medium transition-all',
                                  promoForm.discountType === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                )}
                              >
                                {t === 'percent' ? '% Скидка' : '🎁 Месяцы'}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="text-[11px] text-muted-foreground">
                            {promoForm.discountType === 'percent' ? 'Скидка %' : 'Кол-во месяцев'}
                          </label>
                          <Input type="number" value={promoForm.discountValue} onChange={e => setPromoForm(p => ({ ...p, discountValue: e.target.value }))} placeholder={promoForm.discountType === 'percent' ? '20' : '1'} className="h-8 text-xs" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] text-muted-foreground">Действует с</label>
                          <Input type="date" value={promoForm.validFrom} onChange={e => setPromoForm(p => ({ ...p, validFrom: e.target.value }))} className="h-8 text-xs" />
                        </div>
                        <div>
                          <label className="text-[11px] text-muted-foreground">Действует до</label>
                          <Input type="date" value={promoForm.validTo} onChange={e => setPromoForm(p => ({ ...p, validTo: e.target.value }))} className="h-8 text-xs" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[11px] text-muted-foreground">Макс. использований</label>
                        <Input type="number" value={promoForm.maxUsage} onChange={e => setPromoForm(p => ({ ...p, maxUsage: e.target.value }))} placeholder="10000" className="h-8 text-xs" />
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1" onClick={() => setShowPromoForm(false)}>
                          <Check className="size-3.5 mr-1" />
                          Создать
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => setShowPromoForm(false)}>Отмена</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Promo codes table */}
            <Card className="border-border/50 overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Промокоды</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex items-center px-4 py-2 bg-muted/30 text-[11px] text-muted-foreground font-medium border-b border-border">
                  <span className="w-28">Код</span>
                  <span className="flex-1 text-center">Скидка</span>
                  <span className="w-28 text-center">Срок действия</span>
                  <span className="w-20 text-center">Исп.</span>
                  <span className="w-16 text-center">Статус</span>
                </div>
                {promoCodes.map(promo => (
                  <div key={promo.id} className="flex items-center px-4 h-12 hover:bg-muted/30 transition-colors border-b border-border/50 last:border-0">
                    <span className="w-28 text-sm font-mono font-medium">{promo.code}</span>
                    <span className="flex-1 text-center text-xs">
                      {promo.discountType === 'percent'
                        ? `${promo.discountValue}% скидка`
                        : `${promo.discountValue} мес. бесплатно`}
                    </span>
                    <span className="w-28 text-center text-[11px] text-muted-foreground">
                      {promo.validFrom} — {promo.validTo}
                    </span>
                    <span className="w-20 text-center text-xs">
                      {formatNumber(promo.usageCount)}/{formatNumber(promo.maxUsage)}
                    </span>
                    <span className="w-16 text-center">
                      <Badge className={cn(
                        'text-[9px] border-0',
                        promo.status === 'active' ? 'bg-green-500/15 text-green-600' :
                        promo.status === 'expired' ? 'bg-muted text-muted-foreground' :
                        'bg-red-500/15 text-red-600'
                      )}>
                        {promo.status === 'active' ? 'Активен' : promo.status === 'expired' ? 'Истёк' : 'Выкл'}
                      </Badge>
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Statistics Section */}
        {activeSection === 'stats' && (
          <div className="space-y-4">
            {/* Key metrics */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Подписчики', value: formatNumber(totalSubscribers), icon: Users, color: '#6C5CE7' },
                { label: 'Доход/мес', value: `₽${formatNumber(totalRevenue)}`, icon: DollarSign, color: '#2ECC71' },
                { label: 'Конверсия', value: `${avgConversion}%`, icon: TrendingUp, color: '#E74C3C' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="border-border/50">
                    <CardContent className="p-3 text-center">
                      <div className="size-7 rounded-lg mx-auto mb-1.5 flex items-center justify-center" style={{ backgroundColor: stat.color + '20' }}>
                        <stat.icon className="size-3.5" style={{ color: stat.color }} />
                      </div>
                      <p className="text-lg font-bold leading-tight">{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Plan statistics */}
            {subscriptionPlans.filter(p => p.price > 0).map(plan => (
              <Card key={plan.id} className="border-border/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold">{plan.name}</CardTitle>
                    <Badge variant="outline" className="text-[10px]">{formatPrice(plan.price)} ₽/{plan.period === 'month' ? 'мес' : 'год'}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Активные подписчики</span>
                    <span className="font-medium">{formatNumber(plan.activeSubscribers)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Пробный → Платный</span>
                    <span className="font-medium text-green-500">{plan.trialToPaidConversion}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Доход в месяц</span>
                    <span className="font-medium">₽{formatNumber(plan.monthlyRevenue)}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden mt-1">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${(plan.activeSubscribers / totalSubscribers) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  )
}

// ============================================
// Tab 6: Супер-админ
// ============================================
function SuperAdminTab() {
  const [features, setFeatures] = useState<Record<string, boolean>>({
    'Карта': true,
    'Маяк': true,
    'Дуэли': true,
    'Гео-сторис': true,
    'Аудио': true,
    'Магазин': true,
    'Трансляции': false,
    'Рейды': false,
    'Наставничество': true,
    'Добрые дела': true,
    'Кодекс-маркет': true,
  })

  const [limits, setLimits] = useState({
    videoLength: '60',
    longVideoLength: '900',
    groupSize: '200',
    voiceRoomSize: '10',
    fileSize: '100',
    storyLength: '15',
  })

  const [pushTitle, setPushTitle] = useState('')
  const [pushText, setPushText] = useState('')

  const toggleFeature = useCallback((name: string) => {
    setFeatures(prev => ({ ...prev, [name]: !prev[name] }))
  }, [])

  const moderatorLogs = [
    { mod: 'Админ', action: 'Заблокирован контент #4521', time: '5 мин назад', type: 'block' },
    { mod: 'Мод.Анна', action: 'Предупреждение пользователю @spammer_123', time: '20 мин назад', type: 'warn' },
    { mod: 'Админ', action: 'Отклонена жалоба #4508', time: '45 мин назад', type: 'dismiss' },
    { mod: 'Мод.Дмитрий', action: 'Заблокирован аккаунт @bot_user навсегда', time: '1 час назад', type: 'ban' },
    { mod: 'Админ', action: 'Добавлено ключевое слово «лотерея»', time: '2 часа назад', type: 'system' },
    { mod: 'Мод.Елена', action: 'Одобрен товар «Керамика» в Магазине', time: '3 часа назад', type: 'approve' },
    { mod: 'Админ', action: 'Изменён лимит длины видео на 60 сек', time: '5 часов назад', type: 'system' },
  ]

  const logTypeColor = (type: string) => {
    switch (type) {
      case 'block': return 'bg-red-500/15 text-red-600'
      case 'warn': return 'bg-amber-500/15 text-amber-600'
      case 'dismiss': return 'bg-green-500/15 text-green-600'
      case 'ban': return 'bg-red-700/15 text-red-700'
      case 'approve': return 'bg-green-500/15 text-green-600'
      case 'system': return 'bg-blue-500/15 text-blue-600'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  const logTypeLabel = (type: string) => {
    switch (type) {
      case 'block': return 'Блок'
      case 'warn': return 'Предупр.'
      case 'dismiss': return 'Отклон.'
      case 'ban': return 'Бан'
      case 'approve': return 'Одобр.'
      case 'system': return 'Система'
      default: return type
    }
  }

  const moderatorRoles = [
    { name: 'Супер-админ', count: 2, color: '#E74C3C' },
    { name: 'Админ', count: 5, color: '#6C5CE7' },
    { name: 'Модератор', count: 12, color: '#3498DB' },
    { name: 'Куратор', count: 8, color: '#2ECC71' },
  ]

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Feature Toggles */}
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-primary/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <ToggleLeft className="size-4 text-primary" />
              Функциональные тумблеры
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {Object.entries(features).map(([name, enabled], i) => (
              <div key={`feature-${name}`}>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      'size-2 rounded-full',
                      enabled ? 'bg-green-500' : 'bg-muted-foreground/30'
                    )} />
                    <span className="text-sm">{name}</span>
                  </div>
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
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-amber-500/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Settings className="size-4 text-amber-500" />
              Лимиты платформы
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Длина клипа</label>
              <Input
                type="number"
                value={limits.videoLength}
                onChange={e => setLimits(prev => ({ ...prev, videoLength: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">сек</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Длина видео (Профи)</label>
              <Input
                type="number"
                value={limits.longVideoLength}
                onChange={e => setLimits(prev => ({ ...prev, longVideoLength: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">сек</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Размер группы</label>
              <Input
                type="number"
                value={limits.groupSize}
                onChange={e => setLimits(prev => ({ ...prev, groupSize: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">чел</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Голосовая комната</label>
              <Input
                type="number"
                value={limits.voiceRoomSize}
                onChange={e => setLimits(prev => ({ ...prev, voiceRoomSize: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">чел</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Размер файла</label>
              <Input
                type="number"
                value={limits.fileSize}
                onChange={e => setLimits(prev => ({ ...prev, fileSize: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">МБ</span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-muted-foreground w-36 shrink-0">Длина гео-сторис</label>
              <Input
                type="number"
                value={limits.storyLength}
                onChange={e => setLimits(prev => ({ ...prev, storyLength: e.target.value }))}
                className="h-8 text-xs"
              />
              <span className="text-[11px] text-muted-foreground">сек</span>
            </div>
            <Button className="w-full" size="sm">
              <CheckCircle className="size-3.5 mr-1" />
              Сохранить лимиты
            </Button>
          </CardContent>
        </Card>

        {/* Moderator Roles */}
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-purple-500/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Shield className="size-4 text-purple-500" />
              Роли модераторов
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-3">
            {moderatorRoles.map(role => (
              <div key={role.name} className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full" style={{ backgroundColor: role.color }} />
                  <span className="text-sm">{role.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-[10px]">{role.count} чел</Badge>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Edit className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2" size="sm">
              <Plus className="size-3 mr-1" />
              Новая роль
            </Button>
          </CardContent>
        </Card>

        {/* Push Notifications */}
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-blue-500/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bell className="size-4 text-blue-500" />
              Push-уведомления
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <Input
              value={pushTitle}
              onChange={e => setPushTitle(e.target.value)}
              placeholder="Заголовок уведомления..."
              className="h-9 text-sm"
            />
            <Input
              value={pushText}
              onChange={e => setPushText(e.target.value)}
              placeholder="Текст уведомления для всех пользователей..."
              className="h-9 text-sm"
            />
            {/* Preview */}
            {(pushTitle || pushText) && (
              <div className="bg-muted/50 rounded-xl p-3 border border-border/50">
                <p className="text-[10px] text-muted-foreground mb-1">Предпросмотр</p>
                <div className="flex items-start gap-2">
                  <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <Bell className="size-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{pushTitle || 'Заголовок'}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{pushText || 'Текст уведомления'}</p>
                  </div>
                </div>
              </div>
            )}
            <Button className="w-full" disabled={!pushText.trim()}>
              <Send className="size-4 mr-2" />
              Отправить всем
            </Button>
          </CardContent>
        </Card>

        {/* Kodex Seasons */}
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-yellow-500/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Trophy className="size-4 text-yellow-500" />
              Сезоны Кодекса
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-3 border border-primary/20">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Trophy className="size-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Сезон 3: «Цифровой рассвет»</p>
                  <p className="text-xs text-muted-foreground">До 1 мая 2025 • 45 дней осталось</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full" size="sm">
              <Plus className="size-3 mr-1" />
              Создать новый сезон
            </Button>
          </CardContent>
        </Card>

        {/* Moderator Logs */}
        <Card className="border-border/50 overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-red-500/5 to-transparent">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="size-4 text-red-500" />
              Логи модерации
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {moderatorLogs.map((log, i) => (
              <div key={`modlog-${i}`}>
                <div className="px-4 py-2.5 flex items-start gap-2">
                  <Badge className={cn('text-[9px] border-0 shrink-0 mt-0.5', logTypeColor(log.type))}>
                    {logTypeLabel(log.type)}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs">{log.action}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-semibold text-primary">{log.mod}</span>
                      <span className="text-[10px] text-muted-foreground">{log.time}</span>
                    </div>
                  </div>
                </div>
                {i < moderatorLogs.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  )
}

// ============================================
// Minor Content Tab (Content Moderation for Minors)
// ============================================
function MinorContentTab() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'under16' | 'under18'>('all')

  // Mock minor users and their content
  const minorUsers = [
    { id: 'mu1', name: 'Алиса К.', age: 15, posts: 12, lastPost: '5 мин назад', geoBlurred: true },
    { id: 'mu2', name: 'Максим С.', age: 16, posts: 8, lastPost: '1 час назад', geoBlurred: false },
    { id: 'mu3', name: 'Даша В.', age: 14, posts: 23, lastPost: '3 часа назад', geoBlurred: true },
    { id: 'mu4', name: 'Иван Л.', age: 17, posts: 5, lastPost: 'Вчера', geoBlurred: false },
    { id: 'mu5', name: 'Полина Р.', age: 13, posts: 31, lastPost: '2 мин назад', geoBlurred: true },
  ]

  // Mock flagged content for review
  const flaggedContent = [
    { id: 'fc1', userId: 'mu5', userName: 'Полина Р.', userAge: 13, type: 'photo', text: 'Фото с геолокацией', time: '2 мин назад', priority: 'high', geoBlurred: true },
    { id: 'fc2', userId: 'mu3', userName: 'Даша В.', userAge: 14, type: 'post', text: 'Пост с личной информацией', time: '15 мин назад', priority: 'high', geoBlurred: true },
    { id: 'fc3', userId: 'mu1', userName: 'Алиса К.', userAge: 15, type: 'comment', text: 'Комментарий с контактами', time: '1 час назад', priority: 'medium', geoBlurred: true },
    { id: 'fc4', userId: 'mu2', userName: 'Максим С.', userAge: 16, type: 'post', text: 'Обычный пост', time: '2 часа назад', priority: 'low', geoBlurred: false },
  ]

  const filteredContent = flaggedContent.filter((item) => {
    if (selectedFilter === 'under16') return item.userAge < 16
    if (selectedFilter === 'under18') return item.userAge < 18
    return true
  })

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Baby className="size-4 text-primary" />
              Контент несовершеннолетних
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Посты пользователей младше 18 лет проверяются автоматически
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {flaggedContent.length} на проверке
          </Badge>
        </div>

        {/* Auto-filter notice */}
        <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="size-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Авто-фильтр</span>
          </div>
          <p className="text-[11px] text-muted-foreground pl-5">
            Для пользователей младше 16 лет геоданные автоматически размываются до уровня города
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 bg-muted/60 rounded-lg p-1">
          {[
            { key: 'all' as const, label: 'Все' },
            { key: 'under16' as const, label: 'До 16' },
            { key: 'under18' as const, label: 'До 18' },
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setSelectedFilter(option.key)}
              className={cn(
                'flex-1 px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                selectedFilter === option.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Priority Queue */}
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
            <AlertTriangle className="size-3 text-destructive" />
            Приоритетная очередь
          </h4>
          <div className="space-y-2">
            {filteredContent.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl border border-border bg-card"
              >
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    {item.type === 'photo' ? (
                      <Image className="size-4 text-primary" />
                    ) : item.type === 'comment' ? (
                      <MessageSquare className="size-4 text-primary" />
                    ) : (
                      <FileText className="size-4 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-xs font-semibold">{item.userName}</span>
                      <Badge variant="secondary" className="text-[9px] px-1 py-0">
                        <Baby className="size-2.5 mr-0.5" />
                        {item.userAge} лет
                      </Badge>
                      {item.priority === 'high' && (
                        <Badge variant="destructive" className="text-[9px] px-1 py-0">
                          Дети
                        </Badge>
                      )}
                      {item.geoBlurred && (
                        <Badge variant="outline" className="text-[9px] px-1 py-0">
                          <MapPin className="size-2.5 mr-0.5" />
                          Гео размыто
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{item.text}</p>
                    <span className="text-[10px] text-muted-foreground/60">{item.time}</span>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button size="sm" variant="outline" className="h-7 text-[10px] px-2">
                      <CheckCircle className="size-3 mr-0.5" />
                      ОК
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px] px-2 text-destructive border-destructive/30">
                      <Ban className="size-3 mr-0.5" />
                      Скрыть
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Minor Users Overview */}
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
            <Users className="size-3 text-primary" />
            Пользователи младше 18
          </h4>
          <div className="space-y-1.5">
            {minorUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-primary">{user.name[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium">{user.name}</span>
                    <Badge variant="secondary" className="text-[9px] px-1 py-0">
                      {user.age} лет
                    </Badge>
                    {user.geoBlurred && (
                      <Badge variant="outline" className="text-[9px] px-1 py-0">
                        <MapPin className="size-2.5 mr-0.5" />
                        Гео размыто
                      </Badge>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {user.posts} постов · Последний: {user.lastPost}
                  </span>
                </div>
                <Button size="sm" variant="ghost" className="h-7 text-[10px]">
                  <Eye className="size-3 mr-0.5" />
                  Профиль
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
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
    { value: 'complaints', label: 'Жалобы', icon: Flag },
    { value: 'content', label: 'Контент', icon: FileText },
    { value: 'minors', label: 'Дети', icon: Baby },
    { value: 'subscriptions', label: 'Подписки', icon: Crown },
    { value: 'analytics', label: 'Аналитика', icon: BarChart3 },
    { value: 'superadmin', label: 'Супер-админ', icon: Lock },
  ]

  return (
    <AnimatePresence>
      {adminPanelOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-background flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 rounded-full"
              onClick={() => setAdminPanelOpen(false)}
            >
              <ArrowLeft className="size-5" />
            </Button>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Shield className="size-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-base leading-tight">Администрирование</h1>
                <p className="text-[11px] text-muted-foreground">Панель управления платформой</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
            <div className="border-b border-border px-2 overflow-x-auto no-scrollbar shrink-0">
              <TabsList className="bg-transparent h-auto p-0 w-max">
                {tabs.map(tab => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex items-center gap-1.5 px-3 py-2.5 text-xs data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent rounded-none data-[state=active]:border-primary transition-colors"
                  >
                    <tab.icon className="size-3.5" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Tab Content */}
            <div className="flex-1 min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  className="h-full"
                >
                  {activeTab === 'dashboard' && <DashboardTab />}
                  {activeTab === 'complaints' && <ComplaintsTab />}
                  {activeTab === 'content' && <ContentTab />}
                  {activeTab === 'minors' && <MinorContentTab />}
                  {activeTab === 'subscriptions' && <SubscriptionsTab />}
                  {activeTab === 'analytics' && <AnalyticsTab />}
                  {activeTab === 'superadmin' && <SuperAdminTab />}
                </motion.div>
              </AnimatePresence>
            </div>
          </Tabs>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
