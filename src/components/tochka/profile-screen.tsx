'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  MessageCircle,
  Phone,
  Heart,
  Radio,
  Bookmark,
  Play,
  Pause,
  Music,
  Edit3,
  ExternalLink,
  Grid3X3,
  Film,
  Video,
  Headphones,
  ShoppingBag,
  User,
  Users2,
  X,
  QrCode,
  TrendingUp,
  Award,
  Zap,
  Eye,
  Calendar,
  BarChart3,
  Flame,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import {
  shopProducts,
  audioTracks,
  users,
  type ShopProduct,
  type AudioTrack,
} from '@/lib/mock-data';
import {
  cn,
  formatNumber,
  getKodexLevelProgress,
  formatPrice,
  formatDuration,
} from '@/lib/utils-tochka';
import { KodexBadge } from '@/components/tochka/kodex-badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const PROFILE_TABS = ['Посты', 'Клипы', 'Видео', 'Аудио', 'Товары', 'О себе'] as const;
type ProfileTab = (typeof PROFILE_TABS)[number];

// ============================================
// Animated Counter Component
// ============================================

function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 800;
          const startTime = Date.now();

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(eased * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <button
      ref={ref}
      className="flex flex-col items-center p-2 stats-counter-hover"
    >
      <motion.span
        className="text-base font-bold counter-animated"
        key={displayValue}
        initial={{ y: -4, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {formatNumber(displayValue)}
      </motion.span>
      <span className="text-[10px] text-muted-foreground leading-tight text-center">
        {label}
      </span>
    </button>
  );
}

export function ProfileScreen() {
  const { currentUser, setQRProfileOpen, setFriendsOpen } = useAppStore();
  const [activeTab, setActiveTab] = useState<string>('Посты');
  const [isBookmarked, setIsBookmarked] = useState(false);

  const kodexProgress = getKodexLevelProgress(currentUser.kodexPoints);

  // Parallax scroll effect
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });
  const bannerScale = useTransform(scrollY, [0, 100], [1, 1.2]);
  const bannerTranslate = useTransform(scrollY, [0, 100], [0, -20]);

  return (
    <div ref={containerRef} className="w-full h-full overflow-y-auto no-scrollbar bg-background">
      <div className="min-h-full flex flex-col">
        {/* Profile Header with Parallax Banner */}
        <div className="relative">
          {/* Banner with parallax */}
          <motion.div
            className="h-[120px] w-full tochka-gradient-animated relative overflow-hidden"
            style={{ scale: bannerScale, y: bannerTranslate }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#6C5CE7]/80 to-[#a29bfe]/80" />
            <div className="absolute inset-0 opacity-10">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 40%)',
                }}
              />
            </div>
            {/* Parallax overlay gradient */}
            <div className="parallax-header-overlay" />
          </motion.div>

          {/* Avatar - overlapping banner */}
          <div className="absolute -bottom-10 left-4">
            <div className="rounded-full p-[3px] bg-background">
              <Avatar className="w-20 h-20 border-[3px] border-[#6C5CE7]">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback className="text-xl font-bold bg-[#6C5CE7]/10 text-[#6C5CE7]">
                  {currentUser.name[0]}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>

        {/* Name & Username */}
        <div className="px-4 pt-12 pb-2">
          <h1 className="text-xl font-bold">{currentUser.name}</h1>
          <p className="text-[15px] text-muted-foreground">@{currentUser.username}</p>
        </div>

        {/* Kodex Level Badge */}
        <div className="px-4 pb-2">
          <KodexBadge level={currentUser.kodexLevel} size="md" />
        </div>

        {/* Kodex Progress Bar - Gradient with animated fill */}
        <div className="px-4 pb-3">
          <div className="w-full">
            <div className="kodex-progress-gradient">
              <div
                className="fill"
                style={{ width: `${kodexProgress.percentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-1">
              <p className="text-[11px] text-muted-foreground">
                {currentUser.kodexPoints} / {kodexProgress.next} очков
              </p>
              <motion.span
                className="text-[11px] font-medium text-primary"
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
              >
                {kodexProgress.percentage}%
              </motion.span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 pb-3">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
              <MessageCircle className="w-3.5 h-3.5" />
              Написать
            </Button>
            <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
              <Phone className="w-3.5 h-3.5" />
              Позвонить
            </Button>
            <Button variant="default" size="sm" className="flex-1 h-8 text-xs">
              <Heart className="w-3.5 h-3.5" />
              Донат
            </Button>
            <Button
              size="sm"
              className="flex-1 h-8 text-xs bg-[#6C5CE7] hover:bg-[#6C5CE7]/90"
            >
              <Radio className="w-3.5 h-3.5" />
              Маяк
            </Button>
          </div>
        </div>

        {/* Stats Row with Animated Counters */}
        <div className="px-4 pb-4">
          <div className="grid grid-cols-4 gap-1">
            {[
              { value: currentUser.followers, label: 'Подписчики' },
              { value: currentUser.following, label: 'Подписки' },
              { value: currentUser.kodexPoints, label: 'Очки Кодекса' },
              { value: 24, label: 'Донаты' },
            ].map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>

        {/* Weekly Activity Heatmap */}
        <div className="px-4 pb-4">
          <WeeklyActivityHeatmap />
        </div>

        {/* Quick Stats Dashboard */}
        <div className="px-4 pb-4">
          <QuickStatsDashboard />
        </div>

        {/* Content Tabs */}
        <div className="flex-1 px-4 pb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="w-full overflow-x-auto no-scrollbar -mx-4 px-4">
              <TabsList className="w-full bg-transparent gap-0 p-0 h-auto">
                {PROFILE_TABS.map((tab) => (
                  <TabsTrigger
                    key={`profile-tab-${tab}`}
                    value={tab}
                    className={cn(
                      'flex-1 min-w-[60px] px-2 py-2.5 text-xs font-medium rounded-none border-b-2 border-transparent transition-all data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-[#6C5CE7] data-[state=active]:text-[#6C5CE7] text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {tab === 'Посты' && <Grid3X3 className="w-3.5 h-3.5 mr-1" />}
                    {tab === 'Клипы' && <Film className="w-3.5 h-3.5 mr-1" />}
                    {tab === 'Видео' && <Video className="w-3.5 h-3.5 mr-1" />}
                    {tab === 'Аудио' && <Headphones className="w-3.5 h-3.5 mr-1" />}
                    {tab === 'Товары' && <ShoppingBag className="w-3.5 h-3.5 mr-1" />}
                    {tab === 'О себе' && <User className="w-3.5 h-3.5 mr-1" />}
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`profile-content-${activeTab}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <TabsContent value="Посты" className="mt-4">
                  <PostsGrid />
                </TabsContent>

                <TabsContent value="Клипы" className="mt-4">
                  <ClipsGrid />
                </TabsContent>

                <TabsContent value="Видео" className="mt-4">
                  <VideoList />
                </TabsContent>

                <TabsContent value="Аудио" className="mt-4">
                  <AudioList />
                </TabsContent>

                <TabsContent value="Товары" className="mt-4">
                  <ProductsGrid />
                </TabsContent>

                <TabsContent value="О себе" className="mt-4">
                  <AboutSection />
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="px-4 pb-6 pt-2 border-t mt-auto">
          <div className="flex gap-2">
            {/* Share Profile with QR */}
            <Button
              variant="outline"
              className="flex-1 h-9 text-sm"
              onClick={() => { setQRProfileOpen(true) }}
            >
              <QrCode className="w-4 h-4" />
              QR-код
            </Button>

            <Button
              variant={isBookmarked ? 'default' : 'outline'}
              className={cn(
                'h-9 text-sm',
                isBookmarked && 'bg-[#6C5CE7] hover:bg-[#6C5CE7]/90'
              )}
              onClick={() => setIsBookmarked(!isBookmarked)}
            >
              <Bookmark
                className={cn('w-4 h-4', isBookmarked && 'fill-current')}
              />
              {isBookmarked ? 'В избранном' : 'В избранное'}
            </Button>

            <Button
              variant="outline"
              className="h-9 text-sm"
              onClick={() => { setFriendsOpen(true) }}
            >
              <Users2 className="w-4 h-4" />
              Друзья
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Weekly Activity Heatmap ---

function WeeklyActivityHeatmap() {
  // Generate 7 weeks x 7 days of mock activity data
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
  const activityData = Array.from({ length: 49 }, (_, i) => {
    const seed = (i * 7 + 3) % 13
    if (seed < 3) return 0 // no activity
    if (seed < 6) return 1 // low
    if (seed < 9) return 2 // medium
    if (seed < 11) return 3 // high
    return 4 // very high
  })

  const getColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-muted/30'
      case 1: return 'bg-[#6C5CE7]/20'
      case 2: return 'bg-[#6C5CE7]/40'
      case 3: return 'bg-[#6C5CE7]/65'
      case 4: return 'bg-[#6C5CE7]'
      default: return 'bg-muted/30'
    }
  }

  const totalActive = activityData.filter(d => d > 0).length
  const streak = 12 // mock streak

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="size-4 text-primary" />
          <h3 className="text-sm font-bold">Активность</h3>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Flame className="size-3 text-orange-500" />
            {streak} дней подряд
          </span>
        </div>
      </div>

      {/* Day labels */}
      <div className="flex gap-[3px] mb-1">
        <div className="w-5" />
        {['4н', '3н', '2н', '1н', ''].map((label, i) => (
          <div key={`week-label-${i}`} className="flex-1 text-center text-[8px] text-muted-foreground/50">
            {label}
          </div>
        ))}
      </div>

      {/* Heatmap grid */}
      <div className="flex gap-[3px]">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px]">
          {days.map((day, i) => (
            <div key={`day-label-${i}`} className="size-[11px] flex items-center justify-center text-[7px] text-muted-foreground/50">
              {i % 2 === 0 ? day : ''}
            </div>
          ))}
        </div>

        {/* Activity squares - 7 columns (weeks) x 7 rows (days) */}
        {Array.from({ length: 7 }, (_, weekIdx) => (
          <div key={`week-${weekIdx}`} className="flex flex-col gap-[3px] flex-1">
            {Array.from({ length: 7 }, (_, dayIdx) => {
              const idx = weekIdx * 7 + dayIdx
              const level = activityData[idx]
              return (
                <motion.div
                  key={`cell-${idx}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.008, duration: 0.2 }}
                  className={cn(
                    'size-[11px] rounded-[2px] transition-colors cursor-pointer hover:ring-1 hover:ring-primary/50',
                    getColor(level)
                  )}
                  title={`Активность: ${level > 0 ? `уровень ${level}` : 'нет'}`}
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-1 mt-2">
        <span className="text-[8px] text-muted-foreground/50">Меньше</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div key={`legend-${level}`} className={cn('size-[8px] rounded-[1px]', getColor(level))} />
        ))}
        <span className="text-[8px] text-muted-foreground/50">Больше</span>
      </div>

      {/* Stats summary */}
      <div className="flex gap-3 mt-3 pt-3 border-t border-border/50">
        <div className="flex-1 text-center">
          <p className="text-sm font-bold text-primary">{totalActive}</p>
          <p className="text-[9px] text-muted-foreground">активных дней</p>
        </div>
        <div className="flex-1 text-center">
          <p className="text-sm font-bold">{streak}</p>
          <p className="text-[9px] text-muted-foreground">серия дней</p>
        </div>
        <div className="flex-1 text-center">
          <p className="text-sm font-bold">47</p>
          <p className="text-[9px] text-muted-foreground">постов за 7 недель</p>
        </div>
      </div>
    </motion.div>
  )
}

// --- Quick Stats Dashboard ---

function QuickStatsDashboard() {
  const stats = [
    { icon: Eye, label: 'Просмотры', value: '24.5K', trend: '+12%', color: '#6C5CE7' },
    { icon: Heart, label: 'Реакции', value: '3.2K', trend: '+8%', color: '#ef4444' },
    { icon: TrendingUp, label: 'Охват', value: '18.7K', trend: '+23%', color: '#10b981' },
    { icon: BarChart3, label: 'Вовлечённость', value: '4.8%', trend: '+2%', color: '#f59e0b' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="size-4 text-primary" />
        <h3 className="text-sm font-bold">Статистика за месяц</h3>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat, idx) => (
          <motion.div
            key={`stat-${idx}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + idx * 0.05 }}
            className="relative p-3 rounded-xl bg-muted/30 border border-border/50 overflow-hidden"
          >
            {/* Subtle background decoration */}
            <div
              className="absolute top-0 right-0 w-12 h-12 rounded-full opacity-10"
              style={{ background: stat.color, transform: 'translate(30%, -30%)' }}
            />
            <div className="relative">
              <div className="flex items-center justify-between mb-1.5">
                <stat.icon className="size-4" style={{ color: stat.color }} />
                <span className="text-[10px] font-medium text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-full">
                  {stat.trend}
                </span>
              </div>
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mini bar chart */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center gap-2 mb-2">
          <Award className="size-3 text-primary" />
          <span className="text-[11px] font-medium text-muted-foreground">Активность по дням</span>
        </div>
        <div className="flex items-end gap-[3px] h-10">
          {[35, 52, 78, 45, 90, 65, 40, 85, 72, 55, 68, 92, 48, 60, 75, 88, 42, 70, 55, 82, 95, 63, 50, 78, 86, 58, 72, 45, 68, 80].map((val, i) => (
            <motion.div
              key={`bar-${i}`}
              initial={{ height: 0 }}
              animate={{ height: `${(val / 100) * 100}%` }}
              transition={{ delay: i * 0.02, duration: 0.3 }}
              className="flex-1 rounded-t-sm min-w-[2px]"
              style={{
                background: val > 80 ? '#6C5CE7' : val > 50 ? 'rgba(108, 92, 231, 0.5)' : 'rgba(108, 92, 231, 0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// --- Tab Content Components ---

function PostsGrid() {
  const postColors = [
    'from-violet-500/30 to-purple-600/30',
    'from-rose-500/30 to-pink-600/30',
    'from-amber-500/30 to-orange-600/30',
    'from-emerald-500/30 to-teal-600/30',
    'from-sky-500/30 to-blue-600/30',
    'from-fuchsia-500/30 to-pink-600/30',
    'from-lime-500/30 to-green-600/30',
    'from-cyan-500/30 to-teal-600/30',
    'from-red-500/30 to-rose-600/30',
  ];

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {postColors.map((color, i) => (
        <motion.div
          key={`post-grid-${i}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`aspect-square rounded-lg bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
        >
          <Grid3X3 className="w-5 h-5 text-white/40" />
          {i === 0 && (
            <div className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[9px] text-white/70 bg-black/30 px-1 rounded">
              <Grid3X3 className="w-2.5 h-2.5" />2
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function ClipsGrid() {
  const clipColors = [
    'from-rose-500/40 to-red-600/40',
    'from-violet-500/40 to-purple-600/40',
    'from-amber-500/40 to-yellow-600/40',
    'from-emerald-500/40 to-green-600/40',
    'from-sky-500/40 to-cyan-600/40',
    'from-fuchsia-500/40 to-pink-600/40',
  ];

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {clipColors.map((color, i) => (
        <motion.div
          key={`clip-grid-${i}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`aspect-[3/4] rounded-lg bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
        >
          <div className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
          <div className="absolute bottom-1 left-1 text-[9px] text-white/70 bg-black/30 px-1 rounded">
            0:{15 + i * 8}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function VideoList() {
  const videoColors = [
    'from-violet-600/40 to-indigo-700/40',
    'from-rose-600/40 to-red-700/40',
    'from-amber-600/40 to-orange-700/40',
  ];

  const videoTitles = [
    'Фотосъёмка в центре Москвы',
    'Обзор новых функций Точки',
    'День из жизни контент-мейкера',
  ];

  return (
    <div className="space-y-3">
      {videoColors.map((color, i) => (
        <motion.div
          key={`video-item-${i}`}
          whileHover={{ scale: 1.01 }}
          className="rounded-xl bg-gradient-to-br aspect-video flex items-center justify-center cursor-pointer relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
          }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
          <div className="relative w-12 h-12 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm">
            <Play className="w-6 h-6 text-white fill-white" />
          </div>
          <div className="absolute bottom-2 left-2 right-2">
            <p className="text-xs font-medium text-white drop-shadow-md">
              {videoTitles[i]}
            </p>
            <p className="text-[10px] text-white/60">
              {Math.floor(Math.random() * 10 + 1)}:{(i * 24 + 15).toString().padStart(2, '0')}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function AudioList() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {audioTracks.slice(0, 5).map((track) => (
        <motion.div
          key={track.id}
          whileHover={{ backgroundColor: 'var(--muted)' }}
          className="flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-colors"
          onClick={() => setPlayingId(playingId === track.id ? null : track.id)}
        >
          <div className="w-10 h-10 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center shrink-0">
            {playingId === track.id ? (
              <Pause className="w-4 h-4 text-[#6C5CE7]" />
            ) : (
              <Play className="w-4 h-4 text-[#6C5CE7] fill-[#6C5CE7]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{track.title}</p>
            <p className="text-xs text-muted-foreground truncate">{track.author}</p>
          </div>
          <span className="text-[11px] text-muted-foreground shrink-0">
            {formatDuration(track.duration)}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function ProductsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {shopProducts.slice(0, 4).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-xl border border-border overflow-hidden bg-card"
    >
      <div className="aspect-square bg-gradient-to-br from-[#6C5CE7]/10 to-[#a29bfe]/10 flex items-center justify-center">
        <ShoppingBag className="w-8 h-8 text-[#6C5CE7]/30" />
      </div>
      <div className="p-2">
        <p className="text-xs font-medium line-clamp-2 leading-tight">{product.title}</p>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs font-bold">{formatPrice(product.price)}</span>
        </div>
        <div className="flex items-center gap-0.5 mt-0.5">
          <span className="text-[10px] text-muted-foreground">
            или {product.pricePoints} очков
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function AboutSection() {
  const { currentUser, setQRProfileOpen, setFriendsOpen } = useAppStore();
  const userData = users.find((u) => u.id === currentUser.id);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(currentUser.name);
  const [editBio, setEditBio] = useState(userData?.bio || '');

  return (
    <div className="space-y-4">
      {/* Bio */}
      <div>
        <h3 className="text-sm font-semibold mb-1">О себе</h3>
        <p className="text-sm text-muted-foreground">{userData?.bio || currentUser.name}</p>
      </div>

      {/* Interests */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Интересы</h3>
        <div className="flex flex-wrap gap-1.5">
          {(userData?.interests || ['контент', 'фото']).map((interest, intIdx) => (
            <span
              key={`interest-${intIdx}-${interest}`}
              className="px-2.5 py-1 rounded-full text-xs bg-[#6C5CE7]/10 text-[#6C5CE7] font-medium"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Навыки</h3>
        <div className="flex flex-wrap gap-1.5">
          {['Фотография', 'Монтаж видео', 'Написание текстов', 'Стриминг'].map((skill, skillIdx) => (
            <span
              key={`skill-${skillIdx}-${skill}`}
              className="px-2.5 py-1 rounded-full text-xs bg-muted text-muted-foreground font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Ссылки</h3>
        <div className="space-y-1.5">
          {['t.me/alexey_p', 'instagram.com/alexey_p', 'youtube.com/@alexey'].map((link, linkIdx) => (
            <div
              key={`link-${linkIdx}-${link}`}
              className="flex items-center gap-2 text-sm text-[#6C5CE7] cursor-pointer hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {link}
            </div>
          ))}
        </div>
      </div>

      {/* Edit Profile Button with Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full mt-2">
            <Edit3 className="w-4 h-4" />
            Редактировать профиль
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Редактировать профиль</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {/* Avatar edit */}
            <div className="flex items-center gap-3">
              <Avatar className="w-16 h-16">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm" className="text-xs">
                Изменить фото
              </Button>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-name" className="text-xs font-medium">Имя</Label>
              <Input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="h-9 text-sm"
              />
            </div>

            {/* Bio */}
            <div className="space-y-1.5">
              <Label htmlFor="edit-bio" className="text-xs font-medium">О себе</Label>
              <Input
                id="edit-bio"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                className="h-9 text-sm"
              />
            </div>

            {/* Save button */}
            <Button
              className="w-full bg-[#6C5CE7] hover:bg-[#6C5CE7]/90"
              onClick={() => setEditOpen(false)}
            >
              Сохранить
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
