'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Upload,
  FileVideo,
  Image,
  Tag,
  DollarSign,
  AlertTriangle,
  Bell,
  Check,
  Loader2,
  ChevronRight,
  ChevronLeft,
  Camera,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils-tochka'

// --------------------------------------------
// Upload Steps
// --------------------------------------------
type UploadStep = 'select' | 'uploading' | 'metadata'

const VIDEO_CATEGORIES = [
  'Технологии', 'Игры', 'Музыка', 'Наука', 'Спорт',
  'Путешествия', 'Лайфстайл', 'Обучение', 'Юмор', 'Подкасты',
]

// --------------------------------------------
// File Selection Step
// --------------------------------------------
function FileSelectStep({ onFileSelected }: { onFileSelected: () => void }) {
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div
        className={cn(
          'w-full max-w-md border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer',
          dragOver ? 'border-[#6C5CE7] bg-[#6C5CE7]/10' : 'border-white/20 hover:border-white/40'
        )}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); onFileSelected() }}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="w-16 h-16 rounded-full bg-[#6C5CE7]/20 flex items-center justify-center mx-auto mb-4">
          <Upload className="size-8 text-[#6C5CE7]" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Загрузите видео</h3>
        <p className="text-sm text-white/40 mb-4">
          Перетащите файл сюда или нажмите для выбора
        </p>
        <p className="text-[11px] text-white/25">
          Поддерживаемые форматы: MP4, MOV, AVI, MKV · До 10 ГБ
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={onFileSelected}
        />
      </div>

      <div className="mt-6 flex items-center gap-4 text-[11px] text-white/25">
        <span>Макс. размер: 10 ГБ</span>
        <span>·</span>
        <span>Макс. длительность: 12 часов</span>
      </div>
    </div>
  )
}

// --------------------------------------------
// Upload Progress Step
// --------------------------------------------
function UploadProgressStep({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [processing, setProcessing] = useState(false)

  // Simulate upload
  useState(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setProcessing(true)
          setTimeout(onComplete, 1500)
          return 100
        }
        return p + Math.random() * 8 + 2
      })
    }, 200)
    return () => clearInterval(interval)
  })

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-16 h-16 rounded-full bg-[#6C5CE7]/20 flex items-center justify-center mx-auto mb-4">
        {processing ? (
          <Check className="size-8 text-green-400" />
        ) : (
          <Loader2 className="size-8 text-[#6C5CE7] animate-spin" />
        )}
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        {processing ? 'Обработка видео...' : 'Загрузка видео...'}
      </h3>

      {!processing && (
        <>
          <div className="w-full max-w-md mt-4">
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#6C5CE7] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="text-[12px] text-white/40 mt-2 text-center">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </div>

          <p className="text-[11px] text-white/25 mt-4">
            Не закрывайте страницу во время загрузки
          </p>
        </>
      )}

      {processing && (
        <p className="text-[12px] text-white/40 mt-2">
          Обрабатываем ваше видео. Это может занять несколько минут.
        </p>
      )}
    </div>
  )
}

// --------------------------------------------
// Metadata Form Step
// --------------------------------------------
function MetadataStep({ onPublish, onBack }: { onPublish: () => void; onBack: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [tags, setTags] = useState('')
  const [monetization, setMonetization] = useState(false)
  const [ageRestriction, setAgeRestriction] = useState(false)
  const [notifySubscribers, setNotifySubscribers] = useState(true)

  return (
    <div className="space-y-5 px-4 py-4">
      {/* Thumbnail selector */}
      <div>
        <label className="text-[12px] font-medium text-white/60 mb-2 block">Превью</label>
        <div className="flex gap-3">
          <div className="w-32 aspect-video rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center justify-center cursor-pointer hover:border-[#6C5CE7]/50 transition-colors overflow-hidden">
            <div className="text-center">
              <Camera className="size-5 text-white/30 mx-auto" />
              <span className="text-[9px] text-white/25 block mt-1">Выбрать</span>
            </div>
          </div>
          <div className="w-32 aspect-video rounded-lg bg-[#1a1a1a] border border-[#6C5CE7]/30 flex items-center justify-center cursor-pointer overflow-hidden">
            <img
              src="https://picsum.photos/seed/upload-thumb/320/180"
              alt="Selected thumbnail"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="text-[12px] font-medium text-white/60 mb-1.5 block">
          Название <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Добавьте название видео"
          maxLength={100}
          className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none focus:border-[#6C5CE7]/50 transition-colors"
        />
        <span className="text-[10px] text-white/20 mt-0.5 block text-right">{title.length}/100</span>
      </div>

      {/* Description */}
      <div>
        <label className="text-[12px] font-medium text-white/60 mb-1.5 block">Описание</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Расскажите о вашем видео..."
          maxLength={5000}
          rows={4}
          className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none focus:border-[#6C5CE7]/50 transition-colors resize-none"
        />
        <span className="text-[10px] text-white/20 mt-0.5 block text-right">{description.length}/5000</span>
      </div>

      {/* Category */}
      <div>
        <label className="text-[12px] font-medium text-white/60 mb-1.5 block">Категория</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white outline-none focus:border-[#6C5CE7]/50 transition-colors appearance-none cursor-pointer"
        >
          <option value="" className="bg-[#1a1a1a]">Выберите категорию</option>
          {VIDEO_CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="bg-[#1a1a1a]">{cat}</option>
          ))}
        </select>
      </div>

      {/* Tags */}
      <div>
        <label className="text-[12px] font-medium text-white/60 mb-1.5 block flex items-center gap-1.5">
          <Tag className="size-3" /> Теги
        </label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Введите теги через запятую"
          className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none focus:border-[#6C5CE7]/50 transition-colors"
        />
        <p className="text-[10px] text-white/20 mt-0.5">Например: технологии, обзор, гаджеты</p>
      </div>

      {/* Settings toggles */}
      <div className="space-y-3 pt-2">
        <label className="text-[12px] font-medium text-white/60 block">Настройки</label>

        {/* Monetization */}
        <button
          onClick={() => setMonetization(!monetization)}
          className="w-full flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-white/5 hover:border-white/10 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <DollarSign className={cn('size-4', monetization ? 'text-[#6C5CE7]' : 'text-white/30')} />
            <div className="text-left">
              <p className="text-[12px] text-white/70">Монетизация</p>
              <p className="text-[10px] text-white/25">Показывать рекламу в видео</p>
            </div>
          </div>
          <div className={cn('w-9 h-5 rounded-full transition-colors flex items-center', monetization ? 'bg-[#6C5CE7] justify-end' : 'bg-white/10 justify-start')}>
            <div className="w-4 h-4 rounded-full bg-white mx-0.5" />
          </div>
        </button>

        {/* Age restriction */}
        <button
          onClick={() => setAgeRestriction(!ageRestriction)}
          className="w-full flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-white/5 hover:border-white/10 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <AlertTriangle className={cn('size-4', ageRestriction ? 'text-orange-400' : 'text-white/30')} />
            <div className="text-left">
              <p className="text-[12px] text-white/70">Возрастное ограничение</p>
              <p className="text-[10px] text-white/25">Контент только для взрослых (18+)</p>
            </div>
          </div>
          <div className={cn('w-9 h-5 rounded-full transition-colors flex items-center', ageRestriction ? 'bg-orange-400 justify-end' : 'bg-white/10 justify-start')}>
            <div className="w-4 h-4 rounded-full bg-white mx-0.5" />
          </div>
        </button>

        {/* Notify subscribers */}
        <button
          onClick={() => setNotifySubscribers(!notifySubscribers)}
          className="w-full flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-white/5 hover:border-white/10 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Bell className={cn('size-4', notifySubscribers ? 'text-[#6C5CE7]' : 'text-white/30')} />
            <div className="text-left">
              <p className="text-[12px] text-white/70">Уведомить подписчиков</p>
              <p className="text-[10px] text-white/25">Отправить пуш-уведомление</p>
            </div>
          </div>
          <div className={cn('w-9 h-5 rounded-full transition-colors flex items-center', notifySubscribers ? 'bg-[#6C5CE7] justify-end' : 'bg-white/10 justify-start')}>
            <div className="w-4 h-4 rounded-full bg-white mx-0.5" />
          </div>
        </button>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between pt-4 pb-6">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-lg text-[13px] text-white/50 hover:text-white/70 hover:bg-white/5 transition-colors"
        >
          Назад
        </button>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg text-[13px] text-white/50 hover:text-white/70 bg-white/5 hover:bg-white/10 transition-colors">
            Черновик
          </button>
          <button
            onClick={onPublish}
            disabled={!title.trim()}
            className={cn(
              'px-6 py-2 rounded-lg text-[13px] font-medium transition-all',
              title.trim()
                ? 'bg-[#6C5CE7] text-white hover:bg-[#5a4bd4]'
                : 'bg-white/10 text-white/20 cursor-not-allowed'
            )}
          >
            Опубликовать
          </button>
        </div>
      </div>
    </div>
  )
}

// --------------------------------------------
// Main Video Upload Component
// --------------------------------------------
export function VideoUpload() {
  const { videoUploadOpen, setVideoUploadOpen } = useAppStore()
  const [step, setStep] = useState<UploadStep>('select')
  const [published, setPublished] = useState(false)

  const handleClose = () => {
    setVideoUploadOpen(false)
    // Reset after animation
    setTimeout(() => {
      setStep('select')
      setPublished(false)
    }, 300)
  }

  const handlePublish = () => {
    setPublished(true)
    setTimeout(handleClose, 2000)
  }

  if (!videoUploadOpen) return null

  return (
    <motion.div
      className="fixed inset-0 z-[90] bg-[#0f0f0f] overflow-y-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#0f0f0f]/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <button
            onClick={handleClose}
            className="shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-white" />
          </button>
          <h2 className="text-[15px] font-semibold text-white">
            {published ? 'Опубликовано!' : 'Загрузка видео'}
          </h2>
        </div>

        {/* Step indicators */}
        {!published && (
          <div className="flex items-center gap-1.5">
            {(['select', 'uploading', 'metadata'] as UploadStep[]).map((s, idx) => (
              <div
                key={s}
                className={cn(
                  'h-1 rounded-full transition-all',
                  step === s ? 'w-6 bg-[#6C5CE7]' :
                  (['select', 'uploading', 'metadata'].indexOf(step) > idx) ? 'w-4 bg-[#6C5CE7]/50' : 'w-4 bg-white/10'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Published success */}
      {published && (
        <div className="flex flex-col items-center justify-center py-20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-4"
          >
            <Check className="size-10 text-green-400" />
          </motion.div>
          <h3 className="text-xl font-bold text-white mb-2">Видео опубликовано!</h3>
          <p className="text-sm text-white/40">Ваше видео теперь доступно зрителям</p>
        </div>
      )}

      {/* Step content */}
      {!published && (
        <AnimatePresence mode="wait">
          {step === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <FileSelectStep onFileSelected={() => setStep('uploading')} />
            </motion.div>
          )}

          {step === 'uploading' && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <UploadProgressStep onComplete={() => setStep('metadata')} />
            </motion.div>
          )}

          {step === 'metadata' && (
            <motion.div
              key="metadata"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <MetadataStep
                onPublish={handlePublish}
                onBack={() => setStep('select')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  )
}
