'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Crosshair,
  X,
  Clock,
  Users,
  Trophy,
  ShoppingBag,
  MapPin,
  Play,
  Radio,
  UserPlus,
  Star,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { mapPoints, users, getUserById, type MapPoint } from '@/lib/mock-data';
import { cn, formatNumber } from '@/lib/utils-tochka';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

// Marker type config
const MARKER_CONFIG = {
  geoStory: { color: '#E74C3C', label: 'Гео-сторис', emoji: '🔴', key: 'geoStories' as const },
  beacon: { color: '#3498db', label: 'Маяк', emoji: '🔵', key: 'beacon' as const },
  meetup: { color: '#2ECC71', label: 'Точки сбора', emoji: '🟢', key: 'meetups' as const },
  task: { color: '#F1C40F', label: 'Задания', emoji: '🟡', key: 'tasks' as const },
  shop: { color: '#e67e22', label: 'Магазины', emoji: '🟠', key: 'shops' as const },
};

type MarkerType = keyof typeof MARKER_CONFIG;

// Simulated positions for map markers (percentage-based for responsive layout)
const MARKER_POSITIONS: Record<string, { top: number; left: number }> = {
  'map-1': { top: 32, left: 45 },
  'map-2': { top: 28, left: 52 },
  'map-3': { top: 38, left: 58 },
  'map-4': { top: 48, left: 40 },
  'map-5': { top: 58, left: 35 },
  'map-6': { top: 65, left: 28 },
  'map-7': { top: 25, left: 60 },
  'map-8': { top: 22, left: 38 },
  'map-9': { top: 52, left: 62 },
  'map-10': { top: 60, left: 48 },
  'map-11': { top: 35, left: 50 },
};

export function MapScreen() {
  const { mapFilters, toggleMapFilter } = useAppStore();
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);
  const [nearbyOpen, setNearbyOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter map points based on active filters
  const filteredPoints = useMemo(() => {
    return mapPoints.filter((point) => {
      const filterKey = MARKER_CONFIG[point.type].key;
      return mapFilters[filterKey];
    });
  }, [mapFilters]);

  // Search filtered
  const searchFilteredPoints = useMemo(() => {
    if (!searchQuery.trim()) return filteredPoints;
    const q = searchQuery.toLowerCase();
    return filteredPoints.filter(
      (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }, [filteredPoints, searchQuery]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-background">
      {/* Stylized Map Background */}
      <div className="absolute inset-0">
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Center radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#6C5CE7]/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#6C5CE7]/8 blur-2xl" />

        {/* Simulated road lines */}
        <div className="absolute top-0 bottom-0 left-[30%] w-px bg-white/5" />
        <div className="absolute top-0 bottom-0 left-[55%] w-px bg-white/5" />
        <div className="absolute top-0 bottom-0 left-[75%] w-px bg-white/5" />
        <div className="absolute left-0 right-0 top-[25%] h-px bg-white/5" />
        <div className="absolute left-0 right-0 top-[45%] h-px bg-white/5" />
        <div className="absolute left-0 right-0 top-[70%] h-px bg-white/5" />

        {/* Diagonal roads */}
        <div
          className="absolute top-0 left-0 right-0 bottom-0 bg-white/[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.05) 49%, rgba(255,255,255,0.05) 51%, transparent 52%)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* "Park" areas */}
        <div className="absolute top-[30%] left-[20%] w-24 h-20 rounded-2xl bg-emerald-900/10 blur-xl" />
        <div className="absolute top-[55%] left-[60%] w-32 h-16 rounded-2xl bg-emerald-900/10 blur-xl" />

        {/* "Water" area */}
        <div className="absolute bottom-[10%] left-[10%] w-40 h-12 rounded-full bg-blue-900/10 blur-xl" />
      </div>

      {/* Search Bar - Top */}
      <div className="absolute top-3 left-3 right-3 z-20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <input
            type="text"
            placeholder="Поиск мест..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#6C5CE7]/50 focus:ring-1 focus:ring-[#6C5CE7]/30 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="absolute top-16 left-3 right-3 z-20">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(Object.entries(MARKER_CONFIG) as [MarkerType, typeof MARKER_CONFIG[MarkerType]][]).map(
            ([type, config]) => {
              const isActive = mapFilters[config.key];
              return (
                <button
                  key={type}
                  onClick={() => toggleMapFilter(config.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all shrink-0',
                    isActive
                      ? 'text-white shadow-lg'
                      : 'bg-black/30 backdrop-blur-md border border-white/10 text-white/60 hover:text-white/80'
                  )}
                  style={
                    isActive
                      ? { backgroundColor: config.color, boxShadow: `0 2px 12px ${config.color}40` }
                      : undefined
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: isActive ? 'white' : config.color }}
                  />
                  {config.label}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Map Markers */}
      <AnimatePresence>
        {searchFilteredPoints.map((point, idx) => {
          const pos = MARKER_POSITIONS[point.id];
          if (!pos) return null;
          const config = MARKER_CONFIG[point.type];
          const isSelected = selectedPoint?.id === point.id;

          return (
            <motion.button
              key={point.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: idx * 0.05, type: 'spring', stiffness: 400, damping: 25 }}
              onClick={() => setSelectedPoint(point)}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ top: `${pos.top}%`, left: `${pos.left}%` }}
            >
              {/* Pulse ring */}
              <motion.span
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: `${config.color}30` }}
                animate={{
                  scale: [1, 2.2, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.3,
                }}
              />

              {/* Marker dot */}
              <motion.span
                className={cn(
                  'relative flex items-center justify-center rounded-full shadow-lg transition-transform',
                  isSelected ? 'w-10 h-10' : 'w-7 h-7 group-hover:w-9 group-hover:h-9'
                )}
                style={{
                  backgroundColor: config.color,
                  boxShadow: `0 2px 8px ${config.color}60`,
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                {point.type === 'geoStory' && <Play className="w-3.5 h-3.5 text-white fill-white" />}
                {point.type === 'beacon' && <Radio className="w-3.5 h-3.5 text-white" />}
                {point.type === 'meetup' && <Users className="w-3.5 h-3.5 text-white" />}
                {point.type === 'task' && <Trophy className="w-3.5 h-3.5 text-white" />}
                {point.type === 'shop' && <ShoppingBag className="w-3.5 h-3.5 text-white" />}
              </motion.span>

              {/* Label on hover */}
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {point.title}
              </span>
            </motion.button>
          );
        })}
      </AnimatePresence>

      {/* "Что рядом?" Button - Bottom Left */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setNearbyOpen(true)}
        className="absolute bottom-5 left-3 z-20 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6C5CE7] text-white font-medium text-sm shadow-lg shadow-[#6C5CE7]/30"
      >
        <Compass className="w-4 h-4" />
        Что рядом?
      </motion.button>

      {/* My Location Button - Bottom Right */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute bottom-5 right-3 z-20 w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center shadow-lg"
      >
        <Crosshair className="w-5 h-5" />
      </motion.button>

      {/* Bottom Sheet - Point Detail */}
      <AnimatePresence>
        {selectedPoint && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 z-30 bg-background rounded-t-2xl shadow-2xl border-t border-border max-h-[60vh] overflow-y-auto"
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
            </div>

            {/* Close button */}
            <button
              onClick={() => setSelectedPoint(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="px-4 pb-6">
              <PointDetail point={selectedPoint} onClose={() => setSelectedPoint(null)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nearby Bottom Sheet */}
      <AnimatePresence>
        {nearbyOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNearbyOpen(false)}
              className="absolute inset-0 z-25 bg-black/30"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-30 bg-background rounded-t-2xl shadow-2xl border-t border-border max-h-[70vh] overflow-y-auto"
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
              </div>

              {/* Close button */}
              <button
                onClick={() => setNearbyOpen(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="px-4 pb-6">
                <h3 className="text-lg font-bold mb-4">Что рядом?</h3>
                <div className="space-y-3">
                  {filteredPoints.map((point) => {
                    const config = MARKER_CONFIG[point.type];
                    return (
                      <button
                        key={point.id}
                        onClick={() => {
                          setSelectedPoint(point);
                          setNearbyOpen(false);
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left"
                      >
                        <span
                          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${config.color}20`, color: config.color }}
                        >
                          {point.type === 'geoStory' && <Play className="w-4 h-4" />}
                          {point.type === 'beacon' && <Radio className="w-4 h-4" />}
                          {point.type === 'meetup' && <Users className="w-4 h-4" />}
                          {point.type === 'task' && <Trophy className="w-4 h-4" />}
                          {point.type === 'shop' && <ShoppingBag className="w-4 h-4" />}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{point.title}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {point.description}
                          </p>
                        </div>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0"
                          style={{
                            backgroundColor: `${config.color}15`,
                            color: config.color,
                          }}
                        >
                          {config.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Point detail content based on type
function PointDetail({ point, onClose }: { point: MapPoint; onClose: () => void }) {
  const config = MARKER_CONFIG[point.type];
  const user = point.userId ? getUserById(point.userId) : null;

  return (
    <div className="space-y-4">
      {/* Type indicator */}
      <div className="flex items-center gap-2">
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${config.color}20`, color: config.color }}
        >
          {point.type === 'geoStory' && <Play className="w-4 h-4" />}
          {point.type === 'beacon' && <Radio className="w-4 h-4" />}
          {point.type === 'meetup' && <Users className="w-4 h-4" />}
          {point.type === 'task' && <Trophy className="w-4 h-4" />}
          {point.type === 'shop' && <ShoppingBag className="w-4 h-4" />}
        </span>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: `${config.color}15`, color: config.color }}
        >
          {config.label}
        </span>
      </div>

      {/* Title & description */}
      <div>
        <h3 className="text-lg font-bold">{point.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{point.description}</p>
      </div>

      {/* Content based on type */}
      {point.type === 'geoStory' && (
        <GeoStoryContent point={point} user={user} onClose={onClose} />
      )}
      {point.type === 'beacon' && (
        <BeaconContent point={point} user={user} onClose={onClose} />
      )}
      {point.type === 'meetup' && (
        <MeetupContent point={point} user={user} onClose={onClose} />
      )}
      {point.type === 'task' && <TaskContent point={point} onClose={onClose} />}
      {point.type === 'shop' && <ShopContent point={point} onClose={onClose} />}
    </div>
  );
}

function GeoStoryContent({
  point,
  user,
  onClose,
}: {
  point: MapPoint;
  user: ReturnType<typeof getUserById>;
  onClose: () => void;
}) {
  return (
    <div className="space-y-3">
      {/* Preview image placeholder */}
      <div className="relative w-full h-40 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <Play className="w-12 h-12 text-white/80" />
        {/* Timer */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/50 text-white text-xs backdrop-blur-sm">
          <Clock className="w-3 h-3" />
          <span>3ч 24м</span>
        </div>
        {/* User info */}
        {user && (
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <Avatar className="w-7 h-7 border-2 border-white/30">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-white text-xs font-medium drop-shadow-md">
              {user.name}
            </span>
          </div>
        )}
      </div>
      <Button className="w-full" style={{ backgroundColor: '#E74C3C' }}>
        <Play className="w-4 h-4" />
        Смотреть
      </Button>
    </div>
  );
}

function BeaconContent({
  point,
  user,
  onClose,
}: {
  point: MapPoint;
  user: ReturnType<typeof getUserById>;
  onClose: () => void;
}) {
  return (
    <div className="space-y-3">
      {user && (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
          <Avatar className="w-12 h-12 border-2 border-blue-400/30">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
            <div className="flex gap-1 mt-1 flex-wrap">
              {user.interests.slice(0, 3).map((interest) => (
                <span
                  key={interest}
                  className="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-500"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-green-500">В сети</span>
          </div>
        </div>
      )}
      <Button className="w-full" style={{ backgroundColor: '#3498db' }}>
        <UserPlus className="w-4 h-4" />
        Позвать
      </Button>
    </div>
  );
}

function MeetupContent({
  point,
  user,
  onClose,
}: {
  point: MapPoint;
  user: ReturnType<typeof getUserById>;
  onClose: () => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm">Суббота, 14:00</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm">12 участников</span>
        </div>
      </div>
      {user && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Организатор:</span>
          <span className="font-medium text-foreground">{user.name}</span>
        </div>
      )}
      <Button className="w-full" style={{ backgroundColor: '#2ECC71' }}>
        <Users className="w-4 h-4" />
        Присоединиться
      </Button>
    </div>
  );
}

function TaskContent({ point, onClose }: { point: MapPoint; onClose: () => void }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/10">
        <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
          <Trophy className="w-5 h-5 text-yellow-500" />
        </div>
        <div>
          <p className="text-sm font-semibold">Награда</p>
          <p className="text-lg font-bold text-yellow-500">
            +{point.description.match(/\d+/)?.[0] || '50'} баллов Кодекса
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Star className="w-4 h-4 text-yellow-500" />
        <span className="text-sm text-muted-foreground">
          {point.active ? 'Задание активно' : 'Задание завершено'}
        </span>
      </div>
      <Button
        className="w-full"
        style={{ backgroundColor: '#F1C40F', color: '#1a1a2e' }}
        disabled={!point.active}
      >
        <Trophy className="w-4 h-4" />
        Взять задание
      </Button>
    </div>
  );
}

function ShopContent({ point, onClose }: { point: MapPoint; onClose: () => void }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
        <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
          <ShoppingBag className="w-6 h-6 text-orange-500" />
        </div>
        <div>
          <p className="text-sm font-semibold">{point.title}</p>
          <p className="text-xs text-muted-foreground">Мерч и цифровые товары</p>
        </div>
      </div>
      <Button className="w-full" style={{ backgroundColor: '#e67e22' }}>
        <ShoppingBag className="w-4 h-4" />
        Перейти
      </Button>
    </div>
  );
}
