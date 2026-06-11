'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Heart,
  PawPrint,
  TreePine,
  HandHeart,
  Shirt,
  Utensils,
  Sprout,
  Check,
  Clock,
  Users,
  Trophy,
  ChevronDown,
  ChevronUp,
  Flame,
  Medal,
  Star,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { cn } from '@/lib/utils-tochka';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

// Active volunteer tasks
const ACTIVE_TASKS = [
  {
    id: 'vt1',
    icon: PawPrint,
    title: 'Помощь в приюте для животных',
    description: 'Помогите с выгулом собак и уборкой вольеров в приюте «Хвостики»',
    reward: 200,
    deadline: '2 дня',
    participants: 12,
    color: '#E74C3C',
  },
  {
    id: 'vt2',
    icon: TreePine,
    title: 'Уборка парка',
    description: 'Субботник в Парке Горького. Уборка территории и высадка цветов',
    reward: 150,
    deadline: '3 дня',
    participants: 34,
    color: '#2ECC71',
  },
  {
    id: 'vt3',
    icon: HandHeart,
    title: 'Помощь пенсионерам',
    description: 'Доставка продуктов и лекарств пожилым людям в районе Марьино',
    reward: 300,
    deadline: '1 день',
    participants: 8,
    color: '#6C5CE7',
  },
  {
    id: 'vt4',
    icon: Shirt,
    title: 'Сбор вещей',
    description: 'Организация сбора тёплой одежды для бездомных. Пункт приёма на Тверской',
    reward: 100,
    deadline: '5 дней',
    participants: 45,
    color: '#e67e22',
  },
  {
    id: 'vt5',
    icon: Utensils,
    title: 'Раздача еды',
    description: 'Волонтёрская раздача горячего питания на Павелецком вокзале',
    reward: 250,
    deadline: '2 дня',
    participants: 18,
    color: '#F1C40F',
  },
  {
    id: 'vt6',
    icon: Sprout,
    title: 'Посадка деревьев',
    description: 'Участие в акции «Зелёный город». Высадка 100 саженцев в Битцевском лесу',
    reward: 180,
    deadline: '4 дня',
    participants: 56,
    color: '#27ae60',
  },
];

// Completed tasks
const COMPLETED_TASKS = [
  { id: 'vc1', title: 'Уборка набережной', reward: 100, date: '2 дня назад' },
  { id: 'vc2', title: 'Помощь в библиотеке', reward: 80, date: '5 дней назад' },
  { id: 'vc3', title: 'Благотворительный концерт', reward: 250, date: '1 неделю назад' },
];

// Charity funds
const CHARITY_FUNDS = [
  {
    id: 'cf1',
    name: 'Фонд «Подари жизнь»',
    description: 'Помощь детям с онкологическими заболеваниями',
    color: '#E74C3C',
  },
  {
    id: 'cf2',
    name: 'WWF Россия',
    description: 'Защита дикой природы и экологические проекты',
    color: '#2ECC71',
  },
  {
    id: 'cf3',
    name: 'Фонд «Старость в радость»',
    description: 'Помощь пожилым людям в домах престарелых',
    color: '#6C5CE7',
  },
  {
    id: 'cf4',
    name: 'Фонд «Нужна помощь»',
    description: 'Краудфандинговая платформа для благотворительности',
    color: '#3498db',
  },
];

// Leaderboard
const LEADERBOARD = [
  { id: 'vl1', name: 'Ольга К.', points: 4200, avatar: '👩', rank: 1 },
  { id: 'vl2', name: 'Дмитрий С.', points: 3850, avatar: '👨', rank: 2 },
  { id: 'vl3', name: 'Анна М.', points: 3200, avatar: '👩‍🦰', rank: 3 },
  { id: 'vl4', name: 'Игорь П.', points: 2900, avatar: '🧑', rank: 4 },
  { id: 'vl5', name: 'Мария В.', points: 2650, avatar: '👩‍🦱', rank: 5 },
];

export function VolunteerScreen() {
  const { volunteerOpen, setVolunteerOpen } = useAppStore();
  const [completedOpen, setCompletedOpen] = useState(false);
  const [takenTasks, setTakenTasks] = useState<Set<string>>(new Set());

  const handleTakeTask = (taskId: string) => {
    if (takenTasks.has(taskId)) return;
    setTakenTasks(prev => new Set(prev).add(taskId));
    toast.success('Задание принято! Удачи! 🎉');
  };

  return (
    <AnimatePresence>
      {volunteerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-background overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Добрые дела</h1>
              </div>
              <button
                onClick={() => setVolunteerOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-4 pt-4 pb-8 space-y-6">
            {/* Stats Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl p-5 text-white"
              style={{
                background: 'linear-gradient(135deg, #E74C3C 0%, #6C5CE7 50%, #a29bfe 100%)',
              }}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Flame className="w-5 h-5" />
                  <span className="text-white/80 text-sm font-medium">Ваш вклад</span>
                </div>
                <p className="text-3xl font-black">1,200</p>
                <p className="text-white/80 text-sm font-medium">Очков Кодекса</p>

                <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 w-fit">
                  <Star className="w-3.5 h-3.5 text-yellow-300" />
                  <span className="text-xs font-semibold">Удвоенный Кодекс за волонтёрство!</span>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-white/70 text-xs">
                  <Users className="w-3.5 h-3.5" />
                  <span>Участников: 15,432</span>
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-white/5" />
            </motion.div>

            {/* Active Tasks */}
            <div>
              <h2 className="text-base font-bold mb-3 flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#E74C3C]" />
                Активные задания
              </h2>
              <div className="space-y-3">
                {ACTIVE_TASKS.map((task, idx) => {
                  const isTaken = takenTasks.has(task.id);
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="rounded-xl border border-border p-4 bg-card"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${task.color}15`, color: task.color }}
                        >
                          <task.icon className="w-5 h-5" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold">{task.title}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                            {task.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Trophy className="w-3 h-3 text-yellow-500" />
                              <span className="font-semibold text-yellow-500">+{task.reward}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {task.deadline}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {task.participants}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        className={cn(
                          'w-full mt-3 h-9 text-xs font-semibold',
                          isTaken
                            ? 'bg-green-500 hover:bg-green-500 text-white'
                            : 'bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white'
                        )}
                        onClick={() => handleTakeTask(task.id)}
                        disabled={isTaken}
                      >
                        {isTaken ? (
                          <>
                            <Check className="w-3.5 h-3.5 mr-1" />
                            Задание принято
                          </>
                        ) : (
                          <>
                            <ArrowRight className="w-3.5 h-3.5 mr-1" />
                            Взять задание
                          </>
                        )}
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Completed Tasks */}
            <div>
              <button
                onClick={() => setCompletedOpen(!completedOpen)}
                className="flex items-center justify-between w-full py-2"
              >
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Выполненные
                </h2>
                {completedOpen ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
              <AnimatePresence>
                {completedOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 pb-2">
                      {COMPLETED_TASKS.map((task) => (
                        <div
                          key={task.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-green-500/5 border border-green-500/10"
                        >
                          <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                            <Check className="w-4 h-4 text-green-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{task.title}</p>
                            <p className="text-xs text-muted-foreground">{task.date}</p>
                          </div>
                          <span className="text-xs font-bold text-green-500">+{task.reward}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Separator />

            {/* Charity Funds */}
            <div>
              <h2 className="text-base font-bold mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#E74C3C]" />
                Проверенные фонды
              </h2>
              <div className="space-y-2">
                {CHARITY_FUNDS.map((fund) => (
                  <div
                    key={fund.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card"
                  >
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${fund.color}15`, color: fund.color }}
                    >
                      <Heart className="w-5 h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{fund.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{fund.description}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs shrink-0"
                      onClick={() => toast.info(`Поддержка "${fund.name}" — скоро доступна!`)}
                    >
                      Поддержать
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Leaderboard */}
            <div>
              <h2 className="text-base font-bold mb-3 flex items-center gap-2">
                <Medal className="w-4 h-4 text-yellow-500" />
                Лидеры месяца
              </h2>
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                {LEADERBOARD.map((user, idx) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3',
                      idx < LEADERBOARD.length - 1 && 'border-b border-border'
                    )}
                  >
                    <span
                      className={cn(
                        'w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0',
                        user.rank === 1 && 'bg-yellow-500/15 text-yellow-600',
                        user.rank === 2 && 'bg-gray-400/15 text-gray-500',
                        user.rank === 3 && 'bg-orange-500/15 text-orange-600',
                        user.rank > 3 && 'bg-muted text-muted-foreground'
                      )}
                    >
                      {user.rank}
                    </span>
                    <span className="text-xl">{user.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{user.name}</p>
                    </div>
                    <span className="text-sm font-bold text-[#6C5CE7]">
                      {user.points.toLocaleString('ru-RU')}
                    </span>
                    <span className="text-[10px] text-muted-foreground">очков</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
