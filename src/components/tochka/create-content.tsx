'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Film, Video, Mic, Radio, MapPin, CheckSquare, FileText } from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

// --------------------------------------------
// Content creation options
// --------------------------------------------
const contentOptions = [
  {
    id: 'photo',
    icon: Camera,
    label: 'Фото/Пост',
    emoji: '📷',
    gradient: 'from-violet-500/20 to-pink-500/20',
  },
  {
    id: 'clip',
    icon: Film,
    label: 'Клип',
    emoji: '🎬',
    gradient: 'from-rose-500/20 to-orange-500/20',
  },
  {
    id: 'video',
    icon: Video,
    label: 'Видео',
    emoji: '🎥',
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'audio',
    icon: Mic,
    label: 'Аудио',
    emoji: '🎤',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    id: 'stream',
    icon: Radio,
    label: 'Трансляция',
    emoji: '📡',
    gradient: 'from-red-500/20 to-rose-500/20',
  },
  {
    id: 'meetup',
    icon: MapPin,
    label: 'Точка сбора',
    emoji: '📍',
    gradient: 'from-amber-500/20 to-yellow-500/20',
  },
  {
    id: 'task',
    icon: CheckSquare,
    label: 'Задание',
    emoji: '✅',
    gradient: 'from-teal-500/20 to-green-500/20',
  },
  {
    id: 'article',
    icon: FileText,
    label: 'Статья',
    emoji: '📝',
    gradient: 'from-indigo-500/20 to-violet-500/20',
  },
];

// --------------------------------------------
// Create Content Screen
// --------------------------------------------
export function CreateContentScreen() {
  const { setCreateModalOpen, setCreativeStudioOpen, setActiveTab, createModalOpen } =
    useAppStore();

  const handleOptionClick = (label: string) => {
    toast.info(`Функция «${label}» будет доступна скоро`);
  };

  const handleClose = () => {
    setCreateModalOpen(false);
  };

  const handleOpenStudio = () => {
    setCreateModalOpen(false);
    setCreativeStudioOpen(true);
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
          {/* Dark overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Content panel */}
          <motion.div
            className="relative w-full max-w-lg bg-background rounded-t-3xl safe-bottom"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-3">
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

            {/* Options grid */}
            <div className="grid grid-cols-4 gap-3 px-5 pb-4">
              {contentOptions.map((option, index) => (
                <motion.button
                  key={option.id}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-gradient-to-br transition-colors hover:bg-accent/50"
                  style={{
                    background: `linear-gradient(135deg, var(--card), var(--muted))`,
                  }}
                  onClick={() => handleOptionClick(option.label)}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: index * 0.04,
                    type: 'spring',
                    damping: 20,
                    stiffness: 300,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.93 }}
                >
                  <span className="text-2xl">{option.emoji}</span>
                  <span className="text-[11px] font-medium text-foreground/80 leading-tight text-center">
                    {option.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Creative Studio button */}
            <div className="px-5 pb-5">
              <motion.button
                className="w-full relative p-[2px] rounded-2xl overflow-hidden"
                onClick={handleOpenStudio}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Gradient border */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500" />

                <div className="relative flex items-center justify-center gap-2 bg-background rounded-[14px] py-3 px-4">
                  <span className="text-lg">🎨</span>
                  <span className="font-semibold text-sm tochka-gradient-text">
                    Творческая студия
                  </span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
