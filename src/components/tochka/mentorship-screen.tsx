'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  GraduationCap,
  Search,
  Star,
  Shield,
  Clock,
  Users,
  MessageSquare,
  CheckCircle2,
  Zap,
  BookOpen,
  Target,
  Sparkles,
  ArrowRight,
  Send,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { mentors, type Mentor } from '@/lib/mock-data'
import { cn, formatNumber, getKodexLevelColor, getKodexLevelName } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'

// ============================================
// Skills for mentee filter
// ============================================
const skillCategories = [
  'Все',
  'UX/UI дизайн',
  'Программирование',
  'Фотография',
  'Видеомонтаж',
  'SMM',
  'Подкастинг',
]

// ============================================
// Active mentorship connections (mock)
// ============================================
const activeConnections = [
  {
    id: 'conn-1',
    mentorName: 'Игорь Новиков',
    mentorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    skill: 'Rust',
    progress: 65,
    sessionsCompleted: 5,
    sessionsTotal: 8,
    nextSession: 'Завтра, 19:00',
  },
  {
    id: 'conn-2',
    mentorName: 'Виктория Федорова',
    mentorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория',
    skill: 'Figma',
    progress: 30,
    sessionsCompleted: 3,
    sessionsTotal: 10,
    nextSession: 'Суббота, 14:00',
  },
]

// ============================================
// Mentor Card
// ============================================
function MentorCard({ mentor, index }: { mentor: Mentor; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-4 hover:shadow-md transition-all"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <Avatar className="size-14 border-2" style={{ borderColor: getKodexLevelColor(mentor.kodexLevel) }}>
            <AvatarImage src={mentor.avatar} alt={mentor.name} />
            <AvatarFallback>{mentor.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          {/* Verified badge */}
          {mentor.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center border-2 border-background">
              <Shield className="size-3 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-bold text-sm truncate">{mentor.name}</h4>
            {!mentor.available && (
              <Badge variant="secondary" className="text-[9px] px-1.5 py-0 h-4">Занят</Badge>
            )}
          </div>

          <div className="flex items-center gap-2 mt-0.5">
            <Badge
              className="text-[9px] px-1.5 py-0 h-4"
              style={{ backgroundColor: getKodexLevelColor(mentor.kodexLevel), color: '#fff' }}
            >
              {getKodexLevelName(mentor.kodexLevel)}
            </Badge>
            <div className="flex items-center gap-0.5">
              <Star className="size-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-medium">{mentor.rating}</span>
              <span className="text-[10px] text-muted-foreground">({mentor.reviewCount})</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{mentor.bio}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {mentor.skills.map((skill) => (
          <span
            key={skill}
            className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="size-3" />
            <span>{mentor.menteeCount} учеников</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="size-3" />
            <span>{mentor.schedule}</span>
          </div>
        </div>

        <Button
          size="sm"
          className={cn(
            'text-xs h-8',
            mentor.available
              ? 'bg-primary hover:bg-primary/90 text-white'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          )}
          disabled={!mentor.available}
          onClick={() => toast.success('Запрос отправлен!', { description: `${mentor.name} рассмотрит вашу заявку` })}
        >
          <Send className="size-3 mr-1" />
          Запросить
        </Button>
      </div>

      {/* Kodex verification badge */}
      {mentor.isVerified && (
        <div className="flex items-center gap-1.5 mt-2 text-[10px] text-primary">
          <Shield className="size-3" />
          <span className="font-medium">Кодекс подтверждает опыт</span>
        </div>
      )}
    </motion.div>
  )
}

// ============================================
// Active Connection Card
// ============================================
function ActiveConnectionCard({ connection, index }: { connection: typeof activeConnections[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-3"
    >
      <div className="flex items-center gap-3">
        <Avatar className="size-10 border-2 border-primary/20">
          <AvatarImage src={connection.mentorAvatar} alt={connection.mentorName} />
          <AvatarFallback>{connection.mentorName.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm">{connection.mentorName}</h4>
          <div className="flex items-center gap-2 mt-0.5">
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
              {connection.skill}
            </Badge>
            <span className="text-[10px] text-muted-foreground">{connection.nextSession}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs font-bold text-primary">{connection.progress}%</p>
          <p className="text-[10px] text-muted-foreground">{connection.sessionsCompleted}/{connection.sessionsTotal}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-2">
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${connection.progress}%` }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Matching Algorithm Preview
// ============================================
function MatchingPreview() {
  const matchFactors = [
    { label: 'Навыки', value: 85, icon: Target, color: 'text-green-500' },
    { label: 'Кодекс уровень', value: 70, icon: Shield, color: 'text-primary' },
    { label: 'Расписание', value: 90, icon: Clock, color: 'text-amber-500' },
    { label: 'Опыт', value: 60, icon: BookOpen, color: 'text-sky-500' },
  ]

  const overallMatch = Math.round(matchFactors.reduce((acc, f) => acc + f.value, 0) / matchFactors.length)

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="size-4 text-primary" />
        <h4 className="font-bold text-sm">Алгоритм подбора</h4>
      </div>

      <div className="flex items-center justify-center mb-3">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-muted/30"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray={`${overallMatch}, 100`}
              className="text-primary"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-black text-primary">{overallMatch}%</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {matchFactors.map((factor) => (
          <div key={factor.label} className="flex items-center gap-2">
            <factor.icon className={cn('size-3.5', factor.color)} />
            <span className="text-xs flex-1">{factor.label}</span>
            <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/60 rounded-full"
                style={{ width: `${factor.value}%` }}
              />
            </div>
            <span className="text-[10px] font-medium w-6 text-right">{factor.value}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// ============================================
// Main Mentorship Screen
// ============================================
export function MentorshipScreen() {
  const { mentorshipOpen, setMentorshipOpen, currentUser } = useAppStore()
  const [mode, setMode] = useState<'mentor' | 'mentee'>('mentee')
  const [selectedSkill, setSelectedSkill] = useState('Все')
  const [showRequestForm, setShowRequestForm] = useState(false)

  // Filter mentors by skill
  const filteredMentors = selectedSkill === 'Все'
    ? mentors
    : mentors.filter(m => m.skills.some(s => s.toLowerCase().includes(selectedSkill.toLowerCase())))

  return (
    <AnimatePresence>
      {mentorshipOpen && (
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
                onClick={() => setMentorshipOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <GraduationCap className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Наставничество</h1>
              </div>
              <div className="w-8" />
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-56px)] overflow-y-auto">
            {/* Mode Switcher */}
            <div className="p-4 pb-2">
              <div className="bg-muted/50 rounded-xl p-1 flex">
                <button
                  onClick={() => setMode('mentee')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all',
                    mode === 'mentee'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Search className="size-4" />
                  Ищу наставника
                </button>
                <button
                  onClick={() => setMode('mentor')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all',
                    mode === 'mentor'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <GraduationCap className="size-4" />
                  Хочу наставничать
                </button>
              </div>
            </div>

            {/* Mentee Mode */}
            {mode === 'mentee' && (
              <>
                {/* Active Connections */}
                {activeConnections.length > 0 && (
                  <div className="px-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="size-4 text-primary" />
                      <h3 className="font-bold text-sm">Активные связи</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                        {activeConnections.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {activeConnections.map((conn, idx) => (
                        <ActiveConnectionCard key={conn.id} connection={conn} index={idx} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Matching Algorithm Preview */}
                <div className="px-4 mb-4">
                  <MatchingPreview />
                </div>

                {/* Skill Filter */}
                <div className="px-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Навык</span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {skillCategories.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => setSelectedSkill(skill)}
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border',
                          selectedSkill === skill
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-card border-border text-muted-foreground hover:border-primary/30'
                        )}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mentors List */}
                <div className="px-4 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="size-4 text-primary" />
                      <h3 className="font-bold text-sm">Наставники</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                        {filteredMentors.length}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredMentors.map((mentor, idx) => (
                      <MentorCard key={mentor.id} mentor={mentor} index={idx} />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Mentor Mode */}
            {mode === 'mentor' && (
              <div className="p-4">
                {/* Mentor Status Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4 mb-4"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <GraduationCap className="size-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">Стать наставником</h3>
                      <p className="text-xs text-muted-foreground">Делитесь опытом и помогайте другим</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-green-500" />
                      <span className="text-sm">Кодекс подтверждает ваш опыт</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-green-500" />
                      <span className="text-sm">Получайте +200 очков за каждого ученика</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-green-500" />
                      <span className="text-sm">Гибкое расписание</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    onClick={() => toast.success('Заявка подана!', { description: 'Мы рассмотрим вашу кандидатуру' })}
                  >
                    Подать заявку
                  </Button>
                </motion.div>

                {/* Mentee Requests */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare className="size-4 text-primary" />
                    <h3 className="font-bold text-sm">Запросы от учеников</h3>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0">3</Badge>
                  </div>

                  {[
                    { id: 'req-1', name: 'Анна К.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна', skill: 'UX/UI дизайн', schedule: 'Будни, вечер' },
                    { id: 'req-2', name: 'Павел Е.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Павел', skill: 'Фотография', schedule: 'Выходные' },
                    { id: 'req-3', name: 'Лена В.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Лена', skill: 'SMM', schedule: 'Будни, утро' },
                  ].map((req, idx) => (
                    <motion.div
                      key={req.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-card/80 backdrop-blur-sm rounded-xl border border-border p-3 mb-2"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10">
                          <AvatarImage src={req.avatar} alt={req.name} />
                          <AvatarFallback>{req.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm">{req.name}</h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
                              {req.skill}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">{req.schedule}</span>
                          </div>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-[10px] h-7 px-2"
                            onClick={() => toast.info('Запрос отклонён')}
                          >
                            ✕
                          </Button>
                          <Button
                            size="sm"
                            className="text-[10px] h-7 px-2 bg-primary hover:bg-primary/90 text-white"
                            onClick={() => toast.success('Принято!', { description: `Вы теперь наставник ${req.name}` })}
                          >
                            ✓
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tips for mentors */}
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="size-4 text-primary" />
                    <h4 className="font-bold text-sm">Советы наставникам</h4>
                  </div>
                  <div className="space-y-2">
                    {[
                      'Ставьте чёткие цели для каждого ученика',
                      'Проводите регулярные check-in сессии',
                      'Делитесь реальным опытом, а не только теорией',
                      'Кодекс автоматически подтвердит ваши навыки',
                    ].map((tip, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
