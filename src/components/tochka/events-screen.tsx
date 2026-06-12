'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Calendar,
  MapPin,
  Users,
  Clock,
  Star,
  Plus,
  Heart,
  Flame,
  Music,
  Cpu,
  Dumbbell,
  Palette,
  Utensils,
  Gamepad2,
  GraduationCap,
  X,
  Sparkles,
  TrendingUp,
  Timer,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { toast } from 'sonner';

// ============================================
// Types
// ============================================

type EventsTab = 'upcoming' | 'my' | 'popular';

type EventCategory =
  | 'Музыка'
  | 'Технологии'
  | 'Спорт'
  | 'Искусство'
  | 'Еда'
  | 'Игры'
  | 'Образование'
  | 'Волонтёрство';

interface EventParticipant {
  id: string;
  name: string;
  avatar: string;
}

interface TochkaEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  participants: EventParticipant[];
  maxParticipants: number;
  price: number; // 0 = free
  isFeatured: boolean;
  gradient: string;
  isAttending: boolean;
  isPopular?: boolean;
  trendScore?: number;
}

// ============================================
// Category config
// ============================================

const CATEGORY_CONFIG: Record<EventCategory, { icon: React.ElementType; color: string }> = {
  'Музыка': { icon: Music, color: '#E74C3C' },
  'Технологии': { icon: Cpu, color: '#6C5CE7' },
  'Спорт': { icon: Dumbbell, color: '#2ECC71' },
  'Искусство': { icon: Palette, color: '#E67E22' },
  'Еда': { icon: Utensils, color: '#F39C12' },
  'Игры': { icon: Gamepad2, color: '#9B59B6' },
  'Образование': { icon: GraduationCap, color: '#3498DB' },
  'Волонтёрство': { icon: Heart, color: '#E91E63' },
};

// ============================================
// Mock Data
// ============================================

const MOCK_EVENTS: TochkaEvent[] = [
  {
    id: 'e1',
    title: 'Неоновый фестиваль музыки',
    description: 'Крупнейший open-air фестиваль электронной музыки этого года. Три сцены, 20+ диджеев, световое шоу.',
    date: '15 марта 2026',
    time: '19:00',
    location: 'Москва, Парк Горького',
    category: 'Музыка',
    participants: [
      { id: 'p1', name: 'Анна', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна' },
      { id: 'p2', name: 'Игорь', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь' },
      { id: 'p3', name: 'Мария', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария' },
    ],
    maxParticipants: 500,
    price: 1500,
    isFeatured: true,
    gradient: 'linear-gradient(135deg, #6C5CE7 0%, #a29bfe 50%, #fd79a8 100%)',
    isAttending: false,
    isPopular: true,
    trendScore: 98,
  },
  {
    id: 'e2',
    title: 'AI Хакатон 2026',
    description: '48-часовой хакатон по искусственному интеллекту. Призовой фонд 500 000 ₽.',
    date: '22 марта 2026',
    time: '10:00',
    location: 'Москва, Технопарк Сколково',
    category: 'Технологии',
    participants: [
      { id: 'p4', name: 'Дмитрий', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий' },
      { id: 'p5', name: 'Елена', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена' },
    ],
    maxParticipants: 200,
    price: 0,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #0abde3 0%, #48dbfb 50%, #6C5CE7 100%)',
    isAttending: true,
    isPopular: true,
    trendScore: 95,
  },
  {
    id: 'e3',
    title: 'Марафон «Бег за мечтой»',
    description: 'Благотворительный марафон на 10 км. Все средства идут в фонд помощи детям.',
    date: '1 апреля 2026',
    time: '08:00',
    location: 'Санкт-Петербург, Дворцовая набережная',
    category: 'Спорт',
    participants: [
      { id: 'p6', name: 'Олег', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Олег' },
      { id: 'p7', name: 'Наталья', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья' },
      { id: 'p8', name: 'Сергей', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Сергей' },
      { id: 'p9', name: 'Татьяна', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Татьяна' },
    ],
    maxParticipants: 1000,
    price: 500,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #2ECC71 0%, #55efc4 50%, #00b894 100%)',
    isAttending: false,
    isPopular: true,
    trendScore: 88,
  },
  {
    id: 'e4',
    title: 'Выставка современного искусства',
    description: 'Экспозиция работ молодых художников России. Инсталляции, живопись, скульптура.',
    date: '10 апреля 2026',
    time: '12:00',
    location: 'Москва, ГЭС-2',
    category: 'Искусство',
    participants: [
      { id: 'p10', name: 'Виктория', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория' },
    ],
    maxParticipants: 300,
    price: 800,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #E67E22 0%, #fdcb6e 50%, #e17055 100%)',
    isAttending: true,
  },
  {
    id: 'e5',
    title: 'Гастрофестиваль «Вкусы мира»',
    description: 'Блюда от шеф-поваров 15 стран. Мастер-классы, дегустации, кулинарные баттлы.',
    date: '18 апреля 2026',
    time: '11:00',
    location: 'Казань, Кремлёвская набережная',
    category: 'Еда',
    participants: [
      { id: 'p11', name: 'Руслан', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан' },
      { id: 'p12', name: 'Дарья', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья' },
      { id: 'p13', name: 'Артём', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём' },
    ],
    maxParticipants: 400,
    price: 1200,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #F39C12 0%, #ffeaa7 50%, #fdcb6e 100%)',
    isAttending: false,
    isPopular: true,
    trendScore: 82,
  },
  {
    id: 'e6',
    title: 'Кибертурнир «Цифровая арена»',
    description: 'Турнир по Dota 2 и CS2. Призовой фонд 300 000 ₽. Стрим на главной площадке.',
    date: '25 апреля 2026',
    time: '14:00',
    location: 'Онлайн + Москва, Кибер Арена',
    category: 'Игры',
    participants: [
      { id: 'p14', name: 'Кирилл', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл' },
      { id: 'p15', name: 'Максим', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Максим' },
    ],
    maxParticipants: 256,
    price: 0,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #9B59B6 0%, #a29bfe 50%, #6C5CE7 100%)',
    isAttending: false,
    isPopular: true,
    trendScore: 91,
  },
  {
    id: 'e7',
    title: 'Мастер-класс по нейросетям',
    description: 'Практический мастер-класс по созданию AI-приложений. Для начинающих и продвинутых.',
    date: '5 мая 2026',
    time: '15:00',
    location: 'Онлайн (Zoom)',
    category: 'Образование',
    participants: [
      { id: 'p16', name: 'Павел', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Павел' },
      { id: 'p17', name: 'Яна', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Яна' },
      { id: 'p18', name: 'Лена', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Лена' },
    ],
    maxParticipants: 100,
    price: 0,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #3498DB 0%, #74b9ff 50%, #0984e3 100%)',
    isAttending: true,
  },
  {
    id: 'e8',
    title: 'Субботник «Чистый город»',
    description: 'Общегородской волонтёрский субботник. Присоединяйся и делай город чище!',
    date: '12 мая 2026',
    time: '09:00',
    location: 'Екатеринбург, Парк им. Маяковского',
    category: 'Волонтёрство',
    participants: [
      { id: 'p19', name: 'Ольга', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга' },
      { id: 'p20', name: 'Валерия', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Валерия' },
      { id: 'p21', name: 'Тимур', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Тимур' },
      { id: 'p22', name: 'Иван', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Иван' },
      { id: 'p23', name: 'Алиса', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алиса' },
    ],
    maxParticipants: 200,
    price: 0,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #E91E63 0%, #fd79a8 50%, #e84393 100%)',
    isAttending: true,
  },
  {
    id: 'e9',
    title: 'Джазовый вечер под звёздами',
    description: 'Живой джаз на открытой террасе с видом на город. Коктейли и закуски включены.',
    date: '20 мая 2026',
    time: '20:00',
    location: 'Москва, Ресторан «Высота»',
    category: 'Музыка',
    participants: [
      { id: 'p24', name: 'Виктор', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктор' },
    ],
    maxParticipants: 80,
    price: 2500,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #2d3436 0%, #636e72 50%, #b2bec3 100%)',
    isAttending: false,
    isPopular: true,
    trendScore: 76,
  },
  {
    id: 'e10',
    title: 'Йога-фестиваль «Гармония»',
    description: 'День йоги и медитации на свежем воздухе. Занятия для всех уровней.',
    date: '28 мая 2026',
    time: '07:00',
    location: 'Сочи, Парк «Ривьера»',
    category: 'Спорт',
    participants: [
      { id: 'p25', name: 'Инна', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Инна' },
      { id: 'p26', name: 'Светлана', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Светлана' },
      { id: 'p27', name: 'Роман', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Роман' },
    ],
    maxParticipants: 150,
    price: 0,
    isFeatured: false,
    gradient: 'linear-gradient(135deg, #55efc4 0%, #81ecec 50%, #00cec9 100%)',
    isAttending: false,
  },
];

// ============================================
// Countdown Timer Hook
// ============================================

function calculateTimeLeft(targetDate: string, targetTime: string) {
  const target = new Date(`${targetDate} ${targetTime}`);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useCountdown(targetDate: string, targetTime: string) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate, targetTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate, targetTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  return timeLeft;
}

// ============================================
// Countdown Display Component
// ============================================

function CountdownTimer({ date, time }: { date: string; time: string }) {
  const { days, hours, minutes, seconds } = useCountdown(date, time);

  const units = [
    { value: days, label: 'дн' },
    { value: hours, label: 'ч' },
    { value: minutes, label: 'мин' },
    { value: seconds, label: 'сек' },
  ];

  return (
    <div className="flex gap-1.5">
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-1">
          <div className="bg-[#6C5CE7]/15 rounded-lg px-2 py-1 min-w-[36px] text-center">
            <span className="text-sm font-bold text-[#6C5CE7]">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] text-muted-foreground ml-0.5">{unit.label}</span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-[#6C5CE7]/50 text-xs font-bold">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

// ============================================
// Event Card Component
// ============================================

function EventCard({
  event,
  index,
  onToggleAttendance,
}: {
  event: TochkaEvent;
  index: number;
  onToggleAttendance: (id: string) => void;
}) {
  const categoryConfig = CATEGORY_CONFIG[event.category];
  const CategoryIcon = categoryConfig.icon;
  const participantCount = event.participants.length;
  const spotsLeft = event.maxParticipants - participantCount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="tochka-card overflow-hidden"
    >
      {/* Image/gradient area */}
      <div
        className="relative h-32 overflow-hidden"
        style={{ background: event.gradient }}
      >
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <Badge
            className="text-[10px] font-semibold border-0 gap-1"
            style={{
              backgroundColor: `${categoryConfig.color}dd`,
              color: 'white',
            }}
          >
            <CategoryIcon className="w-3 h-3" />
            {event.category}
          </Badge>
        </div>

        {/* Price badge */}
        <div className="absolute top-3 right-3">
          <Badge
            className="text-[10px] font-semibold border-0"
            style={{
              backgroundColor: 'rgba(0,0,0,0.4)',
              color: 'white',
              backdropFilter: 'blur(4px)',
            }}
          >
            {event.price === 0 ? 'Бесплатно' : `${event.price.toLocaleString()} ₽`}
          </Badge>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
        <div className="absolute -top-3 -left-3 w-16 h-16 rounded-full bg-white/5" />
        <div className="absolute bottom-3 right-3">
          <Calendar className="w-5 h-5 text-white/30" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-sm leading-tight line-clamp-2">{event.title}</h3>

        {/* Date & Time */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>{event.date}, {event.time}</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>

        {/* Participants row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {event.participants.slice(0, 3).map((p, pIdx) => (
                <Avatar
                  key={p.id}
                  className="w-6 h-6 border-2 border-background"
                  style={{ zIndex: 10 - pIdx }}
                >
                  <AvatarImage src={p.avatar} alt={p.name} />
                  <AvatarFallback className="text-[8px]">{p.name[0]}</AvatarFallback>
                </Avatar>
              ))}
              {participantCount > 3 && (
                <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[8px] font-semibold text-muted-foreground">
                  +{participantCount - 3}
                </div>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {participantCount} из {event.maxParticipants}
            </span>
          </div>

          {spotsLeft <= 20 && spotsLeft > 0 && (
            <span className="text-[10px] font-medium text-orange-500">
              Осталось {spotsLeft} мест
            </span>
          )}
        </div>

        {/* Action button */}
        <Button
          size="sm"
          className={cn(
            'w-full h-9 text-xs font-semibold transition-all',
            event.isAttending
              ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] hover:bg-[#6C5CE7]/20 border border-[#6C5CE7]/30'
              : 'bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white'
          )}
          variant={event.isAttending ? 'outline' : 'default'}
          onClick={() => onToggleAttendance(event.id)}
        >
          {event.isAttending ? (
            <>
              <X className="w-3.5 h-3.5 mr-1" />
              Отменить
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Участвовать
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}

// ============================================
// Featured Event Banner Component
// ============================================

function FeaturedEventBanner({
  event,
  onToggleAttendance,
}: {
  event: TochkaEvent;
  onToggleAttendance: (id: string) => void;
}) {
  const categoryConfig = CATEGORY_CONFIG[event.category];
  const CategoryIcon = categoryConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-2xl overflow-hidden mx-4"
      style={{ background: event.gradient }}
    >
      {/* Background decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-white/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white/5" />

      <div className="relative p-5">
        {/* Featured badge */}
        <div className="flex items-center justify-between mb-4">
          <Badge className="bg-white/20 text-white border-0 text-[10px] font-semibold gap-1 backdrop-blur-sm">
            <Star className="w-3 h-3" />
            Рекомендуем
          </Badge>
          <Badge
            className="border-0 text-[10px] font-semibold gap-1"
            style={{
              backgroundColor: `${categoryConfig.color}dd`,
              color: 'white',
            }}
          >
            <CategoryIcon className="w-3 h-3" />
            {event.category}
          </Badge>
        </div>

        {/* Title */}
        <h2 className="text-xl font-black text-white leading-tight mb-2">
          {event.title}
        </h2>

        {/* Description */}
        <p className="text-white/70 text-xs leading-relaxed mb-4 line-clamp-2">
          {event.description}
        </p>

        {/* Date, time, location */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>{event.date}, {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <Users className="w-3.5 h-3.5" />
            <span>{event.participants.length} из {event.maxParticipants} участников</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            className={cn(
              'flex-1 h-10 text-sm font-semibold transition-all',
              event.isAttending
                ? 'bg-white/20 text-white hover:bg-white/30 border border-white/30 backdrop-blur-sm'
                : 'bg-white text-[#6C5CE7] hover:bg-white/90'
            )}
            onClick={() => onToggleAttendance(event.id)}
          >
            {event.isAttending ? (
              <>
                <X className="w-4 h-4 mr-1.5" />
                Отменить
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-1.5" />
                Участвовать
              </>
            )}
          </Button>
          <div className="text-right">
            <p className="text-white font-bold text-sm">
              {event.price === 0 ? 'Бесплатно' : `${event.price.toLocaleString()} ₽`}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// My Event Card (with countdown)
// ============================================

function MyEventCard({
  event,
  index,
  onToggleAttendance,
}: {
  event: TochkaEvent;
  index: number;
  onToggleAttendance: (id: string) => void;
}) {
  const categoryConfig = CATEGORY_CONFIG[event.category];
  const CategoryIcon = categoryConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      className="tochka-card p-4"
    >
      <div className="flex gap-3">
        {/* Gradient thumbnail */}
        <div
          className="w-16 h-16 rounded-xl shrink-0 flex items-center justify-center relative overflow-hidden"
          style={{ background: event.gradient }}
        >
          <CategoryIcon className="w-6 h-6 text-white/70" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white/10" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 space-y-1">
          <h3 className="font-bold text-sm truncate">{event.title}</h3>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3 h-3 shrink-0" />
            <span>{event.date}, {event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
      </div>

      {/* Countdown timer */}
      <div className="mt-3 pt-3 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Timer className="w-3.5 h-3.5 text-[#6C5CE7]" />
            <span>До начала:</span>
          </div>
          <Badge
            className="text-[9px] font-semibold border-0"
            style={{
              backgroundColor: `${categoryConfig.color}20`,
              color: categoryConfig.color,
            }}
          >
            <CategoryIcon className="w-2.5 h-2.5 mr-0.5" />
            {event.category}
          </Badge>
        </div>
        <CountdownTimer date={event.date} time={event.time} />
      </div>

      {/* Cancel button */}
      <Button
        size="sm"
        variant="outline"
        className="w-full h-8 mt-3 text-xs font-semibold text-destructive border-destructive/30 hover:bg-destructive/10"
        onClick={() => onToggleAttendance(event.id)}
      >
        <X className="w-3.5 h-3.5 mr-1" />
        Отменить участие
      </Button>
    </motion.div>
  );
}

// ============================================
// Popular Event Card (with trend)
// ============================================

function PopularEventCard({
  event,
  index,
  onToggleAttendance,
}: {
  event: TochkaEvent;
  index: number;
  onToggleAttendance: (id: string) => void;
}) {
  const categoryConfig = CATEGORY_CONFIG[event.category];
  const CategoryIcon = categoryConfig.icon;
  const participantCount = event.participants.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="tochka-card overflow-hidden"
    >
      <div className="flex">
        {/* Gradient sidebar */}
        <div
          className="w-20 shrink-0 flex flex-col items-center justify-center gap-1 relative overflow-hidden"
          style={{ background: event.gradient }}
        >
          <Flame className="w-5 h-5 text-white/70" />
          <span className="text-white font-black text-lg">{event.trendScore}</span>
          <span className="text-white/60 text-[9px]">тренд</span>
          <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-white/10" />
        </div>

        {/* Content */}
        <div className="flex-1 p-3 space-y-2">
          {/* Rank + Category */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#6C5CE7]">#{index + 1}</span>
              <TrendingUp className="w-3 h-3 text-green-500" />
            </div>
            <Badge
              className="text-[9px] font-semibold border-0 gap-0.5"
              style={{
                backgroundColor: `${categoryConfig.color}15`,
                color: categoryConfig.color,
              }}
            >
              <CategoryIcon className="w-2.5 h-2.5" />
              {event.category}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="font-bold text-xs leading-tight line-clamp-2">{event.title}</h3>

          {/* Meta info */}
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>

          {/* Participants + Action */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <Users className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">{participantCount} чел.</span>
              <span className="text-[10px] text-muted-foreground/50">
                {event.price === 0 ? '• Бесплатно' : `• ${event.price.toLocaleString()} ₽`}
              </span>
            </div>
            <Button
              size="sm"
              className={cn(
                'h-7 text-[10px] font-semibold px-3',
                event.isAttending
                  ? 'bg-[#6C5CE7]/10 text-[#6C5CE7] hover:bg-[#6C5CE7]/20 border border-[#6C5CE7]/30'
                  : 'bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white'
              )}
              variant={event.isAttending ? 'outline' : 'default'}
              onClick={() => onToggleAttendance(event.id)}
            >
              {event.isAttending ? 'Отменить' : 'Участвовать'}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Main Events Screen
// ============================================

export function EventsScreen() {
  const { eventsOpen, setEventsOpen } = useAppStore();
  const [activeTab, setActiveTab] = useState<EventsTab>('upcoming');
  const [events, setEvents] = useState<TochkaEvent[]>(MOCK_EVENTS);

  const toggleAttendance = useCallback((eventId: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          const wasAttending = e.isAttending;
          toast.success(wasAttending ? 'Вы отменили участие' : `Вы записались на «${e.title}»`, {
            duration: 2000,
          });
          return { ...e, isAttending: !e.isAttending };
        }
        return e;
      })
    );
  }, []);

  const upcomingEvents = events;
  const myEvents = events.filter((e) => e.isAttending);
  const popularEvents = events
    .filter((e) => e.isPopular || e.trendScore)
    .sort((a, b) => (b.trendScore ?? 0) - (a.trendScore ?? 0));

  const featuredEvent = events.find((e) => e.isFeatured);

  const tabs: { key: EventsTab; label: string }[] = [
    { key: 'upcoming', label: 'Ближайшие' },
    { key: 'my', label: 'Мои' },
    { key: 'popular', label: 'Популярные' },
  ];

  return (
    <AnimatePresence>
      {eventsOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="fixed inset-0 z-[60] bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setEventsOpen(false)}
                  className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#6C5CE7]" />
                  <h1 className="text-lg font-bold">События</h1>
                </div>
              </div>
              <Button
                size="sm"
                className="h-8 text-xs font-semibold bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white"
                onClick={() => toast.info('Создание события — скоро доступно!')}
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                Создать
              </Button>
            </div>

            {/* Tab Switcher */}
            <div className="flex px-4 gap-1 pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                    activeTab === tab.key
                      ? 'bg-[#6C5CE7] text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab.label}
                  {tab.key === 'my' && myEvents.length > 0 && (
                    <span className="ml-1.5 text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full">
                      {myEvents.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-110px)] pb-8">
            <AnimatePresence mode="wait">
              {/* === UPCOMING TAB === */}
              {activeTab === 'upcoming' && (
                <motion.div
                  key="upcoming"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 pt-4 pb-4"
                >
                  {/* Featured Event Banner */}
                  {featuredEvent && (
                    <FeaturedEventBanner
                      event={featuredEvent}
                      onToggleAttendance={toggleAttendance}
                    />
                  )}

                  {/* Section header */}
                  <div className="flex items-center justify-between px-4">
                    <h3 className="text-sm font-bold">Все события</h3>
                    <span className="text-xs text-muted-foreground">{upcomingEvents.length} событий</span>
                  </div>

                  {/* Events Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-4">
                    {upcomingEvents.map((event, idx) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        index={idx}
                        onToggleAttendance={toggleAttendance}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* === MY EVENTS TAB === */}
              {activeTab === 'my' && (
                <motion.div
                  key="my"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 pt-4 px-4 pb-4"
                >
                  {myEvents.length > 0 ? (
                    <>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm font-bold">Вы записаны</h3>
                        <Badge className="bg-[#6C5CE7] text-white text-[10px] border-0">
                          {myEvents.length}
                        </Badge>
                      </div>
                      {myEvents.map((event, idx) => (
                        <MyEventCard
                          key={event.id}
                          event={event}
                          index={idx}
                          onToggleAttendance={toggleAttendance}
                        />
                      ))}
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#6C5CE7]/10 flex items-center justify-center mb-4">
                        <Calendar className="w-8 h-8 text-[#6C5CE7]/50" />
                      </div>
                      <h3 className="font-bold text-base mb-1">Пока ничего</h3>
                      <p className="text-sm text-muted-foreground max-w-[240px]">
                        Запишитесь на событие, и оно появится здесь с обратным отсчётом
                      </p>
                      <Button
                        size="sm"
                        className="mt-4 bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white text-xs"
                        onClick={() => setActiveTab('upcoming')}
                      >
                        Смотреть события
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* === POPULAR TAB === */}
              {activeTab === 'popular' && (
                <motion.div
                  key="popular"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 pt-4 px-4 pb-4"
                >
                  {/* Trending header */}
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <h3 className="text-sm font-bold">Сейчас в тренде</h3>
                  </div>

                  {popularEvents.map((event, idx) => (
                    <PopularEventCard
                      key={event.id}
                      event={event}
                      index={idx}
                      onToggleAttendance={toggleAttendance}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
