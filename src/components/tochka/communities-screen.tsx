'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  Users,
  Plus,
  Lock,
  Globe,
  Shield,
  Calendar,
  FileText,
  Star,
  Search,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { communities, type Community } from '@/lib/mock-data'
import { cn, formatNumber, getKodexLevelColor } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Category Filters
// ============================================
const categories = [
  { id: 'Все', label: 'Все', icon: '✨' },
  { id: 'Технологии', label: 'Технологии', icon: '💻' },
  { id: 'Искусство', label: 'Искусство', icon: '🎨' },
  { id: 'Спорт', label: 'Спорт', icon: '🏃' },
  { id: 'Образование', label: 'Образование', icon: '📚' },
  { id: 'Музыка', label: 'Музыка', icon: '🎵' },
  { id: 'Еда', label: 'Еда', icon: '🍕' },
  { id: 'Путешествия', label: 'Путешествия', icon: '✈️' },
]

// ============================================
// Featured Community Card (large)
// ============================================
function FeaturedCommunityCard({ community, index }: { community: Community; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08 }}
      className="relative rounded-2xl overflow-hidden border border-border"
    >
      {/* Gradient Cover */}
      <div className={cn('bg-gradient-to-br p-4 pb-3', community.coverGradient)}>
        <div className="absolute top-3 right-3">
          {community.isOpen ? (
            <Badge className="bg-white/20 text-white text-[10px] backdrop-blur-sm border-0">
              <Globe className="size-3 mr-1" />
              Открытое
            </Badge>
          ) : (
            <Badge className="bg-white/20 text-white text-[10px] backdrop-blur-sm border-0">
              <Lock className="size-3 mr-1" />
              Закрытое
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl">
            {community.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-base truncate">{community.name}</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Users className="size-3 text-white/70" />
              <span className="text-xs text-white/70">{formatNumber(community.membersCount)} участников</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-card/80 backdrop-blur-sm p-3">
        <p className="text-xs text-muted-foreground line-clamp-2">{community.description}</p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <FileText className="size-3" />
              {community.rulesCount} правил
            </div>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4">
              {community.category}
            </Badge>
          </div>

          {community.isJoined ? (
            <Badge className="bg-primary/10 text-primary text-[10px] border-primary/20">
              ✓ Участник
            </Badge>
          ) : (
            <Button
              size="sm"
              className="text-[11px] h-7 bg-primary hover:bg-primary/90 text-white"
              onClick={(e) => {
                e.stopPropagation()
                toast.success('Заявка отправлена!', { description: `Вы подали заявку в ${community.name}` })
              }}
            >
              Вступить
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Community List Card (compact)
// ============================================
function CommunityListCard({ community, index }: { community: Community; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-card/80 backdrop-blur-sm border border-border hover:shadow-sm transition-all"
    >
      {/* Icon */}
      <div className={cn(
        'w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-xl shrink-0',
        community.coverGradient
      )}>
        {community.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <h4 className="font-semibold text-sm truncate">{community.name}</h4>
          {!community.isOpen && <Lock className="size-3 text-muted-foreground" />}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground">{formatNumber(community.membersCount)} уч.</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground">{community.rulesCount} правил</span>
        </div>
      </div>

      {/* Join/Joined badge */}
      {community.isJoined ? (
        <Badge variant="secondary" className="text-[10px] px-2 py-0.5 shrink-0">
          ✓
        </Badge>
      ) : (
        <Button
          size="sm"
          variant="outline"
          className="text-[11px] h-7 shrink-0"
          onClick={() => toast.success('Заявка отправлена!', { description: `Вы подали заявку в ${community.name}` })}
        >
          Вступить
        </Button>
      )}
    </motion.div>
  )
}

// ============================================
// Community Detail View
// ============================================
function CommunityDetail({ community, onBack }: { community: Community; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'about' | 'members' | 'events' | 'posts'>('about')

  const mockEvents = [
    { id: 'ev-1', title: 'Фотопрогулка по ВДНХ', date: '8 марта, 12:00', people: 14 },
    { id: 'ev-2', title: 'Мастер-класс по съёмке', date: '10 марта, 16:00', people: 8 },
  ]

  const mockPosts = [
    { id: 'p-1', author: 'Виктория Ф.', text: 'Потрясающий закат сегодня! Делимся кадрами 🌅', likes: 42 },
    { id: 'p-2', author: 'Артём В.', text: 'Кто идёт на фотопрогулку в выходные?', likes: 18 },
  ]

  const tabs = [
    { key: 'about' as const, label: 'О группе', icon: FileText },
    { key: 'members' as const, label: 'Участники', icon: Users },
    { key: 'events' as const, label: 'События', icon: Calendar },
    { key: 'posts' as const, label: 'Посты', icon: Star },
  ]

  return (
    <div className="h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">{community.icon}</span>
            <h1 className="font-bold text-sm truncate max-w-[200px]">{community.name}</h1>
          </div>
          <div className="w-8" />
        </div>
      </div>

      {/* Cover */}
      <div className={cn('bg-gradient-to-br p-5', community.coverGradient)}>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
            {community.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-white text-lg">{community.name}</h2>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1 text-sm text-white/80">
                <Users className="size-3.5" />
                {formatNumber(community.membersCount)}
              </div>
              <div className="flex items-center gap-1 text-sm text-white/80">
                <FileText className="size-3.5" />
                {community.rulesCount} правил
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          {community.isJoined ? (
            <Badge className="bg-white/20 text-white text-xs backdrop-blur-sm border-0">
              ✓ Вы участник
            </Badge>
          ) : (
            <Button
              size="sm"
              className="bg-white text-black hover:bg-white/90 text-xs"
              onClick={() => toast.success('Заявка отправлена!')}
            >
              Вступить
            </Button>
          )}
          <Badge className="bg-white/20 text-white text-xs backdrop-blur-sm border-0">
            {community.isOpen ? (
              <><Globe className="size-3 mr-1" /> Открытое</>
            ) : (
              <><Lock className="size-3 mr-1" /> Закрытое</>
            )}
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors relative',
              activeTab === tab.key ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <tab.icon className="size-3.5" />
            {tab.label}
            {activeTab === tab.key && (
              <motion.div
                layoutId="comm-tab"
                className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === 'about' && (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm mb-1">Описание</h4>
              <p className="text-sm text-muted-foreground">{community.description}</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-2">Правила</h4>
              <div className="space-y-1.5">
                {['Уважайте друг друга', 'Без спама и рекламы', 'Публикуйте по теме', 'Кодекс — закон'].map((rule, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                      {i + 1}
                    </div>
                    {rule}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-2">Модераторы</h4>
              <div className="flex -space-x-2">
                {['Мария', 'Игорь', 'Елена'].map((name) => (
                  <Avatar key={name} className="size-8 border-2 border-background">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} />
                    <AvatarFallback>{name[0]}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium border-2 border-background">
                  +5
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                <Shield className="size-3" />
                Модераторы избираются по Кодексу
              </p>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="text-center py-8 text-sm text-muted-foreground">
            <Users className="size-8 mx-auto mb-2 text-primary/30" />
            <p>{formatNumber(community.membersCount)} участников</p>
            <p className="text-xs mt-1">Список участников сообщества</p>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="space-y-3">
            {mockEvents.map((ev) => (
              <div key={ev.id} className="bg-card rounded-xl border border-border p-3">
                <h4 className="font-semibold text-sm">{ev.title}</h4>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="size-3" />{ev.date}</span>
                  <span className="flex items-center gap-1"><Users className="size-3" />{ev.people} чел.</span>
                </div>
                <Button size="sm" variant="outline" className="w-full mt-2 text-xs h-7">
                  Участвовать
                </Button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-3">
            {mockPosts.map((post) => (
              <div key={post.id} className="bg-card rounded-xl border border-border p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <Avatar className="size-6">
                    <AvatarFallback>{post.author[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium">{post.author}</span>
                </div>
                <p className="text-sm">{post.text}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                  <Star className="size-3" /> {post.likes}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================
// Main Communities Screen
// ============================================
export function CommunitiesScreen() {
  const { communitiesOpen, setCommunitiesOpen, currentUser } = useAppStore()
  const [activeCategory, setActiveCategory] = useState('Все')
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null)

  const filteredCommunities = activeCategory === 'Все'
    ? communities
    : communities.filter(c => c.category === activeCategory)

  const featuredCommunities = filteredCommunities.filter(c => c.isFeatured)
  const regularCommunities = filteredCommunities.filter(c => !c.isFeatured)
  const myCommunities = communities.filter(c => c.isJoined)
  const canCreateCommunity = (currentUser?.kodexPoints ?? 0) >= 500

  return (
    <AnimatePresence>
      {communitiesOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-40 bg-background"
        >
          {selectedCommunity ? (
            <CommunityDetail
              community={selectedCommunity}
              onBack={() => setSelectedCommunity(null)}
            />
          ) : (
            <>
              {/* Header */}
              <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
                <div className="flex items-center justify-between px-4 h-14">
                  <button
                    onClick={() => setCommunitiesOpen(false)}
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <div className="flex items-center gap-2">
                    <Users className="size-5 text-primary" />
                    <h1 className="font-bold text-lg">Точки притяжения</h1>
                  </div>
                  <div className="w-8" />
                </div>
              </div>

              {/* Content */}
              <div className="h-[calc(100vh-56px)] overflow-y-auto">
                {/* My Communities */}
                <div className="p-4 pb-2">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-sm">Мои сообщества</h3>
                    <Badge variant="secondary" className="text-[10px]">{myCommunities.length}</Badge>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {myCommunities.map((comm) => (
                      <motion.button
                        key={comm.id}
                        onClick={() => setSelectedCommunity(comm)}
                        whileTap={{ scale: 0.95 }}
                        className="flex flex-col items-center gap-1.5 shrink-0"
                      >
                        <div className={cn(
                          'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl',
                          comm.coverGradient
                        )}>
                          {comm.icon}
                        </div>
                        <span className="text-[10px] font-medium max-w-[60px] truncate">{comm.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Category Filters */}
                <div className="px-4 mb-4">
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={cn(
                          'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border',
                          activeCategory === cat.id
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-card border-border text-muted-foreground hover:border-primary/30'
                        )}
                      >
                        <span>{cat.icon}</span>
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Featured Communities */}
                {featuredCommunities.length > 0 && (
                  <div className="px-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="size-4 text-primary" />
                      <h3 className="font-bold text-sm">Популярные</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {featuredCommunities.map((comm, idx) => (
                        <div
                          key={comm.id}
                          onClick={() => setSelectedCommunity(comm)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => { if (e.key === 'Enter') setSelectedCommunity(comm) }}
                          className="text-left w-full cursor-pointer"
                        >
                          <FeaturedCommunityCard community={comm} index={idx} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Communities */}
                <div className="px-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="size-4 text-primary" />
                    <h3 className="font-bold text-sm">Все сообщества</h3>
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                      {filteredCommunities.length}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {regularCommunities.map((comm, idx) => (
                      <div
                        key={comm.id}
                        onClick={() => setSelectedCommunity(comm)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter') setSelectedCommunity(comm) }}
                        className="w-full text-left cursor-pointer"
                      >
                        <CommunityListCard community={comm} index={idx} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Create Community Button */}
                <div className="px-4 mb-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Plus className="size-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm">Создать сообщество</h4>
                        <p className="text-xs text-muted-foreground">
                          {canCreateCommunity
                            ? 'Вы можете создать свою Точку притяжения'
                            : 'Требуется Кодекс 500+ очков'}
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-primary" />
                    </div>
                    {!canCreateCommunity && (
                      <div className="mt-2">
                        <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                          <span>{currentUser?.kodexPoints ?? 0}/500 очков</span>
                          <span>{Math.round(((currentUser?.kodexPoints ?? 0) / 500) * 100)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${Math.min(((currentUser?.kodexPoints ?? 0) / 500) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <Button
                      className="w-full mt-3 bg-primary hover:bg-primary/90 text-white text-sm"
                      disabled={!canCreateCommunity}
                      onClick={() => {
                        if (canCreateCommunity) {
                          toast.success('Создание сообщества', { description: 'Форма скоро будет доступна' })
                        }
                      }}
                    >
                      {canCreateCommunity ? 'Создать сообщество' : `Нужно ещё ${500 - (currentUser?.kodexPoints ?? 0)} очков`}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
