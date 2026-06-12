'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore, type AuthState } from '@/stores/app-store'
import { authApi } from '@/lib/api'
import { ArrowLeft, Camera, Check, Shield, Calendar, AlertCircle, Loader2, Lock } from 'lucide-react'

/* ────────────────────────── helpers ────────────────────────── */

/** Format raw digits to (999) 999-99-99 mask */
function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 10)
  let out = ''
  if (d.length > 0) out += '(' + d.slice(0, 3)
  if (d.length >= 3) out += ') '
  if (d.length > 3) out += d.slice(3, 6)
  if (d.length > 6) out += '-' + d.slice(6, 8)
  if (d.length > 8) out += '-' + d.slice(8, 10)
  return out
}

/** Extract raw 10 digits from a masked string */
function rawDigits(masked: string): string {
  return masked.replace(/\D/g, '').slice(0, 10)
}

/** Format phone for display: +7 999 123-45-67 */
function displayPhone(raw10: string): string {
  if (raw10.length < 10) return `+7 ${raw10}`
  return `+7 ${raw10.slice(0, 3)} ${raw10.slice(3, 6)}-${raw10.slice(6, 8)}-${raw10.slice(8, 10)}`
}

/** Calculate age from date of birth */
function calculateAge(dob: Date): number {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  return age
}

/* ────────────────────────── slide transition ────────────────────────── */

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
}

const slideTransition = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const }

/* ═══════════════════════════════════════════════════════════════
   PHONE LOGIN SCREEN
   ═══════════════════════════════════════════════════════════════ */

function PhoneLoginScreen({ onNavigate }: { onNavigate: () => void }) {
  const { setAuthState, setPhoneNumber, phoneNumber } = useAppStore()
  const [inputVal, setInputVal] = useState(
    phoneNumber ? formatPhone(phoneNumber.replace(/^7/, '')) : ''
  )
  const inputRef = useRef<HTMLInputElement>(null)

  const digits = rawDigits(inputVal)
  const isValid = digits.length === 10

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = rawDigits(e.target.value)
      const masked = formatPhone(raw)
      setInputVal(masked)
      setPhoneNumber(raw.length > 0 ? '7' + raw : '')
    },
    [setPhoneNumber]
  )

  const handleSubmit = () => {
    if (!isValid) return
    setPhoneNumber('7' + digits)
    onNavigate()
    setAuthState('code')
  }

  const handleGosuslugi = () => {
    // Mock: simulate instant auth via Gosuslugi
    setPhoneNumber('79991234567')
    onNavigate()
    setAuthState('profile')
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <motion.div
      className="flex flex-col items-center px-8 pt-16 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Logo */}
      <motion.div
        className="w-20 h-20 rounded-full tochka-gradient flex items-center justify-center shadow-xl mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="text-white text-3xl font-black">Т</span>
      </motion.div>

      {/* Title */}
      <h1 className="text-[20px] font-bold text-foreground mb-2 text-center">
        Вход / Регистрация
      </h1>

      {/* Subtitle */}
      <p className="text-[15px] text-muted-foreground mb-8 text-center">
        Введите номер телефона
      </p>

      {/* Phone input */}
      <div className="w-full max-w-[326px] relative">
        <div
          className="flex items-center h-14 rounded-xl bg-card border transition-colors duration-200 px-4 gap-2"
          style={{
            borderColor: isValid
              ? 'var(--primary)'
              : 'var(--border)',
          }}
        >
          <span className="text-[16px] font-semibold text-foreground whitespace-nowrap select-none">
            +7
          </span>
          <div className="w-px h-6 bg-border" />
          <input
            ref={inputRef}
            type="tel"
            inputMode="numeric"
            value={inputVal}
            onChange={handleInput}
            placeholder="(999) 123-45-67"
            className="flex-1 bg-transparent text-[16px] text-foreground outline-none placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      {/* Submit button */}
      <motion.button
        className="w-full max-w-[326px] h-[50px] rounded-full mt-8 text-white font-semibold text-[16px] transition-all duration-200 disabled:cursor-not-allowed"
        style={{
          background: isValid
            ? 'var(--primary)'
            : 'rgba(108, 92, 231, 0.4)',
          color: isValid ? 'white' : 'rgba(255,255,255,0.7)',
        }}
        disabled={!isValid}
        onClick={handleSubmit}
        whileTap={isValid ? { scale: 0.97 } : undefined}
      >
        Получить код
      </motion.button>

      {/* Gosuslugi link */}
      <button
        className="mt-6 text-[14px] text-primary font-medium hover:underline underline-offset-4"
        onClick={handleGosuslugi}
      >
        Войти через Госуслуги
      </button>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SMS CODE VERIFICATION SCREEN
   ═══════════════════════════════════════════════════════════════ */

function SMSCodeScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate: () => void }) {
  const { setAuthState, phoneNumber } = useAppStore()
  const [code, setCode] = useState(['', '', '', ''])
  const [timer, setTimer] = useState(59)
  const refs = useRef<(HTMLInputElement | null)[]>([])

  // Derive canResend from timer value
  const canResend = timer <= 0

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return
    const t = setTimeout(() => setTimer((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [timer])

  // Auto-advance when all 4 digits entered
  useEffect(() => {
    if (code.every((d) => d !== '')) {
      // Simulate verification success after a brief delay
      const t = setTimeout(() => {
        onNavigate()
        setAuthState('profile')
      }, 600)
      return () => clearTimeout(t)
    }
  }, [code, setAuthState, onNavigate])

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    if (!digit && value !== '') return // non-digit input

    const newCode = [...code]
    newCode[index] = digit
    setCode(newCode)

    // Auto-advance to next box
    if (digit && index < 3) {
      refs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      refs.current[index - 1]?.focus()
    }
  }

  const handleResend = () => {
    setTimer(59)
    setCode(['', '', '', ''])
    refs.current[0]?.focus()
  }

  const displayPhoneNum = displayPhone(phoneNumber.replace(/^7/, '') || '9991234567')

  return (
    <motion.div
      className="flex flex-col items-center px-8 pt-8 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Back button */}
      <div className="w-full max-w-[326px] mb-8">
        <button
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => { onBack(); setAuthState('phone') }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[14px]">Назад</span>
        </button>
      </div>

      {/* Title */}
      <h1 className="text-[20px] font-bold text-foreground mb-2 text-center">
        Введите код из SMS
      </h1>

      {/* Subtitle */}
      <p className="text-[14px] text-muted-foreground mb-10 text-center">
        Код отправлен на {displayPhoneNum}
      </p>

      {/* Code input boxes */}
      <div className="flex gap-3 mb-8">
        {code.map((digit, i) => (
          <input
            key={`code-box-${i}`}
            ref={(el) => { refs.current[i] = el }}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="w-12 h-12 rounded-[10px] bg-card border text-center text-[24px] font-bold text-foreground outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary/30"
            style={{
              borderColor: digit ? 'var(--primary)' : 'var(--border)',
            }}
          />
        ))}
      </div>

      {/* Timer / Resend */}
      <div className="h-6">
        {!canResend ? (
          <p className="text-[14px] text-muted-foreground">
            Отправить повторно через 0:{timer.toString().padStart(2, '0')}
          </p>
        ) : (
          <button
            className="text-[14px] text-primary font-medium hover:underline underline-offset-4"
            onClick={handleResend}
          >
            Отправить снова
          </button>
        )}
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   PARENTAL CONSENT SCREEN (for minors 14-17)
   ═══════════════════════════════════════════════════════════════ */

function ParentalConsentScreen({ onBack, onApproved }: { onBack: () => void; onApproved: () => void }) {
  const { setAuthState } = useAppStore()
  const [parentPhone, setParentPhone] = useState('')
  const [consentStatus, setConsentStatus] = useState<'idle' | 'pending' | 'approved'>('idle')

  const handleSendRequest = async () => {
    if (parentPhone.replace(/\D/g, '').length < 10) return
    setConsentStatus('pending')
    // Mock: automatically approve after 2 seconds
    setTimeout(async () => {
      setConsentStatus('approved')
      setTimeout(async () => {
        onApproved()
        try {
          await useAppStore.getState().loginUser('user-1')
        } catch {
          setAuthState('authenticated')
        }
      }, 800)
    }, 2000)
  }

  return (
    <motion.div
      className="flex flex-col items-center px-8 pt-8 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Back button */}
      <div className="w-full max-w-[326px] mb-6">
        <button
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          onClick={onBack}
          disabled={consentStatus === 'pending'}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[14px]">Назад</span>
        </button>
      </div>

      {/* Shield icon */}
      <motion.div
        className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Shield className="w-8 h-8 text-primary" />
      </motion.div>

      {/* Title */}
      <h1 className="text-[20px] font-bold text-foreground mb-2 text-center">
        Согласие законного представителя
      </h1>

      {/* Subtitle */}
      <p className="text-[14px] text-muted-foreground mb-8 text-center max-w-[326px]">
        Для регистрации лицам младше 18 лет требуется согласие родителя или законного представителя
      </p>

      {consentStatus === 'idle' && (
        <motion.div
          className="w-full max-w-[326px] space-y-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Parent phone */}
          <div>
            <label className="text-[13px] text-muted-foreground mb-1.5 block">
              Телефон родителя / опекуна <span className="text-destructive">*</span>
            </label>
            <div className="flex items-center h-14 rounded-xl bg-card border border-border px-4 gap-2">
              <span className="text-[16px] font-semibold text-foreground whitespace-nowrap select-none">+7</span>
              <div className="w-px h-6 bg-border" />
              <input
                type="tel"
                inputMode="numeric"
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value)}
                placeholder="(999) 123-45-67"
                className="flex-1 bg-transparent text-[16px] text-foreground outline-none placeholder:text-muted-foreground/50"
              />
            </div>
          </div>

          {/* Submit button */}
          <motion.button
            className="w-full h-[50px] rounded-full text-white font-semibold text-[16px] transition-all duration-200 disabled:cursor-not-allowed"
            style={{
              background: parentPhone.replace(/\D/g, '').length >= 10
                ? 'var(--primary)'
                : 'rgba(108, 92, 231, 0.4)',
              color: parentPhone.replace(/\D/g, '').length >= 10
                ? 'white'
                : 'rgba(255,255,255,0.7)',
            }}
            disabled={parentPhone.replace(/\D/g, '').length < 10}
            onClick={handleSendRequest}
            whileTap={parentPhone.replace(/\D/g, '').length >= 10 ? { scale: 0.97 } : undefined}
          >
            Отправить запрос
          </motion.button>
        </motion.div>
      )}

      {consentStatus === 'pending' && (
        <motion.div
          className="flex flex-col items-center py-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 className="w-10 h-10 text-primary" />
          </motion.div>
          <p className="mt-4 text-[15px] font-medium text-foreground">
            Ожидание подтверждения
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Запрос отправлен на номер +7 {parentPhone}
          </p>
        </motion.div>
      )}

      {consentStatus === 'approved' && (
        <motion.div
          className="flex flex-col items-center py-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          >
            <Check className="w-8 h-8 text-green-600" />
          </motion.div>
          <p className="mt-4 text-[15px] font-medium text-foreground">
            Согласие получено!
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Перенаправление...
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   PROFILE CREATION SCREEN
   ═══════════════════════════════════════════════════════════════ */

type ProfileStep = 'form' | 'age_blocked' | 'parental_consent'

function ProfileCreationScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate: () => void }) {
  const { setAuthState, setIsMinor } = useAppStore()
  const [nickname, setNickname] = useState('')
  const [name, setName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [nicknameDirty, setNicknameDirty] = useState(false)
  const [nicknameValid, setNicknameValid] = useState(false)
  const [step, setStep] = useState<ProfileStep>('form')
  const [userAge, setUserAge] = useState<number | null>(null)

  // Mock nickname availability check (debounced) — only sets state in timeout callback
  useEffect(() => {
    if (!nicknameDirty || nickname.length < 3) return
    const t = setTimeout(() => {
      // Mock: all nicknames with 3+ chars are "available"
      setNicknameValid(true)
    }, 500)
    return () => clearTimeout(t)
  }, [nickname, nicknameDirty])

  const isReady = nickname.length >= 3 && nicknameValid && dateOfBirth !== ''

  const handleDone = () => {
    if (!dateOfBirth) return

    const dob = new Date(dateOfBirth)
    const age = calculateAge(dob)
    setUserAge(age)

    if (age < 14) {
      setStep('age_blocked')
      return
    }

    if (age < 18) {
      setIsMinor(true)
      setStep('parental_consent')
      return
    }

    // Adult: register via API then proceed
    setIsMinor(false)
    handleRegister()
  }

  const handleRegister = async () => {
    try {
      const result = await authApi.register({
        phone: useAppStore.getState().phoneNumber,
        username: nickname,
        name: name || nickname,
        dateOfBirth,
      })
      if (result.user?.id) {
        await useAppStore.getState().loginUser(result.user.id)
      }
    } catch {
      // Fallback: register as user-1 for demo
      await useAppStore.getState().loginUser('user-1')
    }
    onNavigate()
  }

  // Age blocked screen
  if (step === 'age_blocked') {
    return (
      <motion.div
        className="flex flex-col items-center px-8 pt-16 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <AlertCircle className="w-10 h-10 text-destructive" />
        </motion.div>
        <h1 className="text-[20px] font-bold text-foreground mb-2 text-center">
          Регистрация недоступна
        </h1>
        <p className="text-[15px] text-muted-foreground mb-8 text-center max-w-[326px]">
          Регистрация доступна с 14 лет
        </p>
        <button
          className="w-full max-w-[326px] h-[50px] rounded-full bg-primary text-white font-semibold text-[16px]"
          onClick={() => setStep('form')}
        >
          Понятно
        </button>
      </motion.div>
    )
  }

  // Parental consent step
  if (step === 'parental_consent') {
    return (
      <ParentalConsentScreen
        onBack={() => setStep('form')}
        onApproved={onNavigate}
      />
    )
  }

  return (
    <motion.div
      className="flex flex-col items-center px-8 pt-8 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Back button */}
      <div className="w-full max-w-[326px] mb-6">
        <button
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => { onBack(); setAuthState('code') }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[14px]">Назад</span>
        </button>
      </div>

      {/* Avatar placeholder */}
      <motion.div
        className="relative mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="w-[100px] h-[100px] rounded-full bg-card border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
          <Camera className="w-8 h-8 text-muted-foreground/50" />
        </div>
        {/* Small edit badge */}
        <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md">
          <Camera className="w-4 h-4 text-white" />
        </div>
      </motion.div>

      {/* Nickname field */}
      <div className="w-full max-w-[326px] mb-4">
        <label className="text-[13px] text-muted-foreground mb-1.5 block">
          Никнейм <span className="text-destructive">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={nickname}
            onChange={(e) => {
              const val = e.target.value.replace(/[^a-zA-Z0-9_а-яА-Я]/g, '')
              setNickname(val)
              setNicknameDirty(val.length >= 3)
              setNicknameValid(false)
            }}
            placeholder="ваш_никнейм"
            className="w-full h-14 rounded-xl bg-card border px-4 pr-10 text-[16px] text-foreground outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50"
            style={{
              borderColor: nicknameValid ? 'var(--tochka-success)' : 'var(--border)',
            }}
          />
          {nicknameValid && (
            <motion.div
              className="absolute right-3 top-1/2 -translate-y-1/2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Check className="w-5 h-5 text-tochka-success" />
            </motion.div>
          )}
        </div>
      </div>

      {/* Name field */}
      <div className="w-full max-w-[326px] mb-4">
        <label className="text-[13px] text-muted-foreground mb-1.5 block">
          Имя <span className="text-muted-foreground/50">(необязательно)</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как вас зовут?"
          className="w-full h-14 rounded-xl bg-card border border-border px-4 text-[16px] text-foreground outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50"
        />
      </div>

      {/* Date of Birth field */}
      <div className="w-full max-w-[326px] mb-8">
        <label className="text-[13px] text-muted-foreground mb-1.5 block">
          Дата рождения <span className="text-destructive">*</span>
        </label>
        <div className="relative">
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="w-full h-14 rounded-xl bg-card border border-border px-4 text-[16px] text-foreground outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50"
            style={{
              borderColor: dateOfBirth ? 'var(--primary)' : 'var(--border)',
              colorScheme: 'dark',
            }}
          />
          {!dateOfBirth && (
            <div className="absolute inset-0 flex items-center px-4 pointer-events-none">
              <Calendar className="w-5 h-5 text-muted-foreground/50 mr-2" />
              <span className="text-muted-foreground/50 text-[16px]">Выберите дату</span>
            </div>
          )}
        </div>
        {/* Age indicator */}
        {dateOfBirth && userAge !== null && (
          <motion.div
            className="flex items-center gap-1.5 mt-2"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {userAge < 18 && <Lock className="size-3.5 text-primary" />}
            <span className={`text-[12px] ${userAge < 14 ? 'text-destructive' : userAge < 18 ? 'text-primary' : 'text-muted-foreground'}`}>
              {userAge < 14 ? 'Регистрация с 14 лет' : userAge < 18 ? `${userAge} лет — требуется согласие родителя` : `${userAge} лет`}
            </span>
          </motion.div>
        )}
      </div>

      {/* Done button */}
      <motion.button
        className="w-full max-w-[326px] h-[50px] rounded-full text-white font-semibold text-[16px] transition-all duration-200 disabled:cursor-not-allowed"
        style={{
          background: isReady ? 'var(--primary)' : 'rgba(108, 92, 231, 0.4)',
          color: isReady ? 'white' : 'rgba(255,255,255,0.7)',
        }}
        disabled={!isReady}
        onClick={handleDone}
        whileTap={isReady ? { scale: 0.97 } : undefined}
      >
        Готово
      </motion.button>

      {/* ESIA binding note */}
      <div className="mt-8 w-full max-w-[326px]">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
          <Shield className="w-8 h-8 text-primary shrink-0" />
          <div>
            <p className="text-[13px] font-medium text-foreground">
              Привязать Госуслуги
            </p>
            <p className="text-[12px] text-muted-foreground">
              Подтвердите личность через ЕСИА для доступа к сервисам
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   MAIN AUTH SCREEN COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export function AuthScreen() {
  const { authState, setAuthState } = useAppStore()
  const [direction, setDirection] = useState(1)

  // Map auth state to screen — pass direction setter so back buttons can animate reverse
  const getScreen = () => {
    switch (authState) {
      case 'phone':
        return <PhoneLoginScreen onNavigate={() => setDirection(1)} />
      case 'code':
        return <SMSCodeScreen onBack={() => setDirection(-1)} onNavigate={() => setDirection(1)} />
      case 'profile':
        return <ProfileCreationScreen onBack={() => setDirection(-1)} onNavigate={() => setDirection(1)} />
      case 'unauthenticated':
      default:
        return <PhoneLoginScreen onNavigate={() => setDirection(1)} />
    }
  }

  // Don't render if authenticated
  if (authState === 'authenticated') return null

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col items-center bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Subtle gradient background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(108,92,231,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative flex-1 w-full flex items-start justify-center overflow-y-auto pb-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={authState}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={slideTransition}
            className="flex flex-col items-center w-full"
          >
            {getScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Skip button for demo/testing */}
      <button
        onClick={async () => {
          try {
            // Try to login as the first user from the API
            const res = await fetch('/api/users?limit=1')
            if (res.ok) {
              const data = await res.json()
              const users = data.users || data
              if (Array.isArray(users) && users.length > 0) {
                await useAppStore.getState().loginUser(users[0].id)
                return
              }
            }
          } catch { /* ignore */ }
          // Fallback: just set auth state
          setAuthState('authenticated')
        }}
        className="absolute bottom-8 right-4 text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors z-[310] bg-background/80 backdrop-blur-sm px-3 py-2 rounded-lg"
      >
        Пропустить →
      </button>
    </motion.div>
  )
}
