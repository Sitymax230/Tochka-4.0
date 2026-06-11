'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Briefcase,
  Search,
  Plus,
  ChevronLeft,
  Clock,
  Heart,
  Bookmark,
  MapPin,
  Star,
  Users,
  ArrowUpRight,
  TrendingUp,
  MessageSquare,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { vacancies, users } from '@/lib/mock-data'
import { cn, formatNumber, getKodexLevelColor, getKodexLevelName } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Mock Data
// ============================================

type BusinessTab = 'feed' | 'vacancies' | 'mentorship'

interface Article {
  id: string
  authorId: string
  title: string
  preview: string
  readTime: number
  likes: number
  bookmarks: number
  timestamp: string
  tags: string[]
}

const articles: Article[] = [
  {
    id: 'art-1',
    authorId: 'user-7',
    title: 'Как запустить стартап без вложений',
    preview: 'Мой опыт создания бизнеса с нуля. 5 шагов, которые помогут вам начать своё дело даже без стартового капитала...',
    readTime: 7,
    likes: 234,
    bookmarks: 89,
    timestamp: '2025-03-04T08:00:00Z',
    tags: ['бизнес', 'стартап'],
  },
  {
    id: 'art-2',
    authorId: 'user-2',
    title: 'Тренды дизайна 2025: что нас ждёт',
    preview: 'Анализ главных дизайн-трендов года — от AI-дизайна до необрутализма. Что нужно знать каждому креатору...',
    readTime: 5,
    likes: 567,
    bookmarks: 201,
    timestamp: '2025-03-03T14:00:00Z',
    tags: ['дизайн', 'тренды'],
  },
  {
    id: 'art-3',
    authorId: 'user-3',
    title: 'React Native vs Flutter: выбираем в 2025',
    preview: 'Сравнение двух главных кроссплатформенных фреймворков. Плюсы, минусы и реальный опыт разработки...',
    readTime: 10,
    likes: 189,
    bookmarks: 145,
    timestamp: '2025-03-03T10:00:00Z',
    tags: ['разработка', 'технологии'],
  },
  {
    id: 'art-4',
    authorId: 'user-14',
    title: 'Монетизация творчества: полное руководство',
    preview: 'Как зарабатывать на том, что вы любите. От фриланса до собственного бренда — пошаговая стратегия...',
    readTime: 12,
    likes: 891,
    bookmarks: 432,
    timestamp: '2025-03-02T16:00:00Z',
    tags: ['монетизация', 'креатор'],
  },
  {
    id: 'art-5',
    authorId: 'user-4',
    title: 'Выгорание: как я научилась отдыхать',
    preview: 'Психология продуктивности — почему постоянная работа не равна результату. Личный опыт и советы...',
    readTime: 6,
    likes: 1243,
    bookmarks: 567,
    timestamp: '2025-03-02T09:00:00Z',
    tags: ['психология', 'продуктивность'],
  },
  {
    id: 'art-6',
    authorId: 'user-10',
    title: 'Удалённая работа: 10 стран для цифровых кочевников',
    preview: 'Лучшие страны для удалённой работы с хорошим интернетом, низкой стоимостью жизни и визовой поддержкой...',
    readTime: 8,
    likes: 456,
    bookmarks: 278,
    timestamp: '2025-03-01T12:00:00Z',
    tags: ['удалёнка', 'путешествия'],
  },
]

interface Mentor {
  id: string
  name: string
  avatar: string
  specialty: string
  kodexLevel: number
  rating: number
  mentees: number
  bio: string
}

const mentors: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Елена Смирнова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    specialty: 'Психология и карьера',
    kodexLevel: 5,
    rating: 4.9,
    mentees: 23,
    bio: 'Помогу найти своё призвание и построить карьеру мечты',
  },
  {
    id: 'mentor-2',
    name: 'Дарья Тарасова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья',
    specialty: 'Дизайн и арт-дирекшн',
    kodexLevel: 4,
    rating: 4.8,
    mentees: 15,
    bio: '10 лет в дизайне. От junior до арт-директора',
  },
  {
    id: 'mentor-3',
    name: 'Игорь Новиков',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    specialty: 'Предпринимательство',
    kodexLevel: 4,
    rating: 4.7,
    mentees: 31,
    bio: '3 успешных стартапа. Помогу с бизнес-моделью',
  },
  {
    id: 'mentor-4',
    name: 'Дмитрий Козлов',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    specialty: 'Разработка и IT',
    kodexLevel: 2,
    rating: 4.6,
    mentees: 8,
    bio: 'Full-stack разработчик. React, Go, PostgreSQL',
  },
  {
    id: 'mentor-5',
    name: 'Ольга Попова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
    specialty: 'Музыка и контент',
    kodexLevel: 3,
    rating: 4.8,
    mentees: 12,
    bio: 'Музыкант и продюсер. Помогу с творческим путём',
  },
  {
    id: 'mentor-6',
    name: 'Наталья Лебедева',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья',
    specialty: 'SMM и маркетинг',
    kodexLevel: 3,
    rating: 4.5,
    mentees: 18,
    bio: 'Тревел-блог с 100K+. Продвижение и контент-стратегия',
  },
]

const vacancyFilters = [
  { id: 'all', label: 'Все' },
  { id: 'it', label: 'IT' },
  { id: 'design', label: 'Дизайн' },
  { id: 'marketing', label: 'Маркетинг' },
  { id: 'finance', label: 'Финансы' },
]

// ============================================
// Article Card
// ============================================

function ArticleCard({ article }: { article: Article }) {
  const author = users.find((u) => u.id === article.authorId)
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-card rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Author */}
      <div className="flex items-center gap-3 mb-3">
        <Avatar className="size-9">
          <AvatarImage src={author?.avatar} alt={author?.name} />
          <AvatarFallback>{author?.name?.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">{author?.name}</p>
          <p className="text-xs text-muted-foreground">
            {author?.kodexLevelName} · @{author?.username}
          </p>
        </div>
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
          style={{ backgroundColor: getKodexLevelColor(author?.kodexLevel || 1) }}
        >
          {author?.kodexLevel}
        </div>
      </div>

      {/* Title & Preview */}
      <h3 className="font-bold text-base mb-1.5 leading-tight">{article.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.preview}</p>

      {/* Tags */}
      <div className="flex gap-1.5 mt-3 flex-wrap">
        {article.tags.map((tag, tagIdx) => (
          <Badge key={`article-tag-${tagIdx}-${tag}`} variant="secondary" className="text-[10px] px-2 py-0.5">
            #{tag}
          </Badge>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-red-500 transition-colors"
          >
            <Heart className={cn('size-4', liked && 'fill-red-500 text-red-500')} />
            <span>{liked ? article.likes + 1 : article.likes}</span>
          </button>
          <button
            onClick={() => setBookmarked(!bookmarked)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <Bookmark className={cn('size-4', bookmarked && 'fill-primary text-primary')} />
            <span>{bookmarked ? article.bookmarks + 1 : article.bookmarks}</span>
          </button>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" />
          <span>{article.readTime} мин</span>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Vacancy Card
// ============================================

function VacancyCard({ vacancy }: { vacancy: typeof vacancies[0] }) {
  const [applied, setApplied] = useState(false)

  const companyColors: Record<string, string> = {
    'Точка Лабс': 'from-violet-500 to-purple-600',
    'Креативное агентство «Вектор»': 'from-emerald-500 to-teal-600',
  }

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-card rounded-xl border border-border p-4 shadow-sm"
    >
      {/* Company Avatar & Info */}
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0 bg-gradient-to-br',
            companyColors[vacancy.company] || 'from-primary to-purple-600'
          )}
        >
          {vacancy.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm leading-tight">{vacancy.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{vacancy.company}</p>
        </div>
      </div>

      {/* Salary */}
      <div className="mt-3 flex items-center gap-1.5">
        <TrendingUp className="size-4 text-emerald-500" />
        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{vacancy.salary}</span>
      </div>

      {/* Location */}
      <div className="mt-1.5 flex items-center gap-1.5">
        <MapPin className="size-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">{vacancy.location}</span>
      </div>

      {/* Tags */}
      <div className="flex gap-1.5 mt-3 flex-wrap">
        {vacancy.tags.map((tag, tagIdx) => (
          <Badge key={`vacancy-tag-${tagIdx}-${tag}`} variant="outline" className="text-[10px] px-2 py-0.5">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Apply Button */}
      <Button
        onClick={() => {
          setApplied(true)
          toast.success('Отклик отправлен!', { description: vacancy.title })
        }}
        disabled={applied}
        className={cn(
          'w-full mt-3',
          applied
            ? 'bg-emerald-500 hover:bg-emerald-500 text-white'
            : 'bg-primary hover:bg-primary/90 text-white'
        )}
        size="sm"
      >
        {applied ? (
          <>
            <span className="mr-1">✓</span> Отклик отправлен
          </>
        ) : (
          <>
            <ArrowUpRight className="size-4 mr-1" /> Откликнуться
          </>
        )}
      </Button>
    </motion.div>
  )
}

// ============================================
// Mentor Card
// ============================================

function MentorCard({ mentor }: { mentor: Mentor }) {
  const [requested, setRequested] = useState(false)

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-card rounded-xl border border-border p-4 shadow-sm"
    >
      <div className="flex flex-col items-center text-center">
        {/* Avatar with level ring */}
        <div className="relative mb-2">
          <div
            className="absolute -inset-1 rounded-full animate-pulse"
            style={{
              background: `linear-gradient(135deg, ${getKodexLevelColor(mentor.kodexLevel)}, transparent)`,
              opacity: 0.3,
            }}
          />
          <Avatar className="size-16 border-2" style={{ borderColor: getKodexLevelColor(mentor.kodexLevel) }}>
            <AvatarImage src={mentor.avatar} alt={mentor.name} />
            <AvatarFallback>{mentor.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-background"
            style={{ backgroundColor: getKodexLevelColor(mentor.kodexLevel) }}
          >
            {mentor.kodexLevel}
          </div>
        </div>

        <h4 className="font-bold text-sm">{mentor.name}</h4>
        <p className="text-xs text-primary font-medium mt-0.5">{mentor.specialty}</p>
        <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{mentor.bio}</p>

        {/* Stats */}
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="size-3 text-yellow-500 fill-yellow-500" />
            <span className="font-medium text-foreground">{mentor.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="size-3" />
            <span>{mentor.mentees} подопечных</span>
          </div>
        </div>

        <Badge
          className="mt-2 text-[10px]"
          style={{ backgroundColor: getKodexLevelColor(mentor.kodexLevel), color: '#fff' }}
        >
          {getKodexLevelName(mentor.kodexLevel)}
        </Badge>

        <Button
          onClick={() => {
            setRequested(true)
            toast.success('Запрос отправлен!', { description: `${mentor.name} получит уведомление` })
          }}
          disabled={requested}
          variant={requested ? 'secondary' : 'default'}
          className="w-full mt-3"
          size="sm"
        >
          {requested ? 'Запрос отправлен ✓' : 'Запросить'}
        </Button>
      </div>
    </motion.div>
  )
}

// ============================================
// Main Business Screen
// ============================================

export function BusinessScreen() {
  const { businessOpen, setBusinessOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState<BusinessTab>('feed')
  const [searchQuery, setSearchQuery] = useState('')
  const [vacancyFilter, setVacancyFilter] = useState('all')
  const [mentorMode, setMentorMode] = useState<'seek' | 'offer'>('seek')

  const tabs: { key: BusinessTab; label: string }[] = [
    { key: 'feed', label: 'Лента' },
    { key: 'vacancies', label: 'Вакансии' },
    { key: 'mentorship', label: 'Менторство' },
  ]

  const filteredVacancies = vacancies.filter((v) => {
    if (vacancyFilter === 'all') return true
    if (vacancyFilter === 'it') return v.tags.some((t) => ['React', 'TypeScript', 'Next.js', 'Go', 'PostgreSQL', 'Микросервисы'].includes(t))
    if (vacancyFilter === 'design') return v.tags.some((t) => ['Figma', 'Дизайн-системы', 'Мобильный дизайн'].includes(t))
    if (vacancyFilter === 'marketing') return v.tags.some((t) => ['SMM', 'Контент-план', 'Аналитика'].includes(t))
    if (vacancyFilter === 'finance') return false
    return true
  })

  return (
    <AnimatePresence>
      {businessOpen && (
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
                onClick={() => setBusinessOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                <Briefcase className="size-5 text-primary" />
                <h1 className="font-bold text-lg">Дело</h1>
              </div>
              <Button size="sm" className="bg-primary text-white text-xs h-8">
                <Plus className="size-3.5 mr-1" /> Вакансию
              </Button>
            </div>

            {/* Search */}
            <div className="px-4 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Поиск статей, вакансий, менторов..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 rounded-lg bg-accent text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            {/* Segmented Control */}
            <div className="flex px-4 pb-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex-1 py-2 text-sm font-medium text-center transition-colors relative',
                    activeTab === tab.key
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <motion.div
                      layoutId="business-tab"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="h-[calc(100vh-160px)] overflow-y-auto">
            {/* Feed Tab */}
            {activeTab === 'feed' && (
              <div className="p-4 space-y-4">
                {articles.map((article, idx) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <ArticleCard article={article} />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Vacancies Tab */}
            {activeTab === 'vacancies' && (
              <div>
                {/* Filter Pills */}
                <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
                  {vacancyFilters.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setVacancyFilter(f.id)}
                      className={cn(
                        'tochka-chip shrink-0',
                        vacancyFilter === f.id && 'active'
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div className="px-4 space-y-3 pb-4">
                  {filteredVacancies.map((vacancy, idx) => (
                    <motion.div
                      key={vacancy.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <VacancyCard vacancy={vacancy} />
                    </motion.div>
                  ))}
                  {filteredVacancies.length === 0 && (
                    <div className="text-center text-muted-foreground py-12">
                      Нет вакансий в этой категории
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mentorship Tab */}
            {activeTab === 'mentorship' && (
              <div>
                {/* Toggle */}
                <div className="px-4 py-3">
                  <div className="flex bg-accent rounded-lg p-1">
                    <button
                      onClick={() => setMentorMode('seek')}
                      className={cn(
                        'flex-1 py-2 text-sm font-medium rounded-md transition-all',
                        mentorMode === 'seek'
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-muted-foreground'
                      )}
                    >
                      Я ищу ментора
                    </button>
                    <button
                      onClick={() => setMentorMode('offer')}
                      className={cn(
                        'flex-1 py-2 text-sm font-medium rounded-md transition-all',
                        mentorMode === 'offer'
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-muted-foreground'
                      )}
                    >
                      Я ментор
                    </button>
                  </div>
                </div>

                {mentorMode === 'seek' ? (
                  <div className="px-4 grid grid-cols-2 gap-3 pb-4">
                    {mentors.map((mentor, idx) => (
                      <motion.div
                        key={mentor.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <MentorCard mentor={mentor} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Users className="size-10 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Станьте ментором</h3>
                    <p className="text-sm text-muted-foreground mb-4 max-w-[260px] mx-auto">
                      Помогайте другим расти и зарабатывайте очки Кодекс за наставничество
                    </p>
                    <Button className="bg-primary text-white">
                      <MessageSquare className="size-4 mr-2" /> Подать заявку
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
