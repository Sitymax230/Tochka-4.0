'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Shield,
  Clock,
  Users,
  MessageCircle,
  MessageSquare,
  MapPin,
  Lock,
  AlertTriangle,
  Loader2,
  Check,
  Eye,
  Calendar,
  Ban,
  Settings,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/lib/utils-tochka'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { users } from '@/lib/mock-data'

// ============================================
// Code Verification Step
// ============================================

function CodeVerification({ onVerified }: { onVerified: () => void }) {
  const [code, setCode] = useState(['', '', '', ''])
  const [verifying, setVerifying] = useState(false)
  const [error, setError] = useState(false)

  const handleVerify = () => {
    if (code.some((d) => d === '')) return
    setVerifying(true)
    setError(false)
    // Mock: any 4-digit code works
    setTimeout(() => {
      setVerifying(false)
      onVerified()
    }, 1500)
  }

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const newCode = [...code]
    newCode[index] = digit
    setCode(newCode)
  }

  return (
    <div className="flex flex-col items-center px-6 pt-8">
      <motion.div
        className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <Lock className="w-8 h-8 text-primary" />
      </motion.div>

      <h2 className="text-lg font-bold text-foreground mb-2 text-center">
        Подтверждение родителя
      </h2>
      <p className="text-sm text-muted-foreground mb-8 text-center max-w-[300px]">
        Введите код, отправленный на номер родителя
      </p>

      <div className="flex gap-3 mb-6">
        {code.map((digit, i) => (
          <input
            key={`parental-code-${i}`}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            className="w-12 h-12 rounded-[10px] bg-card border text-center text-[24px] font-bold text-foreground outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary/30"
            style={{
              borderColor: digit ? 'var(--primary)' : 'var(--border)',
            }}
          />
        ))}
      </div>

      {error && (
        <p className="text-sm text-destructive mb-4">Неверный код</p>
      )}

      <Button
        className="w-full max-w-[300px] h-12 rounded-full"
        disabled={code.some((d) => d === '') || verifying}
        onClick={handleVerify}
      >
        {verifying ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Проверка...
          </>
        ) : (
          'Подтвердить'
        )}
      </Button>
    </div>
  )
}

// ============================================
// Parental Control Dashboard
// ============================================

function ParentalDashboard({ onBack }: { onBack: () => void }) {
  const { parentalControls, setParentalControls } = useAppStore()
  const [blockConfirm, setBlockConfirm] = useState(false)

  // Mock child data
  const childUser = users[0]
  const childFriends = users.slice(1, 5)

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
        <button
          onClick={onBack}
          className="p-1 rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <Shield className="w-5 h-5 text-primary" />
        <h1 className="text-lg font-bold">Родительский контроль</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Child Profile Summary */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="size-12">
              <AvatarImage src={childUser?.avatar} alt={childUser?.name} />
              <AvatarFallback>{childUser?.name?.slice(0, 2) || 'РБ'}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{childUser?.name || 'Ребёнок'}</p>
              <Badge variant="secondary" className="text-[10px] mt-0.5">
                <Lock className="size-3 mr-1" />
                Несовершеннолетний
              </Badge>
            </div>
          </div>
        </div>

        {/* Friends List */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Users className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">Друзья и подписки</h3>
            <Badge variant="secondary" className="text-[10px]">{childFriends.length}</Badge>
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {childFriends.map((friend) => (
              <div key={friend.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50">
                <Avatar className="size-8">
                  <AvatarImage src={friend.avatar} alt={friend.name} />
                  <AvatarFallback className="text-xs">{friend.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{friend.name}</p>
                  <p className="text-xs text-muted-foreground">@{friend.username}</p>
                </div>
                <Eye className="size-3.5 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {/* Daily Time Limit */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">Дневной лимит времени</h3>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: '1 ч', value: 1 },
              { label: '2 ч', value: 2 },
              { label: '3 ч', value: 3 },
              { label: 'Без ограничений', value: null },
            ].map((option) => (
              <button
                key={`time-limit-${option.value ?? 'unlimited'}`}
                onClick={() => setParentalControls({ dailyLimit: option.value })}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  parentalControls.dailyLimit === option.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/60 text-muted-foreground hover:bg-muted'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Publication History */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">История публикаций</h3>
          </div>
          <div className="space-y-2">
            {[
              { text: 'Фотография из парка', time: '2 часа назад', type: 'photo' },
              { text: 'Комментарий к посту', time: '5 часов назад', type: 'comment' },
              { text: 'Новый пост', time: 'Вчера', type: 'post' },
            ].map((pub, idx) => (
              <div key={`pub-${idx}`} className="flex items-center gap-2 p-2 rounded-lg bg-muted/30">
                <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="size-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{pub.text}</p>
                  <p className="text-xs text-muted-foreground">{pub.time}</p>
                </div>
                <Eye className="size-3.5 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {/* Feature Toggles */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="size-4 text-primary" />
            <h3 className="font-semibold text-sm">Управление функциями</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Чаты</p>
                  <p className="text-xs text-muted-foreground">Разрешить переписку</p>
                </div>
              </div>
              <Switch
                checked={parentalControls.chatsEnabled}
                onCheckedChange={(checked) => setParentalControls({ chatsEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Комментарии</p>
                  <p className="text-xs text-muted-foreground">Разрешить комментирование</p>
                </div>
              </div>
              <Switch
                checked={parentalControls.commentsEnabled}
                onCheckedChange={(checked) => setParentalControls({ commentsEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Геолокация</p>
                  <p className="text-xs text-muted-foreground">Разрешить гео-истории и маяки</p>
                </div>
              </div>
              <Switch
                checked={parentalControls.geoEnabled}
                onCheckedChange={(checked) => setParentalControls({ geoEnabled: checked })}
              />
            </div>
          </div>
        </div>

        {/* Emergency Block */}
        <div className="p-4">
          {!blockConfirm ? (
            <Button
              variant="outline"
              className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => setBlockConfirm(true)}
            >
              <Ban className="size-4 mr-2" />
              Заблокировать аккаунт
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20">
                <AlertTriangle className="size-5 text-destructive shrink-0" />
                <p className="text-sm text-destructive">
                  Вы уверены? Аккаунт будет полностью заблокирован.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setBlockConfirm(false)}
                >
                  Отмена
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={() => {
                    // Mock: block account
                    setBlockConfirm(false)
                  }}
                >
                  Заблокировать
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================================
// Main Parental Control Screen
// ============================================

export function ParentalControlScreen() {
  const { parentalControlOpen, setParentalControlOpen } = useAppStore()
  const [verified, setVerified] = useState(false)

  if (!parentalControlOpen) return null

  return (
    <AnimatePresence>
      {parentalControlOpen && (
        <motion.div
          className="fixed inset-0 z-[100] bg-background flex flex-col"
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {!verified ? (
            <div className="flex-1 flex flex-col">
              {/* Back button */}
              <div className="px-4 py-3 border-b border-border">
                <button
                  onClick={() => setParentalControlOpen(false)}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="text-sm">Назад</span>
                </button>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <CodeVerification onVerified={() => setVerified(true)} />
              </div>
            </div>
          ) : (
            <ParentalDashboard onBack={() => setParentalControlOpen(false)} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
