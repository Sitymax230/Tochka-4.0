'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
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
  Star,
  Trophy,
  Target,
  Shield,
  Rocket,
  Sparkles,
  ArrowUp,
  Clock,
  Image as ImageIcon,
  Mic,
  MapPin,
  Gift,
  Crown,
  Gem,
  Lock,
  CheckCircle2,
  ChevronRight,
  Settings,
  Share2,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import {
  shopProducts,
  audioTracks,
  users,
  type ShopProduct,
  type AudioTrack,
} from '@/lib/mock-data';
import { useUser, useUpdateUser } from '@/hooks/use-api';
import {
  cn,
  formatNumber,
  getKodexLevelProgress,
  getKodexLevelName,
  getKodexLevelColor,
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

const PROFILE_TABS = ['Посты', 'Клипы', 'Аудио', 'Избранное'] as const;
type ProfileTab = (typeof PROFILE_TABS)[number];

// ============================================
// Animated Counter Component (Enhanced)
// ============================================

function AnimatedCounter({ value, label, icon: Icon, color = '#6C5CE7' }: { value: number; label: string; icon?: React.ElementType; color?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1200;
          const startTime = Date.now();

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quintic for smoother finish
            const eased = 1 - Math.pow(1 - progress, 5);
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
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex flex-col items-center p-3 rounded-2xl bg-muted/20 border border-border/30 cursor-pointer transition-all hover:border-[#6C5CE7]/30 hover:bg-[#6C5CE7]/5 relative overflow-hidden group"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 80%, ${color}15, transparent 70%)`,
        }}
      />
      <div className="relative">
        {Icon && (
          <Icon className="w-3.5 h-3.5 mb-1" style={{ color }} />
        )}
        <motion.span
          className="text-lg font-bold block text-center"
          style={{ color }}
          key={displayValue}
          initial={{ y: -6, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {formatNumber(displayValue)}
        </motion.span>
        <span className="text-[10px] text-muted-foreground leading-tight text-center block mt-0.5">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

// ============================================
// Badge Data
// ============================================

const BADGE_DATA: Record<string, { label: string; icon: React.ElementType; color: string; description: string }> = {
  early_adopter: { label: 'Ранний', icon: Rocket, color: '#6C5CE7', description: 'Один из первых пользователей' },
  content_creator: { label: 'Креатор', icon: Sparkles, color: '#f59e0b', description: 'Создатель контента' },
  beacon_pioneer: { label: 'Маяк', icon: Radio, color: '#10b981', description: 'Пионер маяков' },
  admin: { label: 'Админ', icon: Shield, color: '#ef4444', description: 'Администратор сообщества' },
  top_clips: { label: 'Клипы', icon: Film, color: '#ec4899', description: 'Топ по клипам' },
  audio_star: { label: 'Аудио', icon: Mic, color: '#8b5cf6', description: 'Звезда аудио' },
  community_leader: { label: 'Лидер', icon: Crown, color: '#f59e0b', description: 'Лидер сообщества' },
};

// ============================================
// Achievement Data
// ============================================

const ACHIEVEMENTS = [
  { id: 'ach-1', title: 'Контент-мастер', description: 'Опубликуй 100 постов', icon: ImageIcon, progress: 0.78, current: 78, max: 100, color: '#6C5CE7' },
  { id: 'ach-2', title: 'Сердец собиратель', description: 'Получи 1000 реакций', icon: Heart, progress: 0.92, current: 920, max: 1000, color: '#ef4444' },
  { id: 'ach-3', title: 'Звезда эфира', description: 'Проведи 50 стримов', icon: Radio, progress: 0.44, current: 22, max: 50, color: '#10b981' },
  { id: 'ach-4', title: 'Путешественник', description: 'Посети 20 локаций', icon: MapPin, progress: 0.65, current: 13, max: 20, color: '#f59e0b' },
  { id: 'ach-5', title: 'Наставник', description: 'Помоги 30 новичкам', icon: Star, progress: 0.37, current: 11, max: 30, color: '#8b5cf6' },
  { id: 'ach-6', title: 'Коллекционер', description: 'Собери 10 бейджей', icon: Gem, progress: 0.57, current: 4, max: 7, color: '#ec4899' },
];

// ============================================
// Recent Activity Data
// ============================================

const RECENT_ACTIVITIES = [
  { id: 'ra-1', type: 'post' as const, text: 'Опубликовал новый пост', time: '5 мин назад', icon: ImageIcon, color: '#6C5CE7' },
  { id: 'ra-2', type: 'like' as const, text: 'Оценил клип @masha_iva', time: '22 мин назад', icon: Heart, color: '#ef4444' },
  { id: 'ra-3', type: 'badge' as const, text: 'Получил бейдж «Креатор»', time: '1 час назад', icon: Award, color: '#f59e0b' },
  { id: 'ra-4', type: 'follow' as const, text: 'Подписался на @dima_k', time: '2 часа назад', icon: User, color: '#10b981' },
  { id: 'ra-5', type: 'audio' as const, text: 'Прослушал подкаст «Технологии»', time: '3 часа назад', icon: Headphones, color: '#8b5cf6' },
  { id: 'ra-6', type: 'comment' as const, text: 'Прокомментировал пост @lena_s', time: '5 часов назад', icon: MessageCircle, color: '#6C5CE7' },
  { id: 'ra-7', type: 'level' as const, text: 'Уровень Кодекса повышен!', time: 'Вчера', icon: TrendingUp, color: '#ec4899' },
];

// ============================================
// Main Profile Screen Component
// ============================================

export function ProfileScreen() {
  const { currentUser, setQRProfileOpen, setFriendsOpen, isMinor, currentUserId } = useAppStore();
  const [activeTab, setActiveTab] = useState<string>('Посты');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Fetch user data from API, use store currentUser as fallback
  const userQuery = useUser(currentUserId || '');
  const updateUserMutation = useUpdateUser();
  const profileUser = currentUser || {
    id: 'user-1',
    name: 'Пользователь',
    username: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Точка',
    kodexLevel: 1,
    kodexPoints: 0,
    kodexLevelName: 'Новичок',
    badges: [] as string[],
    followers: 0,
    following: 0,
    isCreator: false,
    isBeaconActive: false,
  };

  const kodexProgress = getKodexLevelProgress(profileUser.kodexPoints);
  const kodexLevelColor = getKodexLevelColor(profileUser.kodexLevel);
  const kodexLevelName = getKodexLevelName(profileUser.kodexLevel);

  // Scroll container ref
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });

  // Parallax transforms
  const bannerScale = useTransform(scrollY, [0, 150], [1, 1.3]);
  const bannerTranslate = useTransform(scrollY, [0, 150], [0, -30]);
  const headerOpacity = useTransform(scrollY, [0, 80, 150], [1, 0.5, 0]);
  const avatarScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  // Scroll-to-top visibility
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setShowScrollTop(container.scrollTop > 400);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full overflow-y-auto no-scrollbar bg-background relative">
      <div className="min-h-full flex flex-col">

        {/* ============================================
            1. ANIMATED GRADIENT HEADER / COVER IMAGE
            ============================================ */}
        <div className="relative">
          <motion.div
            className="h-[180px] w-full relative overflow-hidden"
            style={{ scale: bannerScale, y: bannerTranslate }}
          >
            {/* Main gradient layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6C5CE7] via-[#a29bfe] to-[#fd79a8]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#6C5CE7]/60 via-transparent to-transparent" />

            {/* Animated floating orbs */}
            <motion.div
              className="absolute w-32 h-32 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
                top: '10%',
                left: '10%',
              }}
              animate={{
                x: [0, 15, 0],
                y: [0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-24 h-24 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                top: '50%',
                right: '5%',
              }}
              animate={{
                x: [0, -12, 0],
                y: [0, 8, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              className="absolute w-20 h-20 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)',
                bottom: '10%',
                left: '40%',
              }}
              animate={{
                x: [0, 10, 0],
                y: [0, -15, 0],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />

            {/* Geometric pattern overlay */}
            <div className="absolute inset-0 opacity-[0.06]" style={{
              backgroundImage: `
                linear-gradient(30deg, rgba(255,255,255,0.3) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.3) 87.5%),
                linear-gradient(150deg, rgba(255,255,255,0.3) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.3) 87.5%),
                linear-gradient(30deg, rgba(255,255,255,0.3) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.3) 87.5%),
                linear-gradient(150deg, rgba(255,255,255,0.3) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.3) 87.5%)
              `,
              backgroundSize: '40px 70px',
            }} />

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 45%, rgba(255,255,255,0.15) 50%, transparent 55%)',
                backgroundSize: '200% 100%',
              }}
              animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
            />

            {/* Top action buttons */}
            <motion.div
              className="absolute top-3 left-3 right-3 flex items-center justify-between z-10"
              style={{ opacity: headerOpacity }}
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center"
              >
                <Share2 className="w-4 h-4 text-white" />
              </motion.button>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center"
                >
                  <Settings className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Fade out gradient at bottom of banner */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-[1]" />

          {/* Avatar - overlapping banner */}
          <motion.div
            className="absolute -bottom-14 left-4 z-10"
            style={{ scale: avatarScale }}
          >
            <div className="relative">
              {/* Animated ring glow */}
              <motion.div
                className="absolute -inset-1 rounded-full"
                style={{
                  background: `conic-gradient(from 0deg, ${kodexLevelColor}, #a29bfe, ${kodexLevelColor})`,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <div className="rounded-full p-[3px] bg-background relative">
                <Avatar className="w-[84px] h-[84px] border-[3px] border-[#6C5CE7]">
                  <AvatarImage src={profileUser.avatar} alt={profileUser.name} />
                  <AvatarFallback className="text-xl font-bold bg-[#6C5CE7]/10 text-[#6C5CE7]">
                    {profileUser.name[0]}
                  </AvatarFallback>
                </Avatar>
              </div>
              {/* Online indicator */}
              <motion.div
                className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-500 border-[3px] border-background"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>

        {/* ============================================
            NAME, USERNAME & KODEX BADGE
            ============================================ */}
        <div className="px-4 pt-16 pb-2">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{profileUser.name}</h1>
              {profileUser.isCreator && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.5 }}
                  className="w-5 h-5 rounded-full bg-[#6C5CE7] flex items-center justify-center"
                >
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </motion.div>
              )}
            </div>
            <p className="text-[15px] text-muted-foreground">@{profileUser.username}</p>
          </motion.div>
        </div>

        {/* Kodex Level Badge */}
        <div className="px-4 pb-2">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center gap-2"
          >
            <KodexBadge level={profileUser.kodexLevel} size="md" />
            <span className="text-[11px] text-muted-foreground">
              {kodexLevelName}
            </span>
          </motion.div>
        </div>

        {/* ============================================
            3. KODEX LEVEL PROGRESS BAR (Enhanced with glow)
            ============================================ */}
        <div className="px-4 pb-3">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="w-full"
          >
            <div className="relative h-3 w-full rounded-full bg-muted/50 overflow-hidden border border-border/30">
              {/* Animated gradient fill */}
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${kodexLevelColor}, #a29bfe, ${kodexLevelColor})`,
                  backgroundSize: '200% 100%',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${kodexProgress.percentage}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* Animated shimmer on progress bar */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    backgroundSize: '200% 100%',
                  }}
                  animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full blur-sm opacity-50"
                style={{
                  background: `linear-gradient(90deg, ${kodexLevelColor}, #a29bfe)`,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${kodexProgress.percentage}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <p className="text-[11px] text-muted-foreground">
                {profileUser.kodexPoints} / {kodexProgress.next} очков
              </p>
              <motion.span
                className="text-[11px] font-semibold"
                style={{ color: kodexLevelColor }}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.3 }}
              >
                {kodexProgress.percentage}% до след. уровня
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* ============================================
            Action Buttons
            ============================================ */}
        <div className="px-4 pb-3">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex gap-2"
          >
            <Button variant="outline" size="sm" className="flex-1 h-8 text-xs gap-1 hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30 transition-all">
              <MessageCircle className="w-3.5 h-3.5" />
              Написать
            </Button>
            <Button variant="outline" size="sm" className="flex-1 h-8 text-xs gap-1 hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30 transition-all">
              <Phone className="w-3.5 h-3.5" />
              Позвонить
            </Button>
            {isMinor ? (
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs gap-1 opacity-50 cursor-not-allowed" disabled>
                <Heart className="w-3.5 h-3.5" />
                Недоступно
              </Button>
            ) : (
              <Button variant="default" size="sm" className="flex-1 h-8 text-xs gap-1">
                <Heart className="w-3.5 h-3.5" />
                Донат
              </Button>
            )}
            {isMinor ? (
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs gap-1 opacity-50 cursor-not-allowed" disabled>
                <Lock className="w-3.5 h-3.5" />
                Недоступно
              </Button>
            ) : (
              <Button
                size="sm"
                className="flex-1 h-8 text-xs gap-1 bg-[#6C5CE7] hover:bg-[#6C5CE7]/90 shadow-[0_0_12px_rgba(108,92,231,0.3)]"
              >
                <Radio className="w-3.5 h-3.5" />
                Маяк
              </Button>
            )}
          </motion.div>
          {/* Minor restrictions notice */}
          {isMinor && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-4 mt-2 p-2.5 rounded-xl bg-primary/5 border border-primary/10 flex items-center gap-2"
            >
              <Lock className="size-3.5 text-primary shrink-0" />
              <p className="text-[11px] text-muted-foreground">
                Некоторые функции ограничены до 18 лет. Подробнее в Настройках безопасности
              </p>
            </motion.div>
          )}
        </div>

        {/* ============================================
            2. STATS GRID (Enhanced with icons and colors)
            ============================================ */}
        <div className="px-4 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <div className="grid grid-cols-4 gap-2">
              <AnimatedCounter value={42} label="Посты" icon={Grid3X3} color="#6C5CE7" />
              <AnimatedCounter value={profileUser.followers} label="Подписчики" icon={Users2} color="#10b981" />
              <AnimatedCounter value={profileUser.following} label="Подписки" icon={User} color="#f59e0b" />
              <AnimatedCounter value={profileUser.kodexPoints} label="Кодекс" icon={Zap} color={kodexLevelColor} />
            </div>
          </motion.div>
        </div>

        {/* ============================================
            4. BADGES SHOWCASE (with animated hover effects)
            ============================================ */}
        <div className="px-4 pb-4">
          <BadgesShowcase badges={profileUser.badges} />
        </div>

        {/* ============================================
            5. ACTIVITY HEATMAP (12 weeks)
            ============================================ */}
        <div className="px-4 pb-4">
          <ActivityHeatmap />
        </div>

        {/* ============================================
            6. МОИ ДОСТИЖЕНИЯ (My Achievements)
            ============================================ */}
        <div className="px-4 pb-4">
          <AchievementsSection />
        </div>

        {/* ============================================
            7. ПОСЛЕДНЯЯ АКТИВНОСТЬ (Recent Activity)
            ============================================ */}
        <div className="px-4 pb-4">
          <RecentActivitySection />
        </div>

        {/* ============================================
            Quick Stats Dashboard
            ============================================ */}
        <div className="px-4 pb-4">
          <QuickStatsDashboard />
        </div>

        {/* ============================================
            8. CONTENT TABS (with animated underline indicator)
            ============================================ */}
        <div className="flex-1 px-4 pb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Custom animated tab bar */}
            <div className="relative w-full overflow-x-auto no-scrollbar -mx-4 px-4">
              <div className="flex w-full">
                {PROFILE_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <motion.button
                      key={`profile-tab-${tab}`}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        'flex-1 min-w-[70px] px-2 py-2.5 text-xs font-medium flex items-center justify-center gap-1 relative transition-colors',
                        isActive ? 'text-[#6C5CE7]' : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {tab === 'Посты' && <Grid3X3 className="w-3.5 h-3.5" />}
                      {tab === 'Клипы' && <Film className="w-3.5 h-3.5" />}
                      {tab === 'Аудио' && <Headphones className="w-3.5 h-3.5" />}
                      {tab === 'Избранное' && <Bookmark className="w-3.5 h-3.5" />}
                      {tab}
                      {isActive && (
                        <motion.div
                          layoutId="profile-tab-indicator"
                          className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-gradient-to-r from-[#6C5CE7] to-[#a29bfe]"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
              {/* Bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-border/50" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`profile-content-${activeTab}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <TabsContent value="Посты" className="mt-4">
                  <PostsGrid />
                </TabsContent>

                <TabsContent value="Клипы" className="mt-4">
                  <ClipsGrid />
                </TabsContent>

                <TabsContent value="Аудио" className="mt-4">
                  <AudioList />
                </TabsContent>

                <TabsContent value="Избранное" className="mt-4">
                  <FavoritesSection />
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>

        {/* ============================================
            Footer
            ============================================ */}
        <div className="px-4 pb-6 pt-2 border-t mt-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-2"
          >
            <Button
              variant="outline"
              className="flex-1 h-9 text-sm hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30 transition-all"
              onClick={() => { setQRProfileOpen(true) }}
            >
              <QrCode className="w-4 h-4" />
              QR-код
            </Button>

            <Button
              variant={isBookmarked ? 'default' : 'outline'}
              className={cn(
                'h-9 text-sm transition-all',
                isBookmarked
                  ? 'bg-[#6C5CE7] hover:bg-[#6C5CE7]/90 shadow-[0_0_12px_rgba(108,92,231,0.3)]'
                  : 'hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30'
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
              className="h-9 text-sm hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30 transition-all"
              onClick={() => { setFriendsOpen(true) }}
            >
              <Users2 className="w-4 h-4" />
              Друзья
            </Button>
          </motion.div>
        </div>
      </div>

      {/* ============================================
          9. SCROLL-TO-TOP BUTTON
          ============================================ */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={scrollToTop}
            className="fixed bottom-20 right-4 z-50 w-10 h-10 rounded-full bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/30 flex items-center justify-center hover:bg-[#6C5CE7]/90 transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================
// 4. Badges Showcase Component
// ============================================

function BadgesShowcase({ badges }: { badges: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const displayBadges = expanded ? badges : badges.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Award className="size-4 text-[#6C5CE7]" />
          <h3 className="text-sm font-bold">Бейджи</h3>
        </div>
        <span className="text-[11px] text-muted-foreground">{badges.length} получено</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {displayBadges.map((badgeId, idx) => {
          const badge = BADGE_DATA[badgeId];
          if (!badge) return null;
          const BadgeIcon = badge.icon;

          return (
            <motion.div
              key={`badge-${badgeId}-${idx}`}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5 + idx * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{
                scale: 1.15,
                y: -4,
                boxShadow: `0 8px 25px ${badge.color}30`,
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border cursor-pointer transition-all relative overflow-hidden group"
              style={{
                background: `${badge.color}10`,
                borderColor: `${badge.color}30`,
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${badge.color}15, transparent 70%)`,
                }}
              />
              <BadgeIcon className="w-3.5 h-3.5 relative z-10" style={{ color: badge.color }} />
              <span className="text-[11px] font-medium relative z-10" style={{ color: badge.color }}>
                {badge.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {badges.length > 4 && (
        <motion.button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 flex items-center gap-1 text-[11px] text-[#6C5CE7] font-medium"
          whileHover={{ x: 2 }}
        >
          {expanded ? 'Свернуть' : `Ещё ${badges.length - 4} бейджей`}
          <ChevronRight className="w-3 h-3" />
        </motion.button>
      )}
    </motion.div>
  );
}

// ============================================
// 5. Activity Heatmap (12 weeks)
// ============================================

function ActivityHeatmap() {
  // Generate 12 weeks x 7 days of mock activity data
  const days = ['Пн', '', 'Ср', '', 'Пт', '', 'Вс'];
  const weeks = 12;
  const totalCells = weeks * 7;

  const activityData = Array.from({ length: totalCells }, (_, i) => {
    const seed = ((i * 13 + 7) % 17);
    if (seed < 4) return 0;
    if (seed < 7) return 1;
    if (seed < 10) return 2;
    if (seed < 13) return 3;
    return 4;
  });

  const getColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-muted/30';
      case 1: return 'bg-[#6C5CE7]/20';
      case 2: return 'bg-[#6C5CE7]/40';
      case 3: return 'bg-[#6C5CE7]/65';
      case 4: return 'bg-[#6C5CE7]';
      default: return 'bg-muted/30';
    }
  };

  const totalActive = activityData.filter(d => d > 0).length;
  const streak = 18;
  const totalPosts = 63;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.55 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="size-4 text-[#6C5CE7]" />
          <h3 className="text-sm font-bold">Активность</h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Flame className="size-3.5 text-orange-500" />
          <span className="font-medium text-orange-500">{streak}</span>
          <span>дней подряд</span>
        </div>
      </div>

      {/* Week labels */}
      <div className="flex gap-[2px] mb-0.5 pl-5">
        {Array.from({ length: weeks }, (_, i) => {
          const weekNum = weeks - i;
          return (
            <div key={`week-label-${i}`} className="flex-1 text-center text-[6px] text-muted-foreground/40">
              {weekNum % 3 === 0 ? `${weekNum}н` : ''}
            </div>
          );
        })}
      </div>

      {/* Heatmap grid */}
      <div className="flex gap-[2px]">
        {/* Day labels */}
        <div className="flex flex-col gap-[2px] shrink-0">
          {days.map((day, i) => (
            <div key={`day-label-${i}`} className="w-4 h-[10px] flex items-center justify-end text-[7px] text-muted-foreground/40 pr-0.5">
              {day}
            </div>
          ))}
        </div>

        {/* Activity squares - 12 columns (weeks) x 7 rows (days) */}
        {Array.from({ length: weeks }, (_, weekIdx) => (
          <div key={`week-${weekIdx}`} className="flex flex-col gap-[2px] flex-1">
            {Array.from({ length: 7 }, (_, dayIdx) => {
              const idx = weekIdx * 7 + dayIdx;
              const level = activityData[idx];
              return (
                <motion.div
                  key={`cell-${idx}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 + idx * 0.005, duration: 0.15 }}
                  whileHover={{ scale: 1.5, zIndex: 10 }}
                  className={cn(
                    'h-[10px] rounded-[2px] transition-colors cursor-pointer',
                    getColor(level)
                  )}
                  title={`Активность: ${level > 0 ? `уровень ${level}` : 'нет'}`}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-2.5">
        <div className="flex items-center gap-1">
          <span className="text-[8px] text-muted-foreground/50">Меньше</span>
          {[0, 1, 2, 3, 4].map(level => (
            <div key={`legend-${level}`} className={cn('size-[8px] rounded-[1px]', getColor(level))} />
          ))}
          <span className="text-[8px] text-muted-foreground/50">Больше</span>
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border/50">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-1.5 rounded-lg bg-muted/20"
        >
          <p className="text-sm font-bold text-[#6C5CE7]">{totalActive}</p>
          <p className="text-[9px] text-muted-foreground">активных дней</p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-1.5 rounded-lg bg-muted/20"
        >
          <p className="text-sm font-bold text-orange-500">{streak}</p>
          <p className="text-[9px] text-muted-foreground">серия дней</p>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-1.5 rounded-lg bg-muted/20"
        >
          <p className="text-sm font-bold">{totalPosts}</p>
          <p className="text-[9px] text-muted-foreground">постов за 12 недель</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ============================================
// 6. Achievements Section
// ============================================

function AchievementsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayAchievements = showAll ? ACHIEVEMENTS : ACHIEVEMENTS.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="size-4 text-[#f59e0b]" />
          <h3 className="text-sm font-bold">Мои достижения</h3>
        </div>
        <span className="text-[11px] text-muted-foreground">{ACHIEVEMENTS.length} в прогрессе</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {displayAchievements.map((ach, idx) => {
          const AchIcon = ach.icon;
          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + idx * 0.06, type: 'spring', stiffness: 300, damping: 25 }}
              whileHover={{ scale: 1.03, y: -2 }}
              className="relative p-3 rounded-xl bg-muted/20 border border-border/30 overflow-hidden group cursor-pointer"
            >
              {/* Background accent */}
              <div
                className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-[0.06] group-hover:opacity-[0.12] transition-opacity"
                style={{
                  background: ach.color,
                  transform: 'translate(30%, -40%)',
                }}
              />

              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${ach.color}15` }}
                  >
                    <AchIcon className="w-3.5 h-3.5" style={{ color: ach.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold truncate">{ach.title}</p>
                  </div>
                </div>

                <p className="text-[9px] text-muted-foreground mb-2 leading-tight">{ach.description}</p>

                {/* Progress bar */}
                <div className="relative h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${ach.color}, ${ach.color}aa)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${ach.progress * 100}%` }}
                    transition={{ duration: 1, delay: 0.8 + idx * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                  />
                </div>

                <div className="flex items-center justify-between mt-1">
                  <span className="text-[9px] text-muted-foreground">{ach.current}/{ach.max}</span>
                  <span className="text-[9px] font-medium" style={{ color: ach.color }}>
                    {Math.round(ach.progress * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {ACHIEVEMENTS.length > 4 && (
        <motion.button
          onClick={() => setShowAll(!showAll)}
          className="mt-3 flex items-center justify-center gap-1 text-[11px] text-[#6C5CE7] font-medium w-full py-1.5 rounded-lg hover:bg-[#6C5CE7]/5 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {showAll ? 'Свернуть' : 'Показать все'}
          <motion.div
            animate={{ rotate: showAll ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-3 h-3" />
          </motion.div>
        </motion.button>
      )}
    </motion.div>
  );
}

// ============================================
// 7. Recent Activity Section
// ============================================

function RecentActivitySection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.65 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-[#6C5CE7]" />
          <h3 className="text-sm font-bold">Последняя активность</h3>
        </div>
        <motion.button
          whileHover={{ x: 2 }}
          className="text-[11px] text-[#6C5CE7] font-medium flex items-center gap-0.5"
        >
          Все
          <ChevronRight className="w-3 h-3" />
        </motion.button>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[13px] top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-[#6C5CE7]/30 via-[#6C5CE7]/15 to-transparent" />

        <div className="space-y-1">
          {RECENT_ACTIVITIES.map((activity, idx) => {
            const ActivityIcon = activity.icon;
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + idx * 0.06, duration: 0.3 }}
                className="flex items-start gap-3 relative py-1.5 group"
              >
                {/* Timeline dot */}
                <div className="relative shrink-0 mt-0.5">
                  <div
                    className="w-[27px] h-[27px] rounded-full flex items-center justify-center border z-10 relative"
                    style={{
                      background: `${activity.color}10`,
                      borderColor: `${activity.color}30`,
                    }}
                  >
                    <ActivityIcon className="w-3 h-3" style={{ color: activity.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] leading-tight group-hover:text-foreground transition-colors">
                    {activity.text}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Quick Stats Dashboard
// ============================================

function QuickStatsDashboard() {
  const stats = [
    { icon: Eye, label: 'Просмотры', value: '24.5K', trend: '+12%', color: '#6C5CE7' },
    { icon: Heart, label: 'Реакции', value: '3.2K', trend: '+8%', color: '#ef4444' },
    { icon: TrendingUp, label: 'Охват', value: '18.7K', trend: '+23%', color: '#10b981' },
    { icon: BarChart3, label: 'Вовлечённость', value: '4.8%', trend: '+2%', color: '#f59e0b' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.7 }}
      className="tochka-card p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Zap className="size-4 text-[#6C5CE7]" />
        <h3 className="text-sm font-bold">Статистика за месяц</h3>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat, idx) => (
          <motion.div
            key={`stat-${idx}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + idx * 0.05 }}
            whileHover={{ scale: 1.03, y: -2 }}
            className="relative p-3 rounded-xl bg-muted/20 border border-border/30 overflow-hidden group cursor-pointer"
          >
            {/* Subtle background decoration */}
            <div
              className="absolute top-0 right-0 w-14 h-14 rounded-full opacity-[0.06] group-hover:opacity-[0.12] transition-opacity"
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
          <Award className="size-3 text-[#6C5CE7]" />
          <span className="text-[11px] font-medium text-muted-foreground">Активность по дням</span>
        </div>
        <div className="flex items-end gap-[2px] h-10">
          {[35, 52, 78, 45, 90, 65, 40, 85, 72, 55, 68, 92, 48, 60, 75, 88, 42, 70, 55, 82, 95, 63, 50, 78, 86, 58, 72, 45, 68, 80].map((val, i) => (
            <motion.div
              key={`bar-${i}`}
              initial={{ height: 0 }}
              animate={{ height: `${(val / 100) * 100}%` }}
              transition={{ delay: 0.8 + i * 0.015, duration: 0.3 }}
              className="flex-1 rounded-t-sm min-w-[2px]"
              style={{
                background: val > 80 ? '#6C5CE7' : val > 50 ? 'rgba(108, 92, 231, 0.5)' : 'rgba(108, 92, 231, 0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Favorites Section (new tab content)
// ============================================

function FavoritesSection() {
  const favItems = [
    { type: 'post', title: 'Закат в Москве', color: 'from-amber-500/30 to-orange-600/30', icon: ImageIcon },
    { type: 'clip', title: 'Влог: день из жизни', color: 'from-rose-500/30 to-pink-600/30', icon: Film },
    { type: 'post', title: 'Фотосессия', color: 'from-violet-500/30 to-purple-600/30', icon: ImageIcon },
    { type: 'audio', title: 'Любимый трек', color: 'from-emerald-500/30 to-teal-600/30', icon: Music },
    { type: 'clip', title: 'Обзор приложения', color: 'from-sky-500/30 to-blue-600/30', icon: Film },
    { type: 'post', title: 'Путешествие', color: 'from-fuchsia-500/30 to-pink-600/30', icon: ImageIcon },
  ];

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {favItems.map((item, i) => {
        const ItemIcon = item.icon;
        return (
          <motion.div
            key={`fav-${i}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`aspect-square rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
          >
            <ItemIcon className="w-5 h-5 text-white/40" />
            <div className="absolute top-1 right-1">
              <Bookmark className="w-3 h-3 text-white/60 fill-white/60" />
            </div>
            <div className="absolute bottom-1 left-1 right-1">
              <p className="text-[8px] text-white/80 truncate">{item.title}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ============================================
// Tab Content Components
// ============================================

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
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`aspect-square rounded-lg bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
        >
          <Grid3X3 className="w-5 h-5 text-white/40" />
          {i === 0 && (
            <div className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[9px] text-white/70 bg-black/30 px-1 rounded">
              <Grid3X3 className="w-2.5 h-2.5" />2
            </div>
          )}
          {i === 3 && (
            <div className="absolute bottom-1 left-1 flex items-center gap-0.5 text-[9px] text-white/70 bg-black/30 px-1 rounded">
              <Heart className="w-2.5 h-2.5" />48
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
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`aspect-[3/4] rounded-lg bg-gradient-to-br ${color} flex items-center justify-center cursor-pointer relative overflow-hidden`}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center backdrop-blur-sm"
          >
            <Play className="w-4 h-4 text-white fill-white" />
          </motion.div>
          <div className="absolute bottom-1 left-1 text-[9px] text-white/70 bg-black/30 px-1 rounded">
            0:{15 + i * 8}
          </div>
          <div className="absolute top-1 right-1 text-[9px] text-white/70 bg-black/30 px-1 rounded flex items-center gap-0.5">
            <Eye className="w-2.5 h-2.5" />{1.2 + i * 0.5}K
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function AudioList() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="space-y-1.5">
      {audioTracks.slice(0, 5).map((track) => (
        <motion.div
          key={track.id}
          whileHover={{ x: 4, backgroundColor: 'rgba(108, 92, 231, 0.05)' }}
          className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all border border-transparent hover:border-[#6C5CE7]/20"
          onClick={() => setPlayingId(playingId === track.id ? null : track.id)}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-lg bg-[#6C5CE7]/10 flex items-center justify-center shrink-0"
          >
            {playingId === track.id ? (
              <Pause className="w-4 h-4 text-[#6C5CE7]" />
            ) : (
              <Play className="w-4 h-4 text-[#6C5CE7] fill-[#6C5CE7]" />
            )}
          </motion.div>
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

// ============================================
// About Section (kept from original for dialog)
// ============================================

function AboutSection() {
  const { currentUser, setQRProfileOpen, setFriendsOpen, isMinor } = useAppStore();
  const userData = users.find((u) => u.id === profileUser.id);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState(profileUser.name);
  const [editBio, setEditBio] = useState(userData?.bio || '');

  return (
    <div className="space-y-4">
      {/* Bio */}
      <div>
        <h3 className="text-sm font-semibold mb-1">О себе</h3>
        <p className="text-sm text-muted-foreground">{userData?.bio || profileUser.name}</p>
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
          <Button variant="outline" className="w-full mt-2 hover:bg-[#6C5CE7]/5 hover:border-[#6C5CE7]/30 transition-all">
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
                <AvatarImage src={profileUser.avatar} alt={profileUser.name} />
                <AvatarFallback>{profileUser.name[0]}</AvatarFallback>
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
