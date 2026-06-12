'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  Check,
  Crown,
  Zap,
  Coins,
  ArrowRight,
  Gift,
  Star,
  Shield,
  TrendingUp,
  Sparkles,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { subscriptionTiers, type SubscriptionTier } from '@/lib/mock-data'
import { cn, formatNumber, formatPrice, getKodexLevelColor } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Points Earning Methods
// ============================================
const earnMethods = [
  { id: 'earn-1', action: 'Ежедневный вход', amount: 10, icon: '📅' },
  { id: 'earn-2', action: 'Публикация поста', amount: 50, icon: '📝' },
  { id: 'earn-3', action: 'Получение лайка', amount: 5, icon: '❤️' },
  { id: 'earn-4', action: 'Комментарий', amount: 20, icon: '💬' },
  { id: 'earn-5', action: 'Активация маяка', amount: 30, icon: '🔦' },
  { id: 'earn-6', action: 'Наставничество', amount: 200, icon: '🎓' },
  { id: 'earn-7', action: 'Приглашение друга', amount: 100, icon: '👋' },
]

const spendMethods = [
  { id: 'spend-1', action: 'Стикерпак', amount: 50, icon: '🎨' },
  { id: 'spend-2', action: 'Буст профиля', amount: 1000, icon: '🚀' },
  { id: 'spend-3', action: 'Скидка на подписку', amount: 500, icon: '💳' },
  { id: 'spend-4', action: 'Подарок другу', amount: 100, icon: '🎁' },
]

// ============================================
// Subscription Card
// ============================================
function SubscriptionCard({ tier, index }: { tier: SubscriptionTier; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="relative"
    >
      <div className={cn(
        'rounded-2xl border overflow-hidden transition-all',
        tier.popular ? 'border-primary/40 shadow-lg shadow-primary/10' : 'border-border'
      )}>
        {/* Popular badge */}
        {tier.popular && (
          <div className="bg-primary text-white text-center py-1 text-xs font-semibold">
            ⭐ Популярный выбор
          </div>
        )}

        {/* Gradient header */}
        <div className={cn('bg-gradient-to-br p-4', tier.gradient)}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
                {tier.icon}
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">{tier.name}</h3>
                <p className="text-white/70 text-xs">{tier.description}</p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-3xl font-black text-white">{tier.price}</span>
            <span className="text-white/70 text-sm">₽/{tier.period}</span>
          </div>
        </div>

        {/* Features */}
        <div className="bg-card/80 backdrop-blur-sm p-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-sm font-medium">
              {tier.features.length} возможностей
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronLeft className="size-4 text-muted-foreground -rotate-90" />
            </motion.div>
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-2 mt-3">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                        <Check className="size-3 text-green-500" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            className={cn(
              'w-full mt-4 text-sm font-semibold',
              tier.popular
                ? 'bg-primary hover:bg-primary/90 text-white'
                : 'bg-card border border-border hover:border-primary/30 text-foreground'
            )}
            variant={tier.popular ? 'default' : 'outline'}
            onClick={() => toast.success('Подключение подписки', { description: `${tier.name} — ${formatPrice(tier.price)}/мес` })}
          >
            Подключить {tier.name}
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Active Subscription Status
// ============================================
function ActiveSubscriptionBanner() {
  // Mock: user has Messenger+ subscription
  const hasSubscription = true
  const activeSub = subscriptionTiers.find(s => s.id === 'sub-messenger')

  if (!hasSubscription || !activeSub) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-sky-500/10 via-sky-500/5 to-transparent rounded-2xl border border-sky-500/20 p-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center text-xl">
          {activeSub.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-bold text-sm">{activeSub.name}</h4>
            <Badge className="bg-green-500/10 text-green-600 text-[10px] border-green-500/20">Активна</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">Следующее списание: 15 марта — {formatPrice(activeSub.price)}</p>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <Button variant="outline" size="sm" className="text-xs h-7 flex-1">Управлять</Button>
        <Button variant="outline" size="sm" className="text-xs h-7 flex-1">Отменить</Button>
      </div>
    </motion.div>
  )
}

// ============================================
// Main Subscriptions Screen
// ============================================
export function SubscriptionsScreen() {
  const { subscriptionsOpen, setSubscriptionsOpen, currentUser } = useAppStore()
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'points'>('subscriptions')

  const pointsBalance = 2450 // mock

  return (
    <AnimatePresence>
      {subscriptionsOpen && (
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
                onClick={() => setSubscriptionsOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Crown className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Подписки</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* Tab Switcher */}
            <div className="flex px-4 border-b border-border">
              <button
                onClick={() => setActiveTab('subscriptions')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors relative',
                  activeTab === 'subscriptions' ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <Crown className="size-4" />
                Подписки
                {activeTab === 'subscriptions' && (
                  <motion.div
                    layoutId="sub-tab"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab('points')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors relative',
                  activeTab === 'points' ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <Coins className="size-4" />
                Очки
                {activeTab === 'points' && (
                  <motion.div
                    layoutId="sub-tab"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                  />
                )}
              </button>
            </div>

            {/* Subscriptions Tab */}
            {activeTab === 'subscriptions' && (
              <div className="p-4">
                {/* Active subscription banner */}
                <div className="mb-4">
                  <ActiveSubscriptionBanner />
                </div>

                {/* Subscription Tiers */}
                <div className="space-y-4">
                  {subscriptionTiers.map((tier, idx) => (
                    <SubscriptionCard key={tier.id} tier={tier} index={idx} />
                  ))}
                </div>

                {/* Comparison note */}
                <div className="mt-6 text-center">
                  <p className="text-xs text-muted-foreground">
                    Все подписки можно оплатить очками Кодекса
                  </p>
                  <Button
                    variant="link"
                    className="text-xs text-primary p-0 h-auto mt-1"
                  >
                    Сравнить все тарифы
                    <ArrowRight className="size-3 ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* Points Tab */}
            {activeTab === 'points' && (
              <div className="p-4">
                {/* Points Balance Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4 mb-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                      <Coins className="size-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">Ваш баланс</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-primary">{formatNumber(pointsBalance)}</span>
                        <span className="text-sm text-muted-foreground">очков</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-3">
                    <div className="flex-1 bg-background/60 rounded-xl p-2 text-center">
                      <p className="text-xs font-bold text-green-500">+1 240</p>
                      <p className="text-[10px] text-muted-foreground">За неделю</p>
                    </div>
                    <div className="flex-1 bg-background/60 rounded-xl p-2 text-center">
                      <p className="text-xs font-bold text-red-400">-500</p>
                      <p className="text-[10px] text-muted-foreground">Потрачено</p>
                    </div>
                    <div className="flex-1 bg-background/60 rounded-xl p-2 text-center">
                      <p className="text-xs font-bold">12</p>
                      <p className="text-[10px] text-muted-foreground">Операций</p>
                    </div>
                  </div>
                </motion.div>

                {/* How to Earn */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="size-4 text-green-500" />
                    <h3 className="font-bold text-sm">Как заработать</h3>
                  </div>
                  <div className="space-y-2">
                    {earnMethods.map((method, idx) => (
                      <motion.div
                        key={method.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-card/80 border border-border"
                      >
                        <span className="text-lg">{method.icon}</span>
                        <span className="text-sm flex-1">{method.action}</span>
                        <Badge className="bg-green-500/10 text-green-600 text-[10px] border-green-500/20">
                          +{method.amount}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* How to Spend */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Gift className="size-4 text-primary" />
                    <h3 className="font-bold text-sm">На что потратить</h3>
                  </div>
                  <div className="space-y-2">
                    {spendMethods.map((method, idx) => (
                      <motion.div
                        key={method.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-card/80 border border-border"
                      >
                        <span className="text-lg">{method.icon}</span>
                        <span className="text-sm flex-1">{method.action}</span>
                        <Badge variant="secondary" className="text-[10px]">
                          {method.amount} очков
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Info Card */}
                <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-2xl border border-primary/10 p-4 text-center">
                  <Shield className="size-8 text-primary/40 mx-auto mb-2" />
                  <h4 className="font-semibold text-sm">Очки Кодекса</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Очки начисляются за активность и подтверждаются Кодексом.
                    Используйте их для покупок, подписок и бустов.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
