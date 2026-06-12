'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Users,
  Search,
  UserPlus,
  MessageCircle,
  MoreHorizontal,
  Circle,
  Check,
  Clock,
  Shield,
  Star,
  Zap,
  Filter,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, formatNumber, getKodexLevelColor } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

// ============================================
// Mock Friends Data
// ============================================

type OnlineStatus = 'online' | 'offline' | 'away'

interface FriendUser {
  id: string
  name: string
  username: string
  avatar: string
  status: OnlineStatus
  kodexLevel: number
  kodexLevelName: string
  lastSeen?: string
  isBeaconActive: boolean
  mutualFriends: number
}

const FRIENDS: FriendUser[] = [
  { id: 'f1', name: 'Мария Иванова', username: 'masha_iva', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', status: 'online', kodexLevel: 4, kodexLevelName: 'Эксперт', isBeaconActive: true, mutualFriends: 12 },
  { id: 'f2', name: 'Елена Смирнова', username: 'elena_smile', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена', status: 'online', kodexLevel: 5, kodexLevelName: 'Легенда', isBeaconActive: false, mutualFriends: 8 },
  { id: 'f3', name: 'Артём Волков', username: 'artem_v', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём', status: 'away', kodexLevel: 3, kodexLevelName: 'Мастер', lastSeen: '15 мин назад', isBeaconActive: false, mutualFriends: 5 },
  { id: 'f4', name: 'Ольга Попова', username: 'olga_pop', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга', status: 'offline', kodexLevel: 2, kodexLevelName: 'Активист', lastSeen: '2 часа назад', isBeaconActive: false, mutualFriends: 3 },
  { id: 'f5', name: 'Виктория Федорова', username: 'vika_fed', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория', status: 'online', kodexLevel: 3, kodexLevelName: 'Мастер', isBeaconActive: true, mutualFriends: 7 },
  { id: 'f6', name: 'Сергей Морозов', username: 'sergey_m', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Сергей', status: 'offline', kodexLevel: 2, kodexLevelName: 'Активист', lastSeen: '1 день назад', isBeaconActive: false, mutualFriends: 2 },
  { id: 'f7', name: 'Дмитрий Козлов', username: 'dima_k', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий', status: 'away', kodexLevel: 1, kodexLevelName: 'Новичок', lastSeen: '30 мин назад', isBeaconActive: false, mutualFriends: 1 },
  { id: 'f8', name: 'Дарья Тарасова', username: 'dasha_t', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья', status: 'online', kodexLevel: 3, kodexLevelName: 'Мастер', isBeaconActive: true, mutualFriends: 9 },
]

const FRIEND_SUGGESTIONS: FriendUser[] = [
  { id: 's1', name: 'Анна Кузнецова', username: 'anna_kuz', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна', status: 'offline', kodexLevel: 1, kodexLevelName: 'Новичок', lastSeen: 'Недавно', isBeaconActive: false, mutualFriends: 4 },
  { id: 's2', name: 'Игорь Новиков', username: 'igor_n', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь', status: 'offline', kodexLevel: 2, kodexLevelName: 'Активист', lastSeen: '3 часа назад', isBeaconActive: false, mutualFriends: 6 },
  { id: 's3', name: 'Руслан Гилязов', username: 'rus_gil', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан', status: 'online', kodexLevel: 3, kodexLevelName: 'Мастер', isBeaconActive: false, mutualFriends: 3 },
]

// ============================================
// Friends Screen Component
// ============================================

export function FriendsScreen() {
  const { friendsOpen, setFriendsOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState<'friends' | 'suggestions' | 'online'>('friends')
  const [searchQuery, setSearchQuery] = useState('')
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set())

  const sendRequest = (id: string) => {
    setSentRequests(prev => new Set(prev).add(id))
    toast.success('Запрос отправлен!')
  }

  const filteredFriends = FRIENDS.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.username.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const onlineFriends = FRIENDS.filter(f => f.status === 'online')

  return (
    <AnimatePresence>
      {friendsOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-background"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between px-4 h-14">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Друзья</h1>
                <Badge variant="secondary" className="text-[10px]">
                  {FRIENDS.length}
                </Badge>
              </div>
              <button
                onClick={() => setFriendsOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search */}
            <div className="px-4 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск друзей..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 bg-muted/30 border-0 text-sm"
                />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex px-4 gap-1 pb-2">
              {[
                { key: 'friends' as const, label: 'Все', count: FRIENDS.length },
                { key: 'online' as const, label: 'Онлайн', count: onlineFriends.length },
                { key: 'suggestions' as const, label: 'Рекомендации', count: FRIEND_SUGGESTIONS.length },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                    activeTab === tab.key
                      ? 'bg-[#6C5CE7] text-white'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab.label}
                  <span className={cn(
                    'text-[10px]',
                    activeTab === tab.key ? 'text-white/70' : 'text-muted-foreground/50'
                  )}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-180px)] pb-8">
            {activeTab === 'friends' && (
              <FriendsList friends={filteredFriends} />
            )}
            {activeTab === 'online' && (
              <FriendsList friends={onlineFriends} showStatus />
            )}
            {activeTab === 'suggestions' && (
              <SuggestionsList
                suggestions={FRIEND_SUGGESTIONS}
                sentRequests={sentRequests}
                onSendRequest={sendRequest}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Friends List
// ============================================

function FriendsList({ friends, showStatus = false }: { friends: FriendUser[]; showStatus?: boolean }) {
  return (
    <div className="px-4 pt-4 space-y-1">
      {/* Online indicator bar */}
      {showStatus && (
        <div className="flex items-center gap-2 mb-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
          <Circle className="w-3 h-3 fill-emerald-500 text-emerald-500" />
          <span className="text-sm font-medium text-emerald-700">{friends.length} друзей онлайн</span>
        </div>
      )}

      {friends.map((friend, idx) => (
        <motion.div
          key={friend.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.03 }}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30 transition-colors"
        >
          {/* Avatar with status */}
          <div className="relative shrink-0">
            <Avatar className="size-11">
              <AvatarImage src={friend.avatar} alt={friend.name} />
              <AvatarFallback>{friend.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            {/* Online indicator */}
            <div className={cn(
              'absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background',
              friend.status === 'online' ? 'bg-emerald-500' :
              friend.status === 'away' ? 'bg-amber-500' :
              'bg-gray-300'
            )} />
            {/* Beacon indicator */}
            {friend.isBeaconActive && (
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#6C5CE7] border-2 border-background beacon-dot" />
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm truncate">{friend.name}</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className={cn(
                'text-[9px] px-1.5 py-0',
              )} style={{
                backgroundColor: `${getKodexLevelColor(friend.kodexLevel)}15`,
                color: getKodexLevelColor(friend.kodexLevel),
              }}>
                {friend.kodexLevelName}
              </Badge>
              {friend.status === 'offline' && friend.lastSeen && (
                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" />
                  {friend.lastSeen}
                </span>
              )}
              {friend.status === 'away' && (
                <span className="text-[10px] text-amber-500">Ожидает</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              size="sm"
              variant="ghost"
              className="w-9 h-9 p-0 text-muted-foreground hover:text-[#6C5CE7]"
              onClick={() => toast.info('Чат скоро!')}
            >
              <MessageCircle className="w-4.5 h-4.5" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="w-9 h-9 p-0 text-muted-foreground"
              onClick={() => toast.info('Ещё')}
            >
              <MoreHorizontal className="w-4.5 h-4.5" />
            </Button>
          </div>
        </motion.div>
      ))}

      {friends.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
          <p className="text-muted-foreground font-medium">Нет друзей</p>
          <p className="text-xs text-muted-foreground mt-1">Найдите друзей через рекомендации</p>
        </div>
      )}
    </div>
  )
}

// ============================================
// Suggestions List
// ============================================

function SuggestionsList({
  suggestions,
  sentRequests,
  onSendRequest,
}: {
  suggestions: FriendUser[]
  sentRequests: Set<string>
  onSendRequest: (id: string) => void
}) {
  return (
    <div className="px-4 pt-4 space-y-1">
      <div className="flex items-center gap-2 mb-3">
        <UserPlus className="w-5 h-5 text-[#6C5CE7]" />
        <h2 className="text-sm font-bold">Возможные друзья</h2>
      </div>

      {suggestions.map((suggestion, idx) => (
        <motion.div
          key={suggestion.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.08 }}
          className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card"
        >
          <Avatar className="size-11 shrink-0">
            <AvatarImage src={suggestion.avatar} alt={suggestion.name} />
            <AvatarFallback>{suggestion.name.slice(0, 2)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <span className="font-semibold text-sm truncate">{suggestion.name}</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-muted-foreground">@{suggestion.username}</span>
              <span className="text-[10px] text-muted-foreground/50">·</span>
              <span className="text-[10px] text-muted-foreground">{suggestion.mutualFriends} общих</span>
            </div>
          </div>

          <Button
            size="sm"
            variant={sentRequests.has(suggestion.id) ? 'secondary' : 'default'}
            className={cn(
              'text-xs shrink-0',
              sentRequests.has(suggestion.id) ? '' : 'bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white'
            )}
            onClick={() => onSendRequest(suggestion.id)}
          >
            {sentRequests.has(suggestion.id) ? (
              <><Check className="w-3.5 h-3.5 mr-1" />Отправлено</>
            ) : (
              <><UserPlus className="w-3.5 h-3.5 mr-1" />Добавить</>
            )}
          </Button>
        </motion.div>
      ))}
    </div>
  )
}
