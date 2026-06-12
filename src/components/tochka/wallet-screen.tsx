'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Wallet,
  Plus,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShoppingBag,
  Gift,
  BarChart3,
  CreditCard,
  Star,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Shield,
  Zap,
  Check,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { cn } from '@/lib/utils-tochka';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

// Mock transactions
const TRANSACTIONS = [
  { id: 't1', icon: '📝', title: 'За пост «Московские закаты»', amount: '+50', amountType: 'positive' as const, time: '2 мин назад' },
  { id: 't2', icon: '🛒', title: 'Кодекс-магазин', amount: '-100', amountType: 'negative' as const, time: '1 час назад' },
  { id: 't3', icon: '🎓', title: 'Наставничество', amount: '+200', amountType: 'positive' as const, time: '3 часа назад' },
  { id: 't4', icon: '🎨', title: 'Стикеры', amount: '-50', amountType: 'negative' as const, time: '5 часов назад' },
  { id: 't5', icon: '❤️', title: 'Волонтёрство', amount: '+150', amountType: 'positive' as const, time: 'Вчера' },
  { id: 't6', icon: '🏆', title: 'Баттл победа', amount: '+300', amountType: 'positive' as const, time: 'Вчера' },
  { id: 't7', icon: '🎤', title: 'Комната стрим', amount: '+75', amountType: 'positive' as const, time: '2 дня назад' },
  { id: 't8', icon: '🛍️', title: 'Худи «Кодекс»', amount: '-500', amountType: 'negative' as const, time: '3 дня назад' },
  { id: 't9', icon: '📍', title: 'Гео-задание', amount: '+30', amountType: 'positive' as const, time: '4 дня назад' },
  { id: 't10', icon: '👥', title: 'Реферал', amount: '+100', amountType: 'positive' as const, time: '5 дней назад' },
  { id: 't11', icon: '🎵', title: 'Аудио-подписка', amount: '-299', amountType: 'negative' as const, time: '1 неделю назад' },
  { id: 't12', icon: '⭐', title: 'Ежедневный бонус', amount: '+10', amountType: 'positive' as const, time: '1 неделю назад' },
];

const QUICK_ACTIONS = [
  { icon: ArrowUpFromLine, label: 'Перевести', color: '#6C5CE7' },
  { icon: ShoppingBag, label: 'Магазин', color: '#e67e22' },
  { icon: Gift, label: 'Подарить', color: '#E74C3C' },
  { icon: BarChart3, label: 'История', color: '#2ECC71' },
];

const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Бесплатный',
    price: '0 ₽',
    period: '',
    features: ['Базовые фильтры', '5 загрузок/день', 'Стандартная поддержка'],
    current: true,
  },
  {
    id: 'pro',
    name: 'Профи',
    price: '299',
    period: '₽/мес',
    features: ['Все фильтры', 'Безлимит загрузок', 'Приоритетная поддержка', 'Кодекс x1.5'],
    current: false,
    popular: true,
  },
  {
    id: 'creator',
    name: 'Креатор',
    price: '599',
    period: '₽/мес',
    features: ['Всё из Профи', 'Студия аналитики', 'Монетизация', 'Кодекс x2', 'Ранний доступ'],
    current: false,
  },
];

export function WalletScreen() {
  const { walletOpen, setWalletOpen, setShopOpen } = useAppStore();
  const [activeTab, setActiveTab] = useState<'main' | 'plans' | 'cards'>('main');

  const handleAction = (label: string) => {
    if (label === 'Магазин') {
      setWalletOpen(false);
      setShopOpen(true);
    } else {
      toast.info(`${label} — скоро доступно!`);
    }
  };

  return (
    <AnimatePresence>
      {walletOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Кошелёк</h1>
              </div>
              <button
                onClick={() => setWalletOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sub-tabs */}
            <div className="flex px-4 gap-1 pb-2">
              {[
                { key: 'main' as const, label: 'Баланс' },
                { key: 'plans' as const, label: 'Подписки' },
                { key: 'cards' as const, label: 'Карты' },
              ].map((tab) => (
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
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-120px)] pb-8">
            {activeTab === 'main' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 pt-4 space-y-5"
              >
                {/* Balance Card */}
                <div className="relative overflow-hidden rounded-2xl p-6 text-white" style={{
                  background: 'linear-gradient(135deg, #6C5CE7 0%, #a29bfe 50%, #fd79a8 100%)',
                }}>
                  <div className="relative z-10">
                    <p className="text-white/70 text-sm font-medium">Ваш баланс</p>
                    <p className="text-4xl font-black mt-2">2,450</p>
                    <p className="text-white/80 text-lg font-semibold">Очков</p>
                    <p className="text-white/60 text-sm mt-1">≈ 245 ₽</p>
                  </div>
                  {/* Decorative circles */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/5" />
                  <div className="absolute top-4 right-4">
                    <Sparkles className="w-5 h-5 text-white/40" />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 h-11 bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white font-semibold"
                    onClick={() => toast.info('Пополнение — скоро доступно!')}
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    Пополнить
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-11 font-semibold"
                    onClick={() => toast.info('Вывод — скоро доступно!')}
                  >
                    <ArrowDownToLine className="w-4 h-4 mr-1.5" />
                    Вывести
                  </Button>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-4 gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <motion.button
                      key={`wallet-action-${action.label}`}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAction(action.label)}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${action.color}15`, color: action.color }}
                      >
                        <action.icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {action.label}
                      </span>
                    </motion.button>
                  ))}
                </div>

                {/* Recent Transactions */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold">Последние операции</h3>
                    <button className="text-xs text-[#6C5CE7] font-medium">Все</button>
                  </div>
                  <div className="space-y-1">
                    {TRANSACTIONS.map((tx, idx) => (
                      <motion.div
                        key={tx.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                      >
                        <span className="text-xl w-8 text-center">{tx.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{tx.title}</p>
                          <p className="text-xs text-muted-foreground">{tx.time}</p>
                        </div>
                        <span
                          className={cn(
                            'text-sm font-bold',
                            tx.amountType === 'positive' ? 'text-green-500' : 'text-red-400'
                          )}
                        >
                          {tx.amount}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'plans' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 pt-4 space-y-4"
              >
                {SUBSCRIPTION_PLANS.map((plan, idx) => (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={cn(
                      'relative rounded-2xl p-5 border transition-all',
                      plan.current
                        ? 'border-[#6C5CE7]/30 bg-[#6C5CE7]/5'
                        : 'border-border bg-card'
                    )}
                  >
                    {plan.popular && (
                      <Badge className="absolute -top-2.5 left-4 bg-[#6C5CE7] text-white text-[10px]">
                        Популярный
                      </Badge>
                    )}
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-base font-bold">{plan.name}</h3>
                        <div className="flex items-baseline gap-0.5 mt-0.5">
                          <span className="text-2xl font-black">{plan.price}</span>
                          {plan.period && (
                            <span className="text-sm text-muted-foreground">{plan.period}</span>
                          )}
                        </div>
                      </div>
                      {plan.current ? (
                        <div className="w-8 h-8 rounded-full bg-[#6C5CE7] flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          className="bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white text-xs"
                          onClick={() => toast.info(`Подписка ${plan.name} — скоро доступна!`)}
                        >
                          Выбрать
                        </Button>
                      )}
                    </div>
                    <div className="space-y-2">
                      {plan.features.map((feature) => (
                        <div key={`plan-${plan.id}-feat-${feature}`} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="w-3.5 h-3.5 text-[#6C5CE7] shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Feature comparison hint */}
                <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/50 text-xs text-muted-foreground">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Отмена подписки в любой момент. Первый месяц — бесплатно.</span>
                </div>
              </motion.div>
            )}

            {activeTab === 'cards' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 pt-4 space-y-4"
              >
                {/* Existing card */}
                <div className="rounded-2xl p-5 border border-border bg-card">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 rounded-md bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                      <span className="text-white text-[9px] font-bold">VISA</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Visa •••• 4242</p>
                      <p className="text-xs text-muted-foreground">Истекает 12/26</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">Основная</Badge>
                  </div>
                </div>

                {/* Add card button */}
                <Button
                  variant="outline"
                  className="w-full h-12 border-dashed"
                  onClick={() => toast.info('Добавление карты — скоро доступно!')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить карту
                </Button>

                {/* Payment info */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-bold">О платежах</h3>
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                    <Shield className="w-5 h-5 text-[#6C5CE7] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Безопасная оплата</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Все платежи защищены шифрованием SSL. Мы не храним данные карт.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                    <Zap className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Мгновенные платежи</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Оплаты и переводы зачисляются моментально.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
