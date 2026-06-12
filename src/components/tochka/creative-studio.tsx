'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  FolderOpen,
  BarChart3,
  DollarSign,
  Users,
  Eye,
  TrendingUp,
  Wallet,
  Heart,
  Gift,
  HandshakeIcon,
  Search,
  FileVideo,
  FileText,
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Music,
  Image as ImageIcon,
  Calendar,
  MessageCircle,
  Send,
  ChevronRight,
  Star,
  MapPin,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Grid3X3,
  List,
  Sparkles,
  Store,
  Target,
  CreditCard,
  ExternalLink,
  X,
  Edit,
  Play,
  Pause,
  Mic,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { cn, formatNumber } from '@/lib/utils-tochka';

// --------------------------------------------
// Studio Tab type
// --------------------------------------------
type StudioTab = 'projects' | 'analytics' | 'monetization' | 'collaborations';

const studioTabs: { id: StudioTab; label: string; icon: React.ElementType }[] = [
  { id: 'projects', label: 'Проекты', icon: FolderOpen },
  { id: 'analytics', label: 'Аналитика', icon: BarChart3 },
  { id: 'monetization', label: 'Доход', icon: DollarSign },
  { id: 'collaborations', label: 'Коллаб.', icon: HandshakeIcon },
];

// --------------------------------------------
// Mock projects data
// --------------------------------------------
const mockProjects = [
  { id: 'p1', title: 'Закат на Красной площади', type: 'video', status: 'published', views: 2340, likes: 189, date: '2 мар', thumbnail: '' },
  { id: 'p2', title: 'Фотопрогулка по Москве', type: 'photo', status: 'published', views: 1890, likes: 234, date: '28 фев', thumbnail: '' },
  { id: 'p3', title: 'Обзор новой камеры', type: 'video', status: 'draft', views: 0, likes: 0, date: 'Черновик', thumbnail: '' },
  { id: 'p4', title: 'Подкаст о дизайне', type: 'audio', status: 'published', views: 560, likes: 45, date: '25 фев', thumbnail: '' },
  { id: 'p5', title: 'Стрит-арт на Винзаводе', type: 'photo', status: 'draft', views: 0, likes: 0, date: 'Черновик', thumbnail: '' },
  { id: 'p6', title: 'Туториал по монтажу', type: 'video', status: 'published', views: 4200, likes: 567, date: '20 фев', thumbnail: '' },
  { id: 'p7', title: 'Музыкальный набросок', type: 'audio', status: 'draft', views: 0, likes: 0, date: 'Черновик', thumbnail: '' },
  { id: 'p8', title: 'Рецепт борща', type: 'video', status: 'published', views: 6780, likes: 890, date: '15 фев', thumbnail: '' },
];

// --------------------------------------------
// Mock analytics data
// --------------------------------------------
const analyticsData = {
  views: 45200,
  followers: 1234,
  income: 15600,
  engagement: 8.7,
  viewsChart: [32, 45, 28, 56, 42, 68, 54, 72, 48, 63, 85, 71, 92, 78],
  followersChart: [10, 12, 9, 15, 14, 18, 16, 22, 20, 25, 23, 28, 26, 30],
  incomeChart: [800, 1200, 600, 1500, 900, 1800, 1400, 2100, 1200, 1600, 2400, 1800, 2800, 2200],
  chartLabels: ['1 мар', '', '3 мар', '', '5 мар', '', '7 мар', '', '9 мар', '', '11 мар', '', '13 мар', '14 мар'],
  geography: [
    { city: 'Москва', percent: 35 },
    { city: 'Санкт-Петербург', percent: 18 },
    { city: 'Новосибирск', percent: 8 },
    { city: 'Екатеринбург', percent: 7 },
    { city: 'Казань', percent: 6 },
    { city: 'Другие', percent: 26 },
  ],
  topContent: [
    { title: 'Рецепт борща', views: 6780, type: 'video' },
    { title: 'Туториал по монтажу', views: 4200, type: 'video' },
    { title: 'Закат на Красной площади', views: 2340, type: 'video' },
    { title: 'Фотопрогулка по Москве', views: 1890, type: 'photo' },
    { title: 'Подкаст о дизайне', views: 560, type: 'audio' },
  ],
};

// --------------------------------------------
// Mock collaboration data
// --------------------------------------------
const incomingRequests = [
  { id: 'cr1', user: 'Мария Иванова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', type: 'Совместный клип', message: 'Привет! Давай снимем дуэт на трендовую музыку?' },
  { id: 'cr2', user: 'Дарья Николаева', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья', type: 'Иллюстрации к посту', message: 'Могу нарисовать обложку для твоего подкаста!' },
  { id: 'cr3', user: 'Артём Белов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём', type: 'Подкаст интервью', message: 'Хочу пригласить тебя в гости на подкаст о креаторах' },
];

const outgoingRequests = [
  { id: 'or1', user: 'Ольга Кузнецова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга', type: 'Фотосессия', status: 'Ожидает' },
  { id: 'or2', user: 'Никита Соколов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Никита', type: 'Музыка для видео', status: 'Принято' },
];

const collabCalendar = [
  { date: '5 мар', event: 'Дуэт с Марией', type: 'clip', time: '15:00' },
  { date: '8 мар', event: 'Совместный эфир', type: 'stream', time: '20:00' },
  { date: '12 мар', event: 'Подкаст с Артёмом', type: 'podcast', time: '18:00' },
  { date: '15 мар', event: 'Фотосессия с Ольгой', type: 'photo', time: '12:00' },
];

const collabChat = [
  { id: 'msg1', user: 'Мария Иванова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', text: 'Как насчёт снять дуэт на музыку из трендов?', time: '10:30' },
  { id: 'msg2', user: 'Вы', avatar: '', text: 'Отличная идея! Какой трек выберем?', time: '10:32', isOwn: true },
  { id: 'msg3', user: 'Мария Иванова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', text: 'Давай последний хит из топа, я скину ссылку', time: '10:33' },
  { id: 'msg4', user: 'Вы', avatar: '', text: 'Жду! Запишу свою часть вечером', time: '10:35', isOwn: true },
];

// --------------------------------------------
// Mock monetization data
// --------------------------------------------
const subscriptionLevels = [
  { id: 'sub1', name: 'Базовая', price: 99, subscribers: 45, color: '#6C5CE7', features: ['Эксклюзивные посты', 'Ранний доступ'] },
  { id: 'sub2', name: 'Премиум', price: 299, subscribers: 23, color: '#E74C3C', features: ['Все из Базовой', 'Личные чаты', 'Стикеры'] },
  { id: 'sub3', name: 'VIP', price: 599, subscribers: 8, color: '#F1C40F', features: ['Все из Премиум', 'Видео-звонки', 'Мерч'] },
];

const donationGoals = [
  { id: 'g1', name: 'Новая камера', current: 12000, target: 50000, emoji: '📷' },
  { id: 'g2', name: 'Микрофон для подкаста', current: 8500, target: 15000, emoji: '🎤' },
  { id: 'g3', name: 'Освещение для студии', current: 3200, target: 20000, emoji: '💡' },
];

const shopProducts = [
  { id: 'sp1', name: 'Мини-курс «Монтаж для начинающих»', price: 490, sold: 34, type: 'course' },
  { id: 'sp2', name: 'Пресеты для Lightroom', price: 199, sold: 89, type: 'digital' },
  { id: 'sp3', name: 'Стикерпак «Креатор»', price: 99, sold: 156, type: 'stickers' },
];

// --------------------------------------------
// Projects Tab
// --------------------------------------------
function ProjectsTab() {
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredProjects = mockProjects.filter(p => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  const statusBadge = (status: string) => {
    if (status === 'published') {
      return (
        <Badge variant="default" className="text-[10px] gap-1 bg-green-600/90 text-white border-0">
          <CheckCircle2 className="size-3" /> Опубликован
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="text-[10px] gap-1">
        <Clock className="size-3" /> Черновик
      </Badge>
    );
  };

  const typeIcon = (type: string) => {
    switch (type) {
      case 'video': return <FileVideo className="size-4 text-primary" />;
      case 'photo': return <ImageIcon className="size-4 text-primary" />;
      case 'audio': return <Mic className="size-4 text-primary" />;
      default: return <FileText className="size-4 text-primary" />;
    }
  };

  const typeBgColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-500/10';
      case 'photo': return 'bg-green-500/10';
      case 'audio': return 'bg-purple-500/10';
      default: return 'bg-primary/10';
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Create new button */}
        <Button
          className="w-full tochka-gradient text-white border-0 font-semibold"
          size="lg"
          onClick={() => setShowCreateModal(!showCreateModal)}
        >
          <Plus className="size-4 mr-2" />
          Создать новый
        </Button>

        {/* Create format selector */}
        <AnimatePresence>
          {showCreateModal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-primary/20 bg-primary/5 overflow-hidden">
                <CardContent className="p-4">
                  <p className="text-xs font-semibold mb-3 text-primary">Выберите формат</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: FileVideo, label: 'Клип', desc: 'До 60 сек' },
                      { icon: ImageIcon, label: 'Пост', desc: 'Фото + текст' },
                      { icon: Mic, label: 'Аудио', desc: 'Подкаст' },
                      { icon: Play, label: 'Видео', desc: 'До 15 мин' },
                      { icon: Sparkles, label: 'Сторис', desc: '24 часа' },
                      { icon: Music, label: 'Музыка', desc: 'Для клипов' },
                    ].map(format => (
                      <button
                        key={format.label}
                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-background hover:bg-accent transition-colors border border-border/50"
                        onClick={() => setShowCreateModal(false)}
                      >
                        <format.icon className="size-5 text-primary" />
                        <span className="text-xs font-medium">{format.label}</span>
                        <span className="text-[10px] text-muted-foreground">{format.desc}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filter and view controls */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {([
              { value: 'all', label: 'Все' },
              { value: 'published', label: 'Опубликованные' },
              { value: 'draft', label: 'Черновики' },
            ] as const).map(f => (
              <button
                key={f.value}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                  filter === f.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-accent'
                )}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button
              className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent')}
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="size-4" />
            </button>
            <button
              className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent')}
              onClick={() => setViewMode('list')}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-2">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="tochka-card overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Thumbnail area */}
                <div className={cn('h-24 flex items-center justify-center relative', typeBgColor(project.type))}>
                  {typeIcon(project.type)}
                  {project.status === 'draft' && (
                    <div className="absolute top-1.5 right-1.5">
                      <Badge variant="secondary" className="text-[9px] gap-0.5 px-1.5 py-0">
                        <Clock className="size-2.5" /> Черновик
                      </Badge>
                    </div>
                  )}
                  {project.status === 'published' && (
                    <div className="absolute top-1.5 right-1.5">
                      <Badge className="text-[9px] gap-0.5 px-1.5 py-0 bg-green-600/90 text-white border-0">
                        <CheckCircle2 className="size-2.5" /> Готов
                      </Badge>
                    </div>
                  )}
                </div>
                {/* Info */}
                <div className="p-2.5">
                  <p className="text-xs font-medium truncate">{project.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] text-muted-foreground">{project.date}</span>
                    {project.views > 0 && (
                      <div className="flex items-center gap-0.5 text-muted-foreground">
                        <Eye className="size-2.5" />
                        <span className="text-[10px] font-medium">{formatNumber(project.views)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="tochka-card p-3 flex items-center gap-3 cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={cn('size-11 rounded-xl flex items-center justify-center shrink-0', typeBgColor(project.type))}>
                  {typeIcon(project.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{project.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {statusBadge(project.status)}
                    <span className="text-[11px] text-muted-foreground">{project.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {project.views > 0 && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Eye className="size-3.5" />
                      <span className="text-xs font-medium">{formatNumber(project.views)}</span>
                    </div>
                  )}
                  {project.likes > 0 && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Heart className="size-3.5" />
                      <span className="text-xs font-medium">{formatNumber(project.likes)}</span>
                    </div>
                  )}
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                    <Edit className="size-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Analytics Tab
// --------------------------------------------
function AnalyticsTab() {
  const [period, setPeriod] = useState<'7' | '30' | '90'>('7');
  const [chartType, setChartType] = useState<'views' | 'followers' | 'income'>('views');

  const chartData = chartType === 'views' ? analyticsData.viewsChart
    : chartType === 'followers' ? analyticsData.followersChart
    : analyticsData.incomeChart;
  const maxVal = Math.max(...chartData);

  const chartColor = chartType === 'views' ? 'from-blue-500/60 to-blue-500'
    : chartType === 'followers' ? 'from-green-500/60 to-green-500'
    : 'from-amber-500/60 to-amber-500';

  const metrics = [
    { label: 'Просмотров', value: formatNumber(analyticsData.views), icon: Eye, color: 'text-blue-500', change: '+12%' },
    { label: 'Подписчиков', value: formatNumber(analyticsData.followers), icon: Users, color: 'text-green-500', change: '+5%' },
    { label: 'Доход', value: formatNumber(analyticsData.income) + ' ₽', icon: Wallet, color: 'text-amber-500', change: '+8%' },
    { label: 'Вовлечённость', value: analyticsData.engagement + '%', icon: Heart, color: 'text-rose-500', change: '+2%' },
  ];

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Period selector */}
        <div className="flex gap-2">
          {(['7', '30', '90'] as const).map((p) => (
            <button
              key={`period-${p}`}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                period === p
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-accent'
              )}
              onClick={() => setPeriod(p)}
            >
              {p === '7' ? '7 дней' : p === '30' ? '30 дней' : '90 дней'}
            </button>
          ))}
        </div>

        {/* Metrics cards */}
        <div className="grid grid-cols-2 gap-2">
          {metrics.map((metric) => (
            <Card key={metric.label} className="border-border/50">
              <CardContent className="p-3">
                <div className="flex items-center gap-2 mb-1">
                  <metric.icon className={cn('size-4', metric.color)} />
                  <span className="text-[11px] text-muted-foreground">{metric.label}</span>
                </div>
                <p className="text-lg font-bold">{metric.value}</p>
                <p className="text-[10px] font-medium text-green-500">{metric.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">
                {chartType === 'views' ? 'Просмотры' : chartType === 'followers' ? 'Динамика подписчиков' : 'Доходы'}
              </CardTitle>
            </div>
            <div className="flex gap-1.5 mt-1">
              {([
                { value: 'views' as const, label: 'Просмотры' },
                { value: 'followers' as const, label: 'Подписчики' },
                { value: 'income' as const, label: 'Доход' },
              ]).map(ct => (
                <button
                  key={ct.value}
                  className={cn(
                    'px-2.5 py-1 rounded-full text-[10px] font-medium transition-all',
                    chartType === ct.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-accent'
                  )}
                  onClick={() => setChartType(ct.value)}
                >
                  {ct.label}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="flex items-end gap-1 h-32">
              {chartData.map((val, idx) => (
                <div key={`chart-bar-${idx}`} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    className={cn('w-full rounded-t-sm bg-gradient-to-t', chartColor)}
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / maxVal) * 100}%` }}
                    transition={{ delay: idx * 0.03, duration: 0.3 }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-1 mt-1">
              {analyticsData.chartLabels.map((label, idx) => (
                <div key={`chart-label-${idx}`} className="flex-1 text-center">
                  <span className="text-[8px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Geography */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              География аудитории
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {analyticsData.geography.map(geo => (
              <div key={geo.city} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">{geo.city}</span>
                  <span className="text-xs text-muted-foreground">{geo.percent}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${geo.percent}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top content breakdown */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="size-4 text-primary" />
              Лучший контент
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {analyticsData.topContent.map((content, i) => (
              <div key={content.title}>
                <div className="flex items-center gap-3 px-4 py-2.5">
                  <span className="text-xs font-bold text-muted-foreground w-5">#{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{content.title}</p>
                    <Badge variant="secondary" className="text-[9px] mt-0.5">{content.type}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                    <Eye className="size-3" />
                    <span className="text-xs font-medium">{formatNumber(content.views)}</span>
                  </div>
                </div>
                {i < analyticsData.topContent.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Monetization Tab
// --------------------------------------------
function MonetizationTab() {
  const [monetizationSection, setMonetizationSection] = useState<'overview' | 'subscriptions' | 'donations' | 'partner' | 'shop'>('overview');

  const sections = [
    { id: 'overview' as const, label: 'Обзор', icon: DollarSign },
    { id: 'subscriptions' as const, label: 'Подписки', icon: Star },
    { id: 'donations' as const, label: 'Донаты', icon: Gift },
    { id: 'partner' as const, label: 'Партнёрка', icon: HandshakeIcon },
    { id: 'shop' as const, label: 'Магазин', icon: Store },
  ];

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Section tabs */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {sections.map(s => (
            <button
              key={s.id}
              onClick={() => setMonetizationSection(s.id)}
              className={cn(
                'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap',
                monetizationSection === s.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-accent'
              )}
            >
              <s.icon className="size-3" />
              {s.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {monetizationSection === 'overview' && (
          <>
            {/* Earnings summary */}
            <div className="tochka-card p-4 tochka-gradient text-white rounded-2xl">
              <p className="text-sm font-medium opacity-80">Общий доход</p>
              <p className="text-3xl font-bold mt-1">15 600 ₽</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="size-3.5" />
                <span className="text-xs font-medium">+12% за месяц</span>
              </div>
              <Separator className="my-3 bg-white/20" />
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <p className="text-[10px] opacity-70">Подписки</p>
                  <p className="text-sm font-bold">8 200 ₽</p>
                </div>
                <div>
                  <p className="text-[10px] opacity-70">Донаты</p>
                  <p className="text-sm font-bold">4 200 ₽</p>
                </div>
                <div>
                  <p className="text-[10px] opacity-70">Партнёрка</p>
                  <p className="text-sm font-bold">3 200 ₽</p>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-2">
              <Card className="border-border/50">
                <CardContent className="p-3 text-center">
                  <Star className="size-5 text-amber-500 mx-auto mb-1" />
                  <p className="text-lg font-bold">76</p>
                  <p className="text-[10px] text-muted-foreground">Платных подписчиков</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-3 text-center">
                  <Gift className="size-5 text-rose-500 mx-auto mb-1" />
                  <p className="text-lg font-bold">234</p>
                  <p className="text-[10px] text-muted-foreground">Донатов за месяц</p>
                </CardContent>
              </Card>
            </div>

            {/* Withdraw button */}
            <Button className="w-full tochka-gradient text-white border-0 font-semibold" size="lg">
              <Wallet className="size-4 mr-2" />
              Вывести средства
            </Button>
          </>
        )}

        {/* Subscriptions */}
        {monetizationSection === 'subscriptions' && (
          <>
            <div className="space-y-2">
              {subscriptionLevels.map(level => (
                <Card key={level.id} className="border-border/50 overflow-hidden">
                  <div className="h-1" style={{ backgroundColor: level.color }} />
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="size-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: level.color + '20' }}>
                          <Star className="size-4" style={{ color: level.color }} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{level.name}</p>
                          <p className="text-xs text-muted-foreground">{level.subscribers} подписчиков</p>
                        </div>
                      </div>
                      <p className="text-lg font-bold">{level.price} ₽<span className="text-xs font-normal text-muted-foreground">/мес</span></p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {level.features.map(f => (
                        <Badge key={f} variant="secondary" className="text-[10px]">{f}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                        <Edit className="size-3 mr-1" /> Изменить
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-xs text-destructive border-destructive/30">
                        Удалить
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Button className="w-full" variant="outline">
              <Plus className="size-4 mr-2" /> Добавить уровень
            </Button>
          </>
        )}

        {/* Donations */}
        {monetizationSection === 'donations' && (
          <>
            {/* Donation settings */}
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                    <Gift className="size-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Донаты</p>
                    <p className="text-xs text-muted-foreground">Получайте поддержку от аудитории</p>
                  </div>
                  <Badge variant="default" className="bg-green-600/90 text-white border-0 text-[10px] ml-auto">
                    Активны
                  </Badge>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Получено за месяц</span>
                  <span className="text-sm font-semibold">4 200 ₽</span>
                </div>
                <Separator className="my-1" />
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Средний донат</span>
                  <span className="text-sm font-semibold">18 ₽</span>
                </div>
              </CardContent>
            </Card>

            {/* Donation goals */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                <Target className="size-3.5" />
                Цели донатов
              </p>
              <div className="space-y-2">
                {donationGoals.map(goal => {
                  const percent = Math.round((goal.current / goal.target) * 100);
                  return (
                    <Card key={goal.id} className="border-border/50">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{goal.emoji}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-sm font-medium">{goal.name}</p>
                              <span className="text-xs font-semibold">{percent}%</span>
                            </div>
                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-primary"
                                initial={{ width: 0 }}
                                animate={{ width: `${percent}%` }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-[10px] text-muted-foreground">{goal.current.toLocaleString('ru-RU')} ₽</span>
                              <span className="text-[10px] text-muted-foreground">из {goal.target.toLocaleString('ru-RU')} ₽</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
            <Button className="w-full" variant="outline">
              <Plus className="size-4 mr-2" /> Новая цель
            </Button>
          </>
        )}

        {/* Partner program */}
        {monetizationSection === 'partner' && (
          <>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <HandshakeIcon className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Партнёрская программа</p>
                    <p className="text-xs text-muted-foreground">Рекомендуйте Точку и зарабатывайте</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm">Рефералы</span>
                    <span className="text-sm font-semibold">23 пользователя</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm">Доход от рефералов</span>
                    <span className="text-sm font-semibold">3 400 ₽</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm">Комиссия</span>
                    <span className="text-sm font-semibold">15%</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm">Доля автора</span>
                    <span className="text-sm font-semibold text-green-500">80%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Условия</p>
                <ul className="space-y-1.5">
                  <li className="text-xs flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 text-green-500 shrink-0 mt-0.5" />
                    Получайте 80% от дохода с рекламы на вашем контенте
                  </li>
                  <li className="text-xs flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 text-green-500 shrink-0 mt-0.5" />
                    Приглашайте друзей и получайте бонус за каждого
                  </li>
                  <li className="text-xs flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 text-green-500 shrink-0 mt-0.5" />
                    Вывод средств от 1000 ₽ на карту самозанятого
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Button className="w-full tochka-gradient text-white border-0 font-semibold">
              <Wallet className="size-4 mr-2" />
              Вывести средства
            </Button>
          </>
        )}

        {/* Shop management */}
        {monetizationSection === 'shop' && (
          <>
            <Card className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                    <Store className="size-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Ваша витрина</p>
                    <p className="text-xs text-muted-foreground">Управляйте товарами и услугами</p>
                  </div>
                  <Badge variant="default" className="bg-green-600/90 text-white border-0 text-[10px] ml-auto">
                    Активна
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-2">
              {shopProducts.map(product => (
                <Card key={product.id} className="border-border/50">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                        {product.type === 'course' && <FileVideo className="size-5 text-primary" />}
                        {product.type === 'digital' && <ImageIcon className="size-5 text-primary" />}
                        {product.type === 'stickers' && <Sparkles className="size-5 text-primary" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{product.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-semibold">{product.price} ₽</span>
                          <span className="text-[10px] text-muted-foreground">{product.sold} продаж</span>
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

            <Button className="w-full" variant="outline">
              <Plus className="size-4 mr-2" /> Добавить товар
            </Button>
          </>
        )}
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Collaborations Tab
// --------------------------------------------
function CollaborationsTab() {
  const [collabSection, setCollabSection] = useState<'requests' | 'chat' | 'calendar'>('requests');
  const [chatInput, setChatInput] = useState('');

  const collabSections = [
    { id: 'requests' as const, label: 'Запросы', icon: Users },
    { id: 'chat' as const, label: 'Чат', icon: MessageCircle },
    { id: 'calendar' as const, label: 'Календарь', icon: Calendar },
  ];

  const calendarTypeIcon = (type: string) => {
    switch (type) {
      case 'clip': return <FileVideo className="size-3.5 text-red-500" />;
      case 'stream': return <Play className="size-3.5 text-purple-500" />;
      case 'podcast': return <Mic className="size-3.5 text-blue-500" />;
      case 'photo': return <ImageIcon className="size-3.5 text-green-500" />;
      default: return <Calendar className="size-3.5 text-primary" />;
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Section tabs */}
        <div className="flex gap-1.5">
          {collabSections.map(s => (
            <button
              key={s.id}
              onClick={() => setCollabSection(s.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                collabSection === s.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-accent'
              )}
            >
              <s.icon className="size-3.5" />
              {s.label}
            </button>
          ))}
        </div>

        {/* Requests */}
        {collabSection === 'requests' && (
          <>
            {/* Incoming requests */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                <ArrowDownRight className="size-3.5 text-green-500" />
                Входящие запросы
              </h3>
              <div className="space-y-2">
                {incomingRequests.map((req) => (
                  <Card key={req.id} className="border-border/50">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={req.avatar} alt={req.user} />
                          <AvatarFallback>{req.user.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{req.user}</p>
                          <Badge variant="secondary" className="text-[10px]">{req.type}</Badge>
                          <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{req.message}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="text-xs h-7 px-3 rounded-full flex-1">
                          Принять
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs h-7 px-3 rounded-full flex-1">
                          Отклонить
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Outgoing requests */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                <ArrowUpRight className="size-3.5 text-blue-500" />
                Исходящие запросы
              </h3>
              <div className="space-y-2">
                {outgoingRequests.map((req) => (
                  <Card key={req.id} className="border-border/50">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={req.avatar} alt={req.user} />
                          <AvatarFallback>{req.user.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{req.user}</p>
                          <Badge variant="secondary" className="text-[10px]">{req.type}</Badge>
                        </div>
                        <Badge className={cn(
                          'text-[10px] border-0',
                          req.status === 'Принято'
                            ? 'bg-green-500/15 text-green-600'
                            : 'bg-amber-500/15 text-amber-600'
                        )}>
                          {req.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Button className="w-full tochka-gradient text-white border-0 font-semibold">
              <Search className="size-4 mr-2" />
              Найти коллаборацию
            </Button>
          </>
        )}

        {/* Chat */}
        {collabSection === 'chat' && (
          <>
            {/* Chat header */}
            <Card className="border-border/50">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Мария" alt="Мария" />
                    <AvatarFallback>МИ</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">Мария Иванова</p>
                    <p className="text-[10px] text-green-500 flex items-center gap-1">
                      <Circle className="size-2 fill-green-500" /> Онлайн
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-[10px]">Совместный клип</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Chat messages */}
            <div className="space-y-3">
              {collabChat.map(msg => (
                <div key={msg.id} className={cn('flex gap-2', msg.isOwn && 'flex-row-reverse')}>
                  {!msg.isOwn && (
                    <Avatar className="size-7 shrink-0">
                      <AvatarImage src={msg.avatar} />
                      <AvatarFallback>{msg.user.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn(
                    'max-w-[80%] rounded-2xl px-3 py-2',
                    msg.isOwn
                      ? 'bg-primary text-primary-foreground rounded-tr-sm'
                      : 'bg-muted rounded-tl-sm'
                  )}>
                    <p className="text-xs">{msg.text}</p>
                    <p className={cn(
                      'text-[9px] mt-1',
                      msg.isOwn ? 'text-primary-foreground/60' : 'text-muted-foreground'
                    )}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat input */}
            <div className="flex gap-2 sticky bottom-0 bg-background pt-2">
              <Input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Написать сообщение..."
                className="h-9 text-sm"
                onKeyDown={e => e.key === 'Enter' && setChatInput('')}
              />
              <Button size="icon" className="h-9 w-9 shrink-0 rounded-full" disabled={!chatInput.trim()}>
                <Send className="size-4" />
              </Button>
            </div>
          </>
        )}

        {/* Calendar */}
        {collabSection === 'calendar' && (
          <>
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Calendar className="size-4 text-primary" />
                  Календарь коллабораций
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {collabCalendar.map(event => (
                  <div key={event.date + event.event} className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="text-center shrink-0 w-12">
                      <p className="text-xs font-bold">{event.date}</p>
                    </div>
                    <div className="size-8 rounded-lg bg-background flex items-center justify-center shrink-0">
                      {calendarTypeIcon(event.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.event}</p>
                      <p className="text-[11px] text-muted-foreground">{event.time}</p>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground shrink-0" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Button className="w-full" variant="outline">
              <Plus className="size-4 mr-2" /> Запланировать коллаборацию
            </Button>
          </>
        )}
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Creative Studio (main component)
// --------------------------------------------
export function CreativeStudio() {
  const { creativeStudioOpen, setCreativeStudioOpen, setCreateModalOpen } = useAppStore();
  const [activeTab, setActiveTab] = useState<StudioTab>('projects');

  const handleClose = () => {
    setCreativeStudioOpen(false);
  };

  return (
    <AnimatePresence>
      {creativeStudioOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-background flex flex-col"
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 rounded-full"
              onClick={handleClose}
            >
              <ArrowLeft className="size-5" />
            </Button>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Sparkles className="size-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-base font-bold leading-tight">Творческая студия</h1>
                <p className="text-[11px] text-muted-foreground">Управляйте контентом и аналитикой</p>
              </div>
            </div>
          </div>

          {/* Tab content */}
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
                {activeTab === 'projects' && <ProjectsTab />}
                {activeTab === 'analytics' && <AnalyticsTab />}
                {activeTab === 'monetization' && <MonetizationTab />}
                {activeTab === 'collaborations' && <CollaborationsTab />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom tab bar for studio */}
          <div className="flex items-center justify-around border-t border-border px-2 py-1 bg-background/95 backdrop-blur-sm safe-bottom shrink-0">
            {studioTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  className={cn(
                    'flex flex-col items-center justify-center gap-0.5 py-2 px-3 rounded-xl transition-colors relative',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {isActive && (
                    <motion.div
                      layoutId="studio-tab-indicator"
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className="size-5" />
                  <span className="text-[10px] font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
