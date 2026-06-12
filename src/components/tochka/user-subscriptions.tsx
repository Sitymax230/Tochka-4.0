'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  Check,
  Crown,
  Zap,
  ArrowRight,
  Shield,
  Star,
  CreditCard,
  Calendar,
  AlertCircle,
  Sparkles,
  Gift,
  Clock,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { subscriptionPlans, billingHistory, type SubscriptionPlan } from '@/lib/mock-data'
import { cn, formatNumber, formatPrice } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

// ============================================
// Active Subscription Card
// ============================================
function ActiveSubscriptionCard() {
  const { userSubscription, setUserSubscription } = useAppStore()
  const plan = subscriptionPlans.find(p => p.id === userSubscription.planId)

  if (!plan) return null

  const isTrial = userSubscription.status === 'trial'
  const trialDate = userSubscription.trialEndsAt
    ? new Date(userSubscription.trialEndsAt).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : null
  const billingDate = userSubscription.nextBilling
    ? new Date(userSubscription.nextBilling).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-2xl">
              ⭐
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">{plan.name}</h3>
                <Badge className={cn(
                  'text-[10px] border-0',
                  isTrial ? 'bg-amber-500/15 text-amber-600' : 'bg-green-500/15 text-green-600'
                )}>
                  {isTrial ? 'Пробный период' : 'Активна'}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {plan.price > 0 ? `${formatPrice(plan.price)} ₽/${plan.period === 'month' ? 'мес' : 'год'}` : 'Бесплатно'}
              </p>
            </div>
          </div>

          {/* Trial notice */}
          {isTrial && trialDate && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 mb-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="size-4 text-amber-500" />
                <span className="text-sm font-medium text-amber-600">
                  Пробный период до {trialDate}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">После окончания пробного периода будет списание {formatPrice(plan.price)} ₽</p>
              <Button
                size="sm"
                className="mt-2 h-7 text-xs bg-amber-500 hover:bg-amber-600 text-white"
                onClick={() => toast.success('Подписка продлена', { description: 'Пробный период завершён, подписка активирована' })}
              >
                Продлить сейчас
              </Button>
            </div>
          )}

          {/* Billing info */}
          {billingDate && plan.price > 0 && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <CreditCard className="size-3.5" />
              <span>Следующее списание: {billingDate} — {formatPrice(plan.price)} ₽</span>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs h-8 flex-1"
              onClick={() => toast.info('Управление подпиской', { description: 'Открываем настройки подписки...' })}
            >
              Изменить план
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs h-8 flex-1 text-destructive border-destructive/30 hover:bg-destructive/10"
              onClick={() => {
                setUserSubscription({
                  ...userSubscription,
                  status: 'cancelled',
                })
                toast.success('Подписка отменена', { description: 'Вы можете продолжить пользоваться до конца оплаченного периода' })
              }}
            >
              Отменить
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// ============================================
// Plan Card (for switching)
// ============================================
function PlanCard({ plan, isCurrent }: { plan: SubscriptionPlan; isCurrent: boolean }) {
  const { userSubscription, setUserSubscription } = useAppStore()
  const typeColor = plan.type === 'user' ? 'text-primary' : plan.type === 'business' ? 'text-amber-500' : 'text-rose-500'
  const typeLabel = plan.type === 'user' ? 'Пользователь' : plan.type === 'business' ? 'Бизнес' : 'Креатор'

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn(
        'border-border/50 transition-all',
        isCurrent && 'border-primary/40 bg-primary/5'
      )}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm">{plan.name}</h4>
                {isCurrent && (
                  <Badge className="bg-primary/15 text-primary text-[10px] border-0">Текущий</Badge>
                )}
                {plan.status === 'archived' && (
                  <Badge variant="secondary" className="text-[10px]">Архив</Badge>
                )}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge variant="outline" className={cn('text-[10px]', typeColor)}>{typeLabel}</Badge>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold">{plan.price > 0 ? `${formatPrice(plan.price)}` : 'Бесплатно'}</span>
              {plan.price > 0 && <span className="text-xs text-muted-foreground"> ₽/{plan.period === 'month' ? 'мес' : 'год'}</span>}
            </div>
          </div>

          {/* Features preview */}
          <div className="space-y-1 mb-3">
            {plan.features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <Check className="size-3 text-green-500 shrink-0" />
                <span className="text-xs text-muted-foreground">{feature}</span>
              </div>
            ))}
            {plan.features.length > 3 && (
              <span className="text-[10px] text-muted-foreground/60">+ещё {plan.features.length - 3}</span>
            )}
          </div>

          {/* Trial info */}
          {plan.trialDays > 0 && !isCurrent && (
            <div className="text-[11px] text-primary mb-2 flex items-center gap-1">
              <Gift className="size-3" />
              Пробный период: {plan.trialDays} дн.
            </div>
          )}

          {!isCurrent && plan.status === 'active' && (
            <Button
              size="sm"
              className="w-full h-8 text-xs"
              variant={plan.price === 0 ? 'outline' : 'default'}
              onClick={() => {
                setUserSubscription({
                  plan: plan.name,
                  planId: plan.id,
                  status: plan.trialDays > 0 ? 'trial' : 'active',
                  trialEndsAt: plan.trialDays > 0 ? new Date(Date.now() + plan.trialDays * 86400000).toISOString().split('T')[0] : null,
                  nextBilling: plan.price > 0 ? new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0] : null,
                  startedAt: new Date().toISOString().split('T')[0],
                })
                toast.success('План изменён', { description: `Подписка ${plan.name} активирована` })
              }}
            >
              Переключиться
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// ============================================
// Billing History
// ============================================
function BillingHistoryList() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <CreditCard className="size-4 text-primary" />
        <h3 className="font-bold text-sm">История платежей</h3>
      </div>
      <Card className="border-border/50">
        <CardContent className="p-0">
          {billingHistory.map((record, i) => (
            <div key={record.id}>
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm">{record.description}</p>
                  <p className="text-[11px] text-muted-foreground">{record.date}</p>
                </div>
                <div className="text-right">
                  <p className={cn(
                    'text-sm font-medium',
                    record.amount === 0 ? 'text-green-500' : ''
                  )}>
                    {record.amount === 0 ? 'Бесплатно' : `${formatPrice(record.amount)} ₽`}
                  </p>
                  <Badge className={cn(
                    'text-[9px] border-0',
                    record.status === 'paid' ? 'bg-green-500/15 text-green-600' :
                    record.status === 'pending' ? 'bg-amber-500/15 text-amber-600' :
                    'bg-red-500/15 text-red-600'
                  )}>
                    {record.status === 'paid' ? 'Оплачено' :
                     record.status === 'pending' ? 'Ожидает' : 'Возврат'}
                  </Badge>
                </div>
              </div>
              {i < billingHistory.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

// ============================================
// Main User Subscriptions Screen
// ============================================
export function UserSubscriptions() {
  const { userSubscriptionsOpen, setUserSubscriptionsOpen, userSubscription } = useAppStore()

  return (
    <AnimatePresence>
      {userSubscriptionsOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-40 bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <button
                onClick={() => setUserSubscriptionsOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Crown className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Управление подпиской</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto p-4 space-y-6">
            {/* Active subscription */}
            {userSubscription.status !== 'cancelled' && (
              <ActiveSubscriptionCard />
            )}

            {/* Cancelled notice */}
            {userSubscription.status === 'cancelled' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4 text-center"
              >
                <AlertCircle className="size-8 text-destructive mx-auto mb-2" />
                <h3 className="font-bold text-sm">Подписка отменена</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Вы можете продолжить пользоваться до конца оплаченного периода
                </p>
                <Button
                  size="sm"
                  className="mt-3 h-8 text-xs"
                  onClick={() => {
                    useAppStore.getState().setUserSubscription({
                      ...userSubscription,
                      status: 'active',
                    })
                    toast.success('Подписка восстановлена')
                  }}
                >
                  Восстановить подписку
                </Button>
              </motion.div>
            )}

            {/* Available plans */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Star className="size-4 text-primary" />
                <h3 className="font-bold text-sm">Доступные планы</h3>
              </div>
              <div className="space-y-3">
                {subscriptionPlans
                  .filter(p => p.status === 'active')
                  .map(plan => (
                    <PlanCard
                      key={plan.id}
                      plan={plan}
                      isCurrent={plan.id === userSubscription.planId}
                    />
                  ))}
              </div>
            </div>

            {/* Billing history */}
            <BillingHistoryList />

            {/* Help */}
            <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-primary/10 p-4 text-center">
              <Shield className="size-8 text-primary/40 mx-auto mb-2" />
              <h4 className="font-semibold text-sm">Нужна помощь?</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Свяжитесь с поддержкой по вопросам подписки и оплаты
              </p>
              <Button variant="outline" size="sm" className="mt-3 h-8 text-xs">
                Написать в поддержку
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
