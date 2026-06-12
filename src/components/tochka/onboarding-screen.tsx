'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Camera, Video, Music, Palette, Dumbbell, Plane, Utensils, Cpu, Shirt, Gamepad2, BookOpen, Briefcase, Check } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, getKodexLevelColor } from '@/lib/utils-tochka'

const INTERESTS = [
  { id: 'photo', label: 'Фото', icon: Camera, color: 'from-amber-400 to-orange-500' },
  { id: 'video', label: 'Видео', icon: Video, color: 'from-rose-400 to-red-500' },
  { id: 'music', label: 'Музыка', icon: Music, color: 'from-violet-400 to-purple-500' },
  { id: 'art', label: 'Арт', icon: Palette, color: 'from-pink-400 to-fuchsia-500' },
  { id: 'sport', label: 'Спорт', icon: Dumbbell, color: 'from-emerald-400 to-green-500' },
  { id: 'travel', label: 'Путешествия', icon: Plane, color: 'from-sky-400 to-blue-500' },
  { id: 'food', label: 'Еда', icon: Utensils, color: 'from-orange-400 to-red-400' },
  { id: 'tech', label: 'Технологии', icon: Cpu, color: 'from-cyan-400 to-teal-500' },
  { id: 'fashion', label: 'Мода', icon: Shirt, color: 'from-fuchsia-400 to-pink-500' },
  { id: 'games', label: 'Игры', icon: Gamepad2, color: 'from-indigo-400 to-violet-500' },
  { id: 'books', label: 'Книги', icon: BookOpen, color: 'from-yellow-400 to-amber-500' },
  { id: 'business', label: 'Бизнес', icon: Briefcase, color: 'from-slate-400 to-gray-500' },
]

const KODEX_LEVELS = [
  { level: 1, name: 'Новичок', range: '0–499 очков', description: 'Вы только начинаете свой путь. Исследуйте Точку и находите своё!', color: '#F1C40F' },
  { level: 2, name: 'Активист', range: '500–1 499 очков', description: 'Вы активны и участвуете в жизни сообщества. Так держать!', color: '#2ECC71' },
  { level: 3, name: 'Мастер', range: '1 500–4 999 очков', description: 'Вы мастер своего дела. Люди обращаются к вам за опытом.', color: '#6C5CE7' },
  { level: 4, name: 'Эксперт', range: '5 000–9 999 очков', description: 'Ваш вклад значим. Вы формируете культуру Точки.', color: '#9B59B6' },
  { level: 5, name: 'Легенда', range: '10 000+ очков', description: 'Легенда Точки! Ваше влияние вдохновляет тысячи людей.', color: '#E74C3C' },
]

const STORAGE_KEY = 'tochka_onboarding_done'

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
}

export function OnboardingScreen() {
  const { onboardingOpen, setOnboardingOpen, authState } = useAppStore()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedInterests, setSelectedInterests] = useState<Set<string>>(new Set())

  // Check localStorage on mount — skip onboarding if already done or if not authenticated
  useEffect(() => {
    // Only show onboarding after user is authenticated
    if (authState !== 'authenticated') {
      setOnboardingOpen(false)
      return
    }
    try {
      const completed = localStorage.getItem(STORAGE_KEY)
      if (completed) {
        setOnboardingOpen(false)
      } else {
        setOnboardingOpen(true)
      }
    } catch {
      // localStorage not available
      setOnboardingOpen(true)
    }
  }, [setOnboardingOpen, authState])

  const completeOnboarding = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // ignore
    }
    setOnboardingOpen(false)
  }

  const skip = () => {
    completeOnboarding()
  }

  const goNext = () => {
    if (step < 3) {
      setDirection(1)
      setStep(step + 1)
    } else {
      completeOnboarding()
    }
  }

  const goPrev = () => {
    if (step > 0) {
      setDirection(-1)
      setStep(step - 1)
    }
  }

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const canProceed = step === 1 ? selectedInterests.size >= 3 : true

  return (
    <AnimatePresence>
      {onboardingOpen && (
        <motion.div
          className="fixed inset-0 z-[90] bg-background flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Skip button */}
          <div className="flex justify-end p-4">
            <button
              onClick={skip}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-muted"
            >
              Пропустить
            </button>
          </div>

          {/* Content area */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`onboarding-step-${step}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="w-full max-w-md flex flex-col items-center text-center"
              >
                {step === 0 && <WelcomeStep />}
                {step === 1 && (
                  <InterestsStep
                    selectedInterests={selectedInterests}
                    toggleInterest={toggleInterest}
                  />
                )}
                {step === 2 && <KodexStep />}
                {step === 3 && <DoneStep />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation controls */}
          <div className="p-6 pt-2">
            {/* Progress dots */}
            <div className="flex justify-center gap-2 mb-6">
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={`dot-${i}`}
                  onClick={() => {
                    if (i < step) {
                      setDirection(-1)
                      setStep(i)
                    } else if (i > step && (i !== 1 || selectedInterests.size >= 3)) {
                      setDirection(1)
                      setStep(i)
                    }
                  }}
                  className={cn(
                    'rounded-full transition-all duration-300',
                    i === step
                      ? 'w-6 h-2 bg-[#6C5CE7]'
                      : 'w-2 h-2 bg-muted-foreground/30'
                  )}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {step > 0 && (
                <button
                  onClick={goPrev}
                  className="flex items-center justify-center gap-1 h-12 px-5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="size-4" />
                  Назад
                </button>
              )}
              <button
                onClick={goNext}
                disabled={!canProceed}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1 h-12 rounded-xl text-sm font-semibold transition-all duration-200',
                  canProceed
                    ? 'bg-[#6C5CE7] hover:bg-[#6C5CE7]/90 text-white shadow-lg shadow-[#6C5CE7]/25'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                )}
              >
                {step === 1 && !canProceed ? `Выберите ещё ${3 - selectedInterests.size}` : null}
                {step === 1 && canProceed ? 'Далее' : null}
                {step === 3 ? 'Начать' : null}
                {step !== 1 && step !== 3 ? 'Далее' : null}
                {step !== 1 && <ChevronRight className="size-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// --- Step Components ---

function WelcomeStep() {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Animated logo */}
      <motion.div
        className="relative"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
      >
        <div className="w-28 h-28 rounded-full tochka-gradient flex items-center justify-center shadow-2xl">
          <div className="w-23 h-23 rounded-full bg-background flex items-center justify-center">
            <span className="tochka-gradient-text text-4xl font-black">Т</span>
          </div>
        </div>
        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, #6C5CE7, #a29bfe, #fd79a8, #6C5CE7)',
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1.15, 1.25, 1.15],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-2xl font-bold mb-2">Добро пожаловать в Точку</h1>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
          Весь интернет. Все люди. Одна Точка.
        </p>
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        className="flex gap-3 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {['📸', '🎬', '🎵', '🎨', '✈️'].map((emoji, i) => (
          <motion.span
            key={`welcome-emoji-${i}`}
            className="text-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}

function InterestsStep({
  selectedInterests,
  toggleInterest,
}: {
  selectedInterests: Set<string>
  toggleInterest: (id: string) => void
}) {
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div>
        <h2 className="text-xl font-bold mb-1">Что вам интересно?</h2>
        <p className="text-sm text-muted-foreground">Выберите минимум 3 интереса</p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 w-full max-w-sm">
        {INTERESTS.map((interest, i) => {
          const isSelected = selectedInterests.has(interest.id)
          const Icon = interest.icon
          return (
            <motion.button
              key={`interest-${interest.id}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => toggleInterest(interest.id)}
              className={cn(
                'relative flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200',
                isSelected
                  ? 'border-[#6C5CE7] bg-[#6C5CE7]/10 shadow-md shadow-[#6C5CE7]/10'
                  : 'border-border bg-card hover:border-muted-foreground/30'
              )}
            >
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6C5CE7] flex items-center justify-center"
                >
                  <Check className="size-3 text-white" />
                </motion.div>
              )}
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br', interest.color)}>
                <Icon className="size-5 text-white" />
              </div>
              <span className={cn('text-xs font-medium', isSelected ? 'text-[#6C5CE7]' : 'text-muted-foreground')}>
                {interest.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function KodexStep() {
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div>
        <h2 className="text-xl font-bold mb-1">Кодекс — ваша репутация</h2>
        <p className="text-sm text-muted-foreground">Зарабатывайте очки и повышайте уровень</p>
      </div>

      <div className="w-full max-w-sm space-y-3">
        {KODEX_LEVELS.map((lvl, i) => (
          <motion.div
            key={`kodex-level-${lvl.level}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 200, damping: 20 }}
            className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card"
          >
            {/* Level badge */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
              style={{ backgroundColor: lvl.color }}
            >
              {lvl.level}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{lvl.name}</span>
                <span className="text-[10px] text-muted-foreground">{lvl.range}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{lvl.description}</p>
            </div>
            {/* Level indicator dot */}
            <div
              className="size-3 rounded-full shrink-0"
              style={{ backgroundColor: lvl.color, boxShadow: `0 0 6px ${lvl.color}60` }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function DoneStep() {
  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 rounded-full bg-[#6C5CE7]/10 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
          className="w-16 h-16 rounded-full bg-[#6C5CE7] flex items-center justify-center"
        >
          <Check className="size-8 text-white" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-bold mb-2">Готово!</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
          Теперь вы часть Точки. Создавайте, общайтесь и зарабатывайте очки Кодекса!
        </p>
      </motion.div>

      {/* Confetti-like decorations */}
      <motion.div
        className="flex gap-2 mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {['🎉', '✨', '🚀', '💫', '⭐'].map((emoji, i) => (
          <motion.span
            key={`done-emoji-${i}`}
            className="text-xl"
            animate={{ y: [0, -6, 0], rotate: [0, 10, -10, 0] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}
