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
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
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
  { id: 'p1', title: 'Закат на Красной площади', type: 'video', status: 'published', views: 2340, date: '2 мар' },
  { id: 'p2', title: 'Фотопрогулка по Москве', type: 'photo', status: 'published', views: 1890, date: '28 фев' },
  { id: 'p3', title: 'Обзор новой камеры', type: 'video', status: 'draft', views: 0, date: 'Черновик' },
  { id: 'p4', title: 'Подкаст о дизайне', type: 'audio', status: 'published', views: 560, date: '25 фев' },
  { id: 'p5', title: 'Стрит-арт на Винзаводе', type: 'photo', status: 'draft', views: 0, date: 'Черновик' },
  { id: 'p6', title: 'Туториал по монтажу', type: 'video', status: 'published', views: 4200, date: '20 фев' },
];

// --------------------------------------------
// Mock analytics data
// --------------------------------------------
const analyticsData = {
  views: 45200,
  followers: 1234,
  income: 15600,
  engagement: 8.7,
  chartData: [32, 45, 28, 56, 42, 68, 54, 72, 48, 63, 85, 71, 92, 78],
  chartLabels: ['1 мар', '', '3 мар', '', '5 мар', '', '7 мар', '', '9 мар', '', '11 мар', '', '13 мар', '14 мар'],
};

// --------------------------------------------
// Mock collaboration requests
// --------------------------------------------
const incomingRequests = [
  { id: 'cr1', user: 'Мария Иванова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', type: 'Совместный клип' },
  { id: 'cr2', user: 'Дарья Николаева', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья', type: 'Иллюстрации к посту' },
  { id: 'cr3', user: 'Артём Белов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём', type: 'Подкаст интервью' },
];

const outgoingRequests = [
  { id: 'or1', user: 'Ольга Кузнецова', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга', type: 'Фотосессия' },
  { id: 'or2', user: 'Никита Соколов', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Никита', type: 'Музыка для видео' },
];

// --------------------------------------------
// Projects Tab
// --------------------------------------------
function ProjectsTab() {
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
      case 'photo': return <FileText className="size-4 text-primary" />;
      case 'audio': return <FileText className="size-4 text-primary" />;
      default: return <FileText className="size-4 text-primary" />;
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-3">
        {mockProjects.map((project) => (
          <motion.div
            key={project.id}
            className="tochka-card p-3 flex items-center gap-3"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              {typeIcon(project.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{project.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                {statusBadge(project.status)}
                <span className="text-[11px] text-muted-foreground">{project.date}</span>
              </div>
            </div>
            {project.status === 'published' && (
              <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                <Eye className="size-3.5" />
                <span className="text-xs font-medium">{formatNumber(project.views)}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Analytics Tab
// --------------------------------------------
function AnalyticsTab() {
  const [period, setPeriod] = useState<'7' | '30' | '90'>('7');
  const maxVal = Math.max(...analyticsData.chartData);

  const metrics = [
    { label: 'Просмотров', value: formatNumber(analyticsData.views), icon: Eye, color: 'text-blue-500' },
    { label: 'Подписчиков', value: formatNumber(analyticsData.followers), icon: Users, color: 'text-green-500' },
    { label: 'Доход', value: formatNumber(analyticsData.income) + ' ₽', icon: Wallet, color: 'text-amber-500' },
    { label: 'Вовлечённость', value: analyticsData.engagement + '%', icon: Heart, color: 'text-rose-500' },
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
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-accent'
              )}
              onClick={() => setPeriod(p)}
            >
              {p === '7' ? '7 дней' : p === '30' ? '30 дней' : '90 дней'}
            </button>
          ))}
        </div>

        {/* Views chart */}
        <div className="tochka-card p-4">
          <h3 className="text-sm font-semibold mb-3">Просмотры</h3>
          <div className="flex items-end gap-1 h-32">
            {analyticsData.chartData.map((val, idx) => (
              <div key={`chart-bar-${idx}`} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  className="w-full rounded-t-sm bg-primary/80"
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
        </div>

        {/* Metrics cards */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="tochka-card p-3">
              <div className="flex items-center gap-2 mb-1">
                <metric.icon className={cn('size-4', metric.color)} />
                <span className="text-[11px] text-muted-foreground">{metric.label}</span>
              </div>
              <p className="text-lg font-bold">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Monetization Tab
// --------------------------------------------
function MonetizationTab() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Earnings summary */}
        <div className="tochka-card p-4 tochka-gradient text-white">
          <p className="text-sm font-medium opacity-80">Общий доход</p>
          <p className="text-3xl font-bold mt-1">15 600 ₽</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="size-3.5" />
            <span className="text-xs font-medium">+12% за месяц</span>
          </div>
        </div>

        {/* Donation settings */}
        <div className="tochka-card p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <Gift className="size-5 text-rose-500" />
            </div>
            <div>
              <p className="text-sm font-semibold">Донаты</p>
              <p className="text-xs text-muted-foreground">Получайте поддержку от аудитории</p>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Статус</span>
            <Badge variant="default" className="bg-green-600/90 text-white border-0 text-[10px]">
              Активны
            </Badge>
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Получено за месяц</span>
            <span className="text-sm font-semibold">4 200 ₽</span>
          </div>
        </div>

        {/* Partner program */}
        <div className="tochka-card p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <HandshakeIcon className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">Партнёрская программа</p>
              <p className="text-xs text-muted-foreground">Рекомендуйте Точку и зарабатывайте</p>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Рефералы</span>
            <span className="text-sm font-semibold">23 пользователя</span>
          </div>
          <Separator className="my-2" />
          <div className="flex items-center justify-between py-2">
            <span className="text-sm">Доход от рефералов</span>
            <span className="text-sm font-semibold">3 400 ₽</span>
          </div>
        </div>

        {/* Withdraw button */}
        <Button className="w-full tochka-gradient text-white border-0 font-semibold" size="lg">
          <Wallet className="size-4 mr-2" />
          Вывести средства
        </Button>
      </div>
    </ScrollArea>
  );
}

// --------------------------------------------
// Collaborations Tab
// --------------------------------------------
function CollaborationsTab() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Incoming requests */}
        <div>
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Users className="size-4" />
            Входящие запросы
          </h3>
          <div className="space-y-2">
            {incomingRequests.map((req) => (
              <motion.div
                key={req.id}
                className="tochka-card p-3 flex items-center gap-3"
                whileTap={{ scale: 0.98 }}
              >
                <Avatar className="size-10">
                  <AvatarImage src={req.avatar} alt={req.user} />
                  <AvatarFallback>{req.user.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{req.user}</p>
                  <p className="text-xs text-muted-foreground">{req.type}</p>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" className="text-xs h-7 px-2.5 rounded-full">
                    Принять
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs h-7 px-2.5 rounded-full">
                    ✕
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Outgoing requests */}
        <div>
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Search className="size-4" />
            Исходящие запросы
          </h3>
          <div className="space-y-2">
            {outgoingRequests.map((req) => (
              <motion.div
                key={req.id}
                className="tochka-card p-3 flex items-center gap-3"
                whileTap={{ scale: 0.98 }}
              >
                <Avatar className="size-10">
                  <AvatarImage src={req.avatar} alt={req.user} />
                  <AvatarFallback>{req.user.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{req.user}</p>
                  <p className="text-xs text-muted-foreground">{req.type}</p>
                </div>
                <Badge variant="secondary" className="text-[10px]">
                  Ожидает
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Find collaboration button */}
        <Button className="w-full tochka-gradient text-white border-0 font-semibold" size="lg">
          <Search className="size-4 mr-2" />
          Найти коллаборацию
        </Button>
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
    // Don't reopen create modal when closing studio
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
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold">Творческая студия</h1>
              <p className="text-[11px] text-muted-foreground">Управляйте контентом и аналитикой</p>
            </div>
          </div>

          {/* Tab content */}
          <div className="flex-1 min-h-0">
            {activeTab === 'projects' && <ProjectsTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
            {activeTab === 'monetization' && <MonetizationTab />}
            {activeTab === 'collaborations' && <CollaborationsTab />}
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
