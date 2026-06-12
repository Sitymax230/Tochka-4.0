'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Camera,
  Film,
  Video,
  Mic,
  Radio,
  MapPin,
  CheckSquare,
  FileText,
  ArrowLeft,
  Image,
  VideoIcon,
  MapPinned,
  SmilePlus,
  Users,
  BarChart3,
  Zap,
  RotateCcw,
  Timer,
  Music,
  Pause,
  Circle,
  Square,
  Flashlight,
  SwitchCamera,
  Sparkles,
  FileEdit,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { useCreatePost } from '@/hooks/use-api';
import { cn } from '@/lib/utils-tochka';
import { Button } from '@/components/ui/button';

// --------------------------------------------
// Types
// --------------------------------------------
type EditorView = 'options' | 'photo' | 'clip' | 'audio';
type VisibilityOption = 'all' | 'subscriptions' | 'district';
type CameraFilter = 'normal' | 'vintage' | 'bw' | 'warm' | 'cool' | 'dramatic';

// --------------------------------------------
// Content creation options (enhanced)
// --------------------------------------------
const contentOptions = [
  {
    id: 'photo' as const,
    icon: Camera,
    label: 'Фото/Пост',
    emoji: '📷',
    gradient: 'from-violet-500/20 to-pink-500/20',
    color: '#6C5CE7',
    description: 'Поделитесь моментом',
  },
  {
    id: 'clip' as const,
    icon: Film,
    label: 'Клип',
    emoji: '🎬',
    gradient: 'from-rose-500/20 to-orange-500/20',
    color: '#E84393',
    description: 'Короткое видео',
  },
  {
    id: 'video' as const,
    icon: Video,
    label: 'Видео',
    emoji: '🎥',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    color: '#0984E3',
    description: 'Длинное видео',
  },
  {
    id: 'audio' as const,
    icon: Mic,
    label: 'Аудио',
    emoji: '🎤',
    gradient: 'from-green-500/20 to-emerald-500/20',
    color: '#00B894',
    description: 'Голосовая запись',
  },
  {
    id: 'stream' as const,
    icon: Radio,
    label: 'Трансляция',
    emoji: '📡',
    gradient: 'from-red-500/20 to-rose-500/20',
    color: '#D63031',
    description: 'В эфире',
  },
  {
    id: 'meetup' as const,
    icon: MapPin,
    label: 'Точка сбора',
    emoji: '📍',
    gradient: 'from-amber-500/20 to-yellow-500/20',
    color: '#FDCB6E',
    description: 'Соберите людей',
  },
  {
    id: 'task' as const,
    icon: CheckSquare,
    label: 'Задание',
    emoji: '✅',
    gradient: 'from-teal-500/20 to-green-500/20',
    color: '#00CEC9',
    description: 'Поставьте задачу',
  },
  {
    id: 'article' as const,
    icon: FileText,
    label: 'Статья',
    emoji: '📝',
    gradient: 'from-indigo-500/20 to-violet-500/20',
    color: '#6C5CE7',
    description: 'Длинный текст',
  },
];

// --------------------------------------------
// Mock drafts
// --------------------------------------------
const mockDrafts = [
  {
    id: 'draft-1',
    title: 'Поездка на дачу 🌿',
    type: 'Фото/Пост',
    date: '2 часа назад',
    emoji: '📷',
  },
  {
    id: 'draft-2',
    title: 'Рецепт борща',
    type: 'Статья',
    date: 'вчера',
    emoji: '📝',
  },
  {
    id: 'draft-3',
    title: 'Утренняя пробежка 🏃',
    type: 'Клип',
    date: '3 дня назад',
    emoji: '🎬',
  },
];

// --------------------------------------------
// Mood options
// --------------------------------------------
const moods = [
  { emoji: '😊', label: 'Радость' },
  { emoji: '😢', label: 'Грусть' },
  { emoji: '😡', label: 'Злость' },
  { emoji: '😍', label: 'Любовь' },
  { emoji: '🤔', label: 'Думает' },
  { emoji: '😎', label: 'Круто' },
];

// --------------------------------------------
// Filters for clip camera
// --------------------------------------------
const cameraFilters: { id: CameraFilter; label: string }[] = [
  { id: 'normal', label: 'Обычный' },
  { id: 'vintage', label: 'Винтаж' },
  { id: 'bw', label: 'Ч/Б' },
  { id: 'warm', label: 'Тёплый' },
  { id: 'cool', label: 'Холодный' },
  { id: 'dramatic', label: 'Драма' },
];

// --------------------------------------------
// Waveform bars generator
// --------------------------------------------
function generateWaveformBars(count: number): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    bars.push(Math.random() * 0.7 + 0.3);
  }
  return bars;
}

// ============================================
// Post Editor (Фото/Пост)
// ============================================
function PostEditor({ onBack }: { onBack: () => void }) {
  const [text, setText] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<VisibilityOption>('all');
  const [isAdultContent, setIsAdultContent] = useState(false);
  const [geoTag, setGeoTag] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const maxChars = 2000;
  const { setCreateModalOpen } = useAppStore();
  const createPostMutation = useCreatePost();

  const attachButtons = [
    { icon: Image, label: 'Фото', emoji: '📷' },
    { icon: VideoIcon, label: 'Видео', emoji: '🎬' },
    { icon: MapPinned, label: 'Гео', emoji: '📍' },
    { icon: SmilePlus, label: 'Эмодзи', emoji: '😊' },
    { icon: Users, label: 'Отметить', emoji: '👥' },
    { icon: BarChart3, label: 'Опрос', emoji: '📊' },
  ];

  const visibilityOptions: { id: VisibilityOption; label: string }[] = [
    { id: 'all', label: 'Все' },
    { id: 'subscriptions', label: 'Подписки' },
    { id: 'district', label: 'Район' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pb-3">
        <motion.button
          onClick={onBack}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-muted/80 hover:bg-muted transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="size-5" />
        </motion.button>
        <h2 className="text-lg font-bold flex-1">Новый пост</h2>
        <motion.button
          className="px-5 py-2 rounded-xl text-white font-semibold text-sm"
          style={{ background: 'linear-gradient(135deg, #6C5CE7, #A855F7)' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (text.trim()) {
              // Publish post via API
              const userId = useAppStore.getState().currentUserId || 'user-1';
              createPostMutation.mutate({
                text: text.trim(),
                authorId: userId,
                tags: selectedTags.length > 0 ? selectedTags.join(',') : undefined,
                geoTag: geoTag || undefined,
                isAdultContent: isAdultContent,
              }, {
                onSuccess: () => {
                  setCreateModalOpen(false);
                },
              });
            }
          }}
        >
          Опубликовать
        </motion.button>
      </div>

      {/* Text area */}
      <div className="flex-1 px-5 pb-2 min-h-0">
        <div className="relative h-full">
          <textarea
            value={text}
            onChange={(e) => {
              if (e.target.value.length <= maxChars) setText(e.target.value);
            }}
            placeholder="Что нового?"
            className="w-full h-full min-h-[160px] resize-none bg-transparent text-base placeholder:text-muted-foreground/50 focus:outline-none leading-relaxed"
          />
          <div className="flex items-center justify-end mt-1">
            <span
              className={cn(
                'text-xs font-medium transition-colors',
                text.length > maxChars * 0.9
                  ? 'text-red-500'
                  : 'text-muted-foreground/50'
              )}
            >
              {text.length}/{maxChars}
            </span>
          </div>
        </div>
      </div>

      {/* Attach buttons row */}
      <div className="px-5 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {attachButtons.map((btn, i) => (
            <motion.button
              key={btn.label}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-muted/60 hover:bg-muted transition-colors whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileTap={{ scale: 0.93 }}
            >
              <span className="text-sm">{btn.emoji}</span>
              <span className="text-xs font-medium text-foreground/70">{btn.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Mood selector */}
      <div className="px-5 pb-3">
        <p className="text-xs font-medium text-muted-foreground mb-2">Настроение</p>
        <div className="flex gap-2">
          {moods.map((mood) => (
            <motion.button
              key={mood.emoji}
              onClick={() => setSelectedMood(selectedMood === mood.emoji ? null : mood.emoji)}
              className={cn(
                'flex items-center justify-center w-11 h-11 rounded-xl transition-all',
                selectedMood === mood.emoji
                  ? 'bg-tochka/15 ring-2 ring-tochka/40 scale-110'
                  : 'bg-muted/50 hover:bg-muted'
              )}
              whileTap={{ scale: 0.85 }}
            >
              <span className="text-xl">{mood.emoji}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Visibility selector */}
      <div className="px-5 pb-4">
        <p className="text-xs font-medium text-muted-foreground mb-2">Кто увидит</p>
        <div className="flex gap-2">
          {visibilityOptions.map((opt) => (
            <motion.button
              key={opt.id}
              onClick={() => setVisibility(opt.id)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-semibold transition-all',
                visibility === opt.id
                  ? 'text-white shadow-md'
                  : 'bg-muted/50 text-foreground/70 hover:bg-muted'
              )}
              style={
                visibility === opt.id
                  ? { background: 'linear-gradient(135deg, #6C5CE7, #A855F7)' }
                  : undefined
              }
              whileTap={{ scale: 0.93 }}
            >
              {opt.label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Story / Clip Creator (Клип)
// ============================================
function ClipEditor({ onBack }: { onBack: () => void }) {
  const [flashOn, setFlashOn] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<CameraFilter>('normal');
  const [caption, setCaption] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((t) => t + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTimer = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const filterGradients: Record<CameraFilter, string> = {
    normal: 'from-gray-800 via-gray-700 to-gray-900',
    vintage: 'from-amber-900/80 via-yellow-800/60 to-orange-900/80',
    bw: 'from-gray-900 via-gray-600 to-gray-800',
    warm: 'from-orange-800/70 via-red-700/50 to-yellow-900/60',
    cool: 'from-blue-900/70 via-cyan-800/50 to-indigo-900/60',
    dramatic: 'from-gray-950 via-red-950/50 to-gray-900',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="flex flex-col h-full"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pb-2">
        <motion.button
          onClick={onBack}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-black/40 backdrop-blur-md"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="size-5 text-white" />
        </motion.button>
        <h2 className="text-white font-bold text-sm">Клип</h2>
        <div className="w-9" />
      </div>

      {/* Viewfinder */}
      <div className="flex-1 px-4 pb-2 min-h-0">
        <motion.div
          className={cn(
            'relative w-full h-full rounded-2xl bg-gradient-to-br overflow-hidden',
            filterGradients[selectedFilter]
          )}
          layout
          transition={{ type: 'spring', damping: 25 }}
        >
          {/* Camera crosshair */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border-2 border-white/20 rounded-lg" />
          </div>

          {/* Grid lines */}
          <div className="absolute inset-0">
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/10" />
            <div className="absolute right-1/3 top-0 bottom-0 w-px bg-white/10" />
            <div className="absolute top-1/3 left-0 right-0 h-px bg-white/10" />
            <div className="absolute bottom-1/3 left-0 right-0 h-px bg-white/10" />
          </div>

          {/* Recording indicator */}
          <AnimatePresence>
            {isRecording && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1"
              >
                <motion.div
                  className="w-2 h-2 rounded-full bg-red-500"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-white text-xs font-mono">{formatTimer(recordingTime)}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Flash indicator */}
          {flashOn && (
            <div className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-500/30 backdrop-blur-sm rounded-full px-2 py-1">
              <Zap className="size-3 text-yellow-300" />
            </div>
          )}

          {/* Center icon */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-40">
            <Camera className="size-12 text-white/60" />
            <span className="text-white/40 text-xs">Наведите камеру</span>
          </div>
        </motion.div>
      </div>

      {/* Camera controls */}
      <div className="px-4 pb-2">
        <div className="flex items-center justify-around py-2">
          <motion.button
            onClick={() => setFlashOn(!flashOn)}
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all',
              flashOn ? 'bg-yellow-500/20' : 'bg-white/10'
            )}
            whileTap={{ scale: 0.85 }}
          >
            <Flashlight className={cn('size-5', flashOn ? 'text-yellow-400' : 'text-white/70')} />
            <span className="text-[10px] text-white/60">Вспышка</span>
          </motion.button>

          {/* Shutter button */}
          <motion.button
            onClick={() => {
              if (!isRecording) {
                setIsRecording(true);
                setRecordingTime(0);
              } else {
                setIsRecording(false);
              }
            }}
            className="relative flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <div
              className={cn(
                'w-[72px] h-[72px] rounded-full border-[4px] border-white/80 flex items-center justify-center transition-all',
                isRecording ? 'bg-red-500/30' : ''
              )}
            >
              <motion.div
                className={cn(
                  'transition-all',
                  isRecording ? 'w-7 h-7 rounded-md bg-red-500' : 'w-14 h-14 rounded-full bg-white/90'
                )}
                layout
                transition={{ type: 'spring', damping: 20 }}
              />
            </div>
          </motion.button>

          <motion.button
            className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl bg-white/10 transition-all"
            whileTap={{ scale: 0.85 }}
          >
            <SwitchCamera className="size-5 text-white/70" />
            <span className="text-[10px] text-white/60">Камера</span>
          </motion.button>
        </div>

        {/* Timer toggle */}
        <div className="flex items-center justify-center gap-2 pb-1">
          <motion.button
            onClick={() => setTimerOn(!timerOn)}
            className={cn(
              'flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all',
              timerOn ? 'bg-tochka/30 text-white' : 'bg-white/10 text-white/50'
            )}
            whileTap={{ scale: 0.9 }}
          >
            <Timer className="size-3.5" />
            <span>Таймер {timerOn ? '3с' : ''}</span>
          </motion.button>
        </div>
      </div>

      {/* Filter carousel */}
      <div className="px-4 pb-2">
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
          {cameraFilters.map((f) => (
            <motion.button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className="flex flex-col items-center gap-1 min-w-[52px]"
              whileTap={{ scale: 0.9 }}
            >
              <div
                className={cn(
                  'w-12 h-12 rounded-xl bg-gradient-to-br transition-all',
                  filterGradients[f.id],
                  selectedFilter === f.id
                    ? 'ring-2 ring-tochka ring-offset-2 ring-offset-background scale-105'
                    : 'opacity-60'
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-medium',
                  selectedFilter === f.id ? 'text-foreground' : 'text-muted-foreground/60'
                )}
              >
                {f.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Caption input */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 bg-muted/50 rounded-xl px-3 py-2">
          <span className="text-sm">✏️</span>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Добавить подпись..."
            className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground/50 focus:outline-none"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Audio Recorder (Аудио)
// ============================================
function AudioEditor({ onBack }: { onBack: () => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>([]);
  const [staticBars] = useState(() => generateWaveformBars(40));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const waveformRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
      waveformRef.current = setInterval(() => {
        setWaveformData(generateWaveformBars(40));
      }, 150);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (waveformRef.current) clearInterval(waveformRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (waveformRef.current) clearInterval(waveformRef.current);
    };
  }, [isRecording]);

  // Clear waveform when recording stops
  const displayedWaveform = isRecording ? waveformData : [];

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ type: 'spring', damping: 28, stiffness: 280 }}
      className="flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pb-3">
        <motion.button
          onClick={onBack}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-muted/80 hover:bg-muted transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="size-5" />
        </motion.button>
        <h2 className="text-lg font-bold flex-1">Аудиозапись</h2>
      </div>

      {/* Waveform visualization */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 min-h-0">
        <motion.div
          className="w-full h-40 rounded-2xl bg-muted/40 border border-border/30 flex items-center justify-center gap-[3px] px-4 overflow-hidden"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {displayedWaveform.length > 0 ? (
            displayedWaveform.map((height, i) => (
              <motion.div
                key={i}
                className="w-[5px] rounded-full"
                style={{
                  height: `${Math.max(height * 100, 8)}%`,
                  background:
                    i < 5
                      ? 'linear-gradient(to top, #6C5CE7, #A855F7)'
                      : i % 3 === 0
                        ? 'linear-gradient(to top, #6C5CE7, #A855F7)'
                        : 'linear-gradient(to top, #6C5CE780, #A855F780)',
                }}
                initial={{ height: '8%' }}
                animate={{ height: `${Math.max(height * 100, 8)}%` }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
              />
            ))
          ) : (
            <div className="flex items-center gap-[3px]">
              {staticBars.map((h, i) => (
                <div
                  key={i}
                  className="w-[5px] rounded-full bg-muted-foreground/15"
                  style={{ height: `${Math.max(h * 40, 4)}%` }}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Timer */}
        <motion.div
          className="mt-6 flex flex-col items-center gap-1"
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-4xl font-mono font-bold tracking-wider tabular-nums">
            {formatTime(time)}
          </span>
          <span className="text-xs text-muted-foreground">
            {isRecording ? 'Идёт запись...' : 'Нажмите для записи'}
          </span>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="px-5 pb-4">
        <div className="flex items-center justify-center gap-8 mb-6">
          {/* Add music button */}
          <motion.button
            className="flex flex-col items-center gap-1"
            whileTap={{ scale: 0.85 }}
          >
            <div className="w-12 h-12 rounded-full bg-muted/60 flex items-center justify-center">
              <Music className="size-5 text-foreground/60" />
            </div>
            <span className="text-[10px] text-muted-foreground">Музыка</span>
          </motion.button>

          {/* Record / Stop button */}
          <motion.button
            onClick={() => {
              if (!isRecording) {
                setIsRecording(true);
              } else {
                setIsRecording(false);
              }
            }}
            className="relative"
            whileTap={{ scale: 0.9 }}
          >
            <div
              className={cn(
                'w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all',
                isRecording
                  ? 'bg-red-500/20 border-2 border-red-500'
                  : 'border-4 border-tochka'
              )}
            >
              <motion.div
                layout
                transition={{ type: 'spring', damping: 20 }}
                className={cn(
                  'transition-all',
                  isRecording ? 'w-7 h-7 rounded-md bg-red-500' : 'w-10 h-10 rounded-full bg-tochka'
                )}
              />
            </div>
            {isRecording && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-red-500/40"
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </motion.button>

          {/* Pause / Reset button */}
          <motion.button
            className="flex flex-col items-center gap-1"
            whileTap={{ scale: 0.85 }}
            onClick={() => {
              setIsRecording(false);
              setTime(0);
            }}
          >
            <div className="w-12 h-12 rounded-full bg-muted/60 flex items-center justify-center">
              <RotateCcw className="size-5 text-foreground/60" />
            </div>
            <span className="text-[10px] text-muted-foreground">Сброс</span>
          </motion.button>
        </div>

        {/* Add music secondary button */}
        {!isRecording && (
          <motion.button
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-muted/50 border border-border/30 text-sm font-medium text-foreground/70 hover:bg-muted transition-colors"
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Sparkles className="size-4 text-tochka" />
            Добавить фоновую музыку
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

// ============================================
// Main Create Content Screen
// ============================================
export function CreateContentScreen() {
  const { setCreateModalOpen, setCreativeStudioOpen, createModalOpen } = useAppStore();
  const [activeView, setActiveView] = useState<EditorView>('options');

  // Reset view when modal opens
  useEffect(() => {
    if (createModalOpen) {
      setActiveView('options');
    }
  }, [createModalOpen]);

  const handleClose = () => {
    setCreateModalOpen(false);
  };

  const handleOpenStudio = () => {
    setCreateModalOpen(false);
    setCreativeStudioOpen(true);
  };

  const handleOptionClick = (id: string) => {
    if (id === 'photo') {
      setActiveView('photo');
    } else if (id === 'clip') {
      setActiveView('clip');
    } else if (id === 'audio') {
      setActiveView('audio');
    } else {
      // Other options: show toast
      const opt = contentOptions.find((o) => o.id === id);
      if (opt) {
        // Import toast dynamically to avoid issues
        import('sonner').then(({ toast }) => {
          toast.info(`Функция «${opt.label}» будет доступна скоро`);
        });
      }
    }
  };

  const handleBackToOptions = () => {
    setActiveView('options');
  };

  return (
    <AnimatePresence>
      {createModalOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Dark overlay with animated gradient */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Content panel */}
          <motion.div
            className={cn(
              'relative w-full max-w-lg rounded-t-3xl safe-bottom overflow-hidden',
              activeView === 'clip' ? 'bg-black' : 'bg-background'
            )}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              maxHeight: '92vh',
            }}
          >
            {/* Animated gradient background accent */}
            {activeView === 'options' && (
              <motion.div
                className="absolute top-0 left-0 right-0 h-48 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(108,92,231,0.08) 0%, rgba(168,85,247,0.04) 50%, transparent 100%)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              />
            )}

            <AnimatePresence mode="wait">
              {activeView === 'options' && (
                <motion.div
                  key="options"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col max-h-[92vh] overflow-y-auto"
                >
                  {/* Handle */}
                  <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between px-5 pb-2">
                    <h2 className="text-lg font-bold">Создать</h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                      onClick={handleClose}
                    >
                      <X className="size-5" />
                    </Button>
                  </div>

                  {/* Options grid - Enhanced with glassmorphism */}
                  <div className="grid grid-cols-4 gap-3 px-5 pb-3">
                    {contentOptions.map((option, index) => (
                      <motion.button
                        key={option.id}
                        className="relative flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all group"
                        style={{
                          background: `linear-gradient(135deg, rgba(108,92,231,0.06), rgba(168,85,247,0.03))`,
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(108,92,231,0.08)',
                        }}
                        onClick={() => handleOptionClick(option.id)}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: index * 0.04,
                          type: 'spring',
                          damping: 20,
                          stiffness: 300,
                        }}
                        whileHover={{
                          scale: 1.06,
                          boxShadow: '0 8px 24px -4px rgba(108,92,231,0.15)',
                        }}
                        whileTap={{ scale: 0.93 }}
                      >
                        <span className="text-2xl">{option.emoji}</span>
                        <span className="text-[11px] font-medium text-foreground/80 leading-tight text-center">
                          {option.label}
                        </span>
                        {/* Hover glow effect */}
                        <div
                          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{
                            background: `radial-gradient(circle at center, ${option.color}15, transparent 70%)`,
                          }}
                        />
                      </motion.button>
                    ))}
                  </div>

                  {/* Recent drafts */}
                  <div className="px-5 pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider">
                        Недавние черновики
                      </p>
                      <button className="text-xs font-medium text-tochka hover:underline">
                        Все
                      </button>
                    </div>
                    <div className="flex flex-col gap-2">
                      {mockDrafts.map((draft, i) => (
                        <motion.button
                          key={draft.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-border/20 transition-all text-left"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + i * 0.06 }}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-tochka/10 to-purple-500/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-lg">{draft.emoji}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{draft.title}</p>
                            <p className="text-[11px] text-muted-foreground/60">
                              {draft.type} · {draft.date}
                            </p>
                          </div>
                          <FileEdit className="size-4 text-muted-foreground/30 flex-shrink-0" />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Creative Studio button */}
                  <div className="px-5 pb-5">
                    <motion.button
                      className="w-full relative p-[2px] rounded-2xl overflow-hidden"
                      onClick={handleOpenStudio}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Animated gradient border */}
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(90deg, #6C5CE7, #A855F7, #EC4899, #6C5CE7)',
                          backgroundSize: '200% 100%',
                        }}
                        animate={{ backgroundPosition: ['0% 0%', '200% 0%'] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />

                      <div className="relative flex items-center justify-center gap-2 bg-background rounded-[14px] py-3 px-4">
                        <span className="text-lg">🎨</span>
                        <span className="font-semibold text-sm tochka-gradient-text">
                          Творческая студия
                        </span>
                      </div>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {activeView === 'photo' && (
                <motion.div
                  key="photo-editor"
                  className="flex flex-col max-h-[92vh] overflow-y-auto"
                >
                  {/* Handle */}
                  <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
                  </div>
                  <PostEditor onBack={handleBackToOptions} />
                </motion.div>
              )}

              {activeView === 'clip' && (
                <motion.div
                  key="clip-editor"
                  className="flex flex-col max-h-[92vh]"
                >
                  <ClipEditor onBack={handleBackToOptions} />
                </motion.div>
              )}

              {activeView === 'audio' && (
                <motion.div
                  key="audio-editor"
                  className="flex flex-col max-h-[92vh] overflow-y-auto"
                >
                  {/* Handle */}
                  <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
                  </div>
                  <AudioEditor onBack={handleBackToOptions} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
