'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  MessageCircle,
  Phone,
  Heart,
  Radio,
  Share2,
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
  X,
  QrCode,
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
  DialogClose,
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
      className="flex flex-col items-center p-2 rounded-xl hover:bg-muted/50 transition-colors"
    >
      <span className="text-base font-bold">{formatNumber(displayValue)}</span>
      <span className="text-[10px] text-muted-foreground leading-tight text-center">
        {label}
      </span>
    </button>
  );
}

export function ProfileScreen() {
  const { currentUser } = useAppStore();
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
            className="h-[120px] w-full tochka-gradient relative overflow-hidden"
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

        {/* Kodex Progress Bar */}
        <div className="px-4 pb-3">
          <div className="w-full">
            <Progress
              value={kodexProgress.percentage}
              className="h-1 rounded-full"
            />
            <p className="text-[11px] text-muted-foreground mt-1">
              {currentUser.kodexPoints} / {kodexProgress.next} очков
            </p>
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
            {/* Share Profile with QR Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex-1 h-9 text-sm">
                  <Share2 className="w-4 h-4" />
                  Поделиться профилем
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[320px]">
                <DialogHeader>
                  <DialogTitle>Поделиться профилем</DialogTitle>
                </DialogHeader>
                <div className="qr-code-container">
                  <QrCode className="size-32 text-[#6C5CE7]" strokeWidth={1} />
                  <p className="text-sm font-semibold">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button variant="outline" className="flex-1 text-sm" size="sm">
                    <Share2 className="w-3.5 h-3.5" />
                    Ссылка
                  </Button>
                  <Button className="flex-1 text-sm bg-[#6C5CE7] hover:bg-[#6C5CE7]/90" size="sm">
                    Скопировать
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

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
          </div>
        </div>
      </div>
    </div>
  );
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
  const { currentUser } = useAppStore();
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
