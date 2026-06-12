'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  Search,
  Plus,
  Hash,
  Volume2,
  Mic,
  MicOff,
  Headphones,
  PhoneOff,
  Users,
  Send,
  Smile,
  Paperclip,
  Circle,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, formatRelativeTime } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Mock Data
// ============================================

interface ServerUser {
  id: string
  name: string
  avatar: string
  isSpeaking?: boolean
  isMuted?: boolean
}

interface TextChannel {
  id: string
  name: string
  unreadCount: number
}

interface VoiceChannel {
  id: string
  name: string
  users: ServerUser[]
}

interface Server {
  id: string
  name: string
  icon: string
  color: string
  unread: number
  hasVoice: boolean
  textChannels: TextChannel[]
  voiceChannels: VoiceChannel[]
}

interface ChatMessage {
  id: string
  userId: string
  userName: string
  userAvatar: string
  text: string
  timestamp: string
  replyTo?: string
}

const servers: Server[] = [
  {
    id: 'srv-1',
    name: 'Креативная команда',
    icon: '🎨',
    color: '#6C5CE7',
    unread: 5,
    hasVoice: true,
    textChannels: [
      { id: 'ch-1', name: 'общий', unreadCount: 3 },
      { id: 'ch-2', name: 'фото', unreadCount: 0 },
      { id: 'ch-3', name: 'идеи', unreadCount: 2 },
      { id: 'ch-4', name: 'обсуждение', unreadCount: 0 },
    ],
    voiceChannels: [
      {
        id: 'vc-1',
        name: 'Голосовая',
        users: [
          { id: 'u-1', name: 'Алексей П.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей', isSpeaking: true },
          { id: 'u-2', name: 'Мария И.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', isMuted: true },
        ],
      },
      {
        id: 'vc-2',
        name: 'Эфир',
        users: [],
      },
      {
        id: 'vc-3',
        name: 'Музыка',
        users: [
          { id: 'u-3', name: 'Ольга П.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга' },
        ],
      },
    ],
  },
  {
    id: 'srv-2',
    name: 'Киберспорт Казань',
    icon: '🎮',
    color: '#E74C3C',
    unread: 12,
    hasVoice: true,
    textChannels: [
      { id: 'ch-5', name: 'общий', unreadCount: 8 },
      { id: 'ch-6', name: 'поиск-команды', unreadCount: 4 },
      { id: 'ch-7', name: 'турниры', unreadCount: 0 },
    ],
    voiceChannels: [
      {
        id: 'vc-4',
        name: 'Голосовая',
        users: [
          { id: 'u-4', name: 'Руслан Г.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан', isSpeaking: true },
          { id: 'u-5', name: 'Кирилл С.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл' },
        ],
      },
      {
        id: 'vc-5',
        name: 'Эфир',
        users: [
          { id: 'u-6', name: 'Дмитрий К.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий' },
        ],
      },
    ],
  },
  {
    id: 'srv-3',
    name: 'Фотографы Москвы',
    icon: '📸',
    color: '#2ECC71',
    unread: 3,
    hasVoice: false,
    textChannels: [
      { id: 'ch-8', name: 'общий', unreadCount: 1 },
      { id: 'ch-9', name: 'критика', unreadCount: 2 },
      { id: 'ch-10', name: 'оборудование', unreadCount: 0 },
    ],
    voiceChannels: [
      { id: 'vc-6', name: 'Голосовая', users: [] },
    ],
  },
  {
    id: 'srv-4',
    name: 'Точка Официальный',
    icon: '📍',
    color: '#F39C12',
    unread: 0,
    hasVoice: false,
    textChannels: [
      { id: 'ch-11', name: 'общий', unreadCount: 0 },
      { id: 'ch-12', name: 'обновления', unreadCount: 0 },
      { id: 'ch-13', name: 'предложения', unreadCount: 0 },
    ],
    voiceChannels: [
      { id: 'vc-7', name: 'Голосовая', users: [] },
    ],
  },
]

const mockMessages: Record<string, ChatMessage[]> = {
  'ch-1': [
    { id: 'msg-1', userId: 'u-2', userName: 'Мария Иванова', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', text: 'Привет, команда! Кто завтра на съёмку?', timestamp: '2025-03-04T10:30:00Z' },
    { id: 'msg-2', userId: 'u-1', userName: 'Алексей Петров', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей', text: 'Я буду! Во сколько?', timestamp: '2025-03-04T10:32:00Z' },
    { id: 'msg-3', userId: 'u-5', userName: 'Артём Волков', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём', text: 'Ребят, посмотрите мои новые кадры с Арбата 📸', timestamp: '2025-03-04T10:35:00Z' },
    { id: 'msg-4', userId: 'u-2', userName: 'Мария Иванова', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария', text: '@Алексей в 15:00, встречаемся у метро', timestamp: '2025-03-04T10:36:00Z' },
    { id: 'msg-5', userId: 'u-14', userName: 'Дарья Тарасова', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья', text: 'Артём, огонь! 🔥 Особенно второй кадр', timestamp: '2025-03-04T10:40:00Z', replyTo: 'msg-3' },
    { id: 'msg-6', userId: 'u-1', userName: 'Алексей Петров', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей', text: 'Отлично, до завтра! 👍', timestamp: '2025-03-04T10:42:00Z' },
  ],
  'ch-5': [
    { id: 'msg-7', userId: 'u-4', userName: 'Руслан Гилязов', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан', text: 'Сегодня турнир в 20:00! Кто в команде?', timestamp: '2025-03-04T09:00:00Z' },
    { id: 'msg-8', userId: 'u-11', userName: 'Кирилл Соколов', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл', text: 'Я в деле! 🎮', timestamp: '2025-03-04T09:05:00Z' },
    { id: 'msg-9', userId: 'u-3', userName: 'Дмитрий Козлов', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий', text: 'Нужен ещё один игрок, срочно!', timestamp: '2025-03-04T09:15:00Z' },
  ],
}

// Default empty messages for channels without specific data
const getDefaultMessages = (channelName: string): ChatMessage[] => [
  { id: 'dm-1', userId: 'sys', userName: 'Система', userAvatar: '', text: `Добро пожаловать в канал #${channelName}!`, timestamp: '2025-03-01T00:00:00Z' },
]

// ============================================
// Voice Channel View
// ============================================

function VoiceChannelView({
  channel,
  onJoin,
  onLeave,
  isInVoice,
}: {
  channel: VoiceChannel
  onJoin: () => void
  onLeave: () => void
  isInVoice: boolean
}) {
  const [isMuted, setIsMuted] = useState(false)
  const [isDeafened, setIsDeafened] = useState(false)

  return (
    <div className="flex flex-col h-full">
      {/* Connected Users */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Volume2 className="size-4 text-primary" />
            <span className="font-semibold text-sm">{channel.name}</span>
          </div>
          <Badge variant="secondary" className="text-[10px]">
            {channel.users.length} онлайн
          </Badge>
        </div>

        <div className="space-y-2">
          {channel.users.map((user) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 p-2 rounded-lg bg-accent/50"
            >
              <div className="relative">
                <Avatar className="size-10">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                {user.isSpeaking && (
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute -inset-1 rounded-full border-2 border-green-400"
                  />
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-background" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <div className="flex items-center gap-1">
                  {user.isSpeaking && (
                    <span className="text-[10px] text-green-500 font-medium">Говорит...</span>
                  )}
                  {user.isMuted && <MicOff className="size-3 text-red-400" />}
                </div>
              </div>
            </motion.div>
          ))}

          {channel.users.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              Никого нет в этом канале
            </div>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="border-t border-border bg-card p-3">
        {isInVoice ? (
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
                isMuted ? 'bg-red-500 text-white' : 'bg-accent text-foreground hover:bg-accent/80'
              )}
            >
              {isMuted ? <MicOff className="size-5" /> : <Mic className="size-5" />}
            </button>
            <button
              onClick={() => setIsDeafened(!isDeafened)}
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
                isDeafened ? 'bg-red-500 text-white' : 'bg-accent text-foreground hover:bg-accent/80'
              )}
            >
              {isDeafened ? <Volume2 className="size-5" /> : <Headphones className="size-5" />}
            </button>
            <button
              onClick={onLeave}
              className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <PhoneOff className="size-5" />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button onClick={onJoin} className="flex-1 bg-green-500 hover:bg-green-600 text-white">
              <Volume2 className="size-4 mr-2" /> Присоединиться
            </Button>
            <Button variant="outline" className="flex-1">
              <Plus className="size-4 mr-2" /> Создать комнату
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================
// Text Channel View
// ============================================

function TextChannelView({
  channel,
  serverId,
}: {
  channel: TextChannel
  serverId: string
}) {
  const [message, setMessage] = useState('')
  const messages = mockMessages[channel.id] || getDefaultMessages(channel.name)

  const handleSend = () => {
    if (!message.trim()) return
    toast.success('Сообщение отправлено')
    setMessage('')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="flex gap-3"
          >
            <Avatar className="size-8 shrink-0">
              <AvatarImage src={msg.userAvatar} alt={msg.userName} />
              <AvatarFallback>{msg.userName.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{msg.userName}</span>
                <span className="text-[10px] text-muted-foreground">{formatRelativeTime(msg.timestamp)}</span>
              </div>
              {msg.replyTo && (
                <div className="text-[11px] text-primary/70 border-l-2 border-primary/30 pl-2 mb-1">
                  Ответ на сообщение...
                </div>
              )}
              <p className="text-sm text-foreground/90 leading-relaxed">{msg.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card p-3">
        <div className="flex items-center gap-2 bg-accent rounded-lg px-3 py-2">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Smile className="size-5" />
          </button>
          <input
            type="text"
            placeholder={`Написать в #${channel.name}...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          />
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Paperclip className="size-5" />
          </button>
          <button
            onClick={handleSend}
            className={cn(
              'transition-colors',
              message.trim() ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <Send className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

// ============================================
// Main Rooms Screen
// ============================================

export function RoomsScreen() {
  const { roomsOpen, setRoomsOpen, currentUser } = useAppStore()
  const [selectedServer, setSelectedServer] = useState<Server | null>(null)
  const [selectedChannel, setSelectedChannel] = useState<TextChannel | null>(null)
  const [selectedVoiceChannel, setSelectedVoiceChannel] = useState<VoiceChannel | null>(null)
  const [isInVoice, setIsInVoice] = useState(false)

  const handleJoinVoice = () => {
    setIsInVoice(true)
    toast.success('Вы подключились к голосовому каналу')
  }

  const handleLeaveVoice = () => {
    setIsInVoice(false)
    setSelectedVoiceChannel(null)
    toast('Вы покинули голосовой канал')
  }

  return (
    <AnimatePresence>
      {roomsOpen && (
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
                onClick={() => {
                  if (selectedChannel || selectedVoiceChannel) {
                    setSelectedChannel(null)
                    setSelectedVoiceChannel(null)
                  } else if (selectedServer) {
                    setSelectedServer(null)
                  } else {
                    setRoomsOpen(false)
                  }
                }}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex items-center gap-2">
                {selectedServer ? (
                  <>
                    <span className="text-lg">{selectedServer.icon}</span>
                    <h1 className="font-bold text-lg">{selectedServer.name}</h1>
                  </>
                ) : (
                  <h1 className="font-bold text-lg">Комнаты</h1>
                )}
              </div>
              <Button size="sm" className="text-xs h-8" variant="outline">
                <Plus className="size-3.5 mr-1" />
                <span className="hidden sm:inline">Сервер</span>
                <Badge className="ml-1 text-[9px] px-1.5 py-0 bg-primary text-white">500+</Badge>
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="h-[calc(100vh-56px)] flex">
            {/* Server List (left sidebar) */}
            {!selectedServer && (
              <div className="flex w-full">
                {/* Icon sidebar */}
                <div className="w-[72px] bg-card border-r border-border py-3 flex flex-col items-center gap-2 overflow-y-auto shrink-0">
                  {servers.map((server) => (
                    <motion.button
                      key={server.id}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedServer(server)}
                      className="relative group"
                    >
                      <div
                        className={cn(
                          'w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all hover:rounded-xl',
                          'bg-accent hover:bg-primary/20'
                        )}
                        style={{ borderLeft: `3px solid ${server.color}` }}
                      >
                        {server.icon}
                      </div>
                      {/* Unread badge */}
                      {server.unread > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                          {server.unread > 9 ? '9+' : server.unread}
                        </div>
                      )}
                      {/* Active voice indicator */}
                      {server.hasVoice && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-card" />
                      )}
                      {/* Tooltip */}
                      <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-foreground text-background text-xs px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-lg">
                        {server.name}
                      </div>
                    </motion.button>
                  ))}

                  {/* Add server */}
                  <button className="w-12 h-12 rounded-2xl bg-accent hover:bg-primary/20 flex items-center justify-center transition-all hover:rounded-xl">
                    <Plus className="size-5 text-primary" />
                  </button>
                </div>

                {/* Server list detail */}
                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  <div className="relative mb-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Поиск серверов..."
                      className="w-full h-9 pl-9 pr-4 rounded-lg bg-accent text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>

                  {servers.map((server, idx) => (
                    <motion.button
                      key={server.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedServer(server)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all text-left"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0"
                        style={{ backgroundColor: `${server.color}20`, color: server.color }}
                      >
                        {server.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-sm truncate">{server.name}</h3>
                          {server.unread > 0 && (
                            <Badge className="text-[9px] px-1.5 bg-red-500 text-white">{server.unread}</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] text-muted-foreground">
                            {server.textChannels.length + server.voiceChannels.length} каналов
                          </span>
                          {server.hasVoice && (
                            <span className="text-[11px] text-green-500 flex items-center gap-0.5">
                              <Circle className="size-2 fill-green-500" /> голос
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Server Detail - Channel List */}
            {selectedServer && !selectedChannel && !selectedVoiceChannel && (
              <div className="w-full">
                {/* Channel categories */}
                <div className="p-4">
                  {/* Text Channels */}
                  <div className="mb-4">
                    <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                      Текстовые каналы
                    </h3>
                    <div className="space-y-1">
                      {selectedServer.textChannels.map((ch) => (
                        <motion.button
                          key={ch.id}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedChannel(ch)}
                          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-left group"
                        >
                          <Hash className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          <span className="text-sm flex-1">{ch.name}</span>
                          {ch.unreadCount > 0 && (
                            <Badge className="text-[9px] px-1.5 bg-primary text-white">{ch.unreadCount}</Badge>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Voice Channels */}
                  <div>
                    <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                      Голосовые каналы
                    </h3>
                    <div className="space-y-1">
                      {selectedServer.voiceChannels.map((vc) => (
                        <motion.button
                          key={vc.id}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedVoiceChannel(vc)}
                          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-left group"
                        >
                          <Volume2 className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          <span className="text-sm flex-1">{vc.name}</span>
                          {vc.users.length > 0 && (
                            <div className="flex -space-x-2">
                              {vc.users.slice(0, 3).map((u) => (
                                <Avatar key={u.id} className="size-5 border border-background">
                                  <AvatarImage src={u.avatar} alt={u.name} />
                                  <AvatarFallback className="text-[8px]">{u.name.slice(0, 1)}</AvatarFallback>
                                </Avatar>
                              ))}
                              {vc.users.length > 3 && (
                                <div className="size-5 rounded-full bg-accent border border-background flex items-center justify-center text-[8px]">
                                  +{vc.users.length - 3}
                                </div>
                              )}
                            </div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Online members preview */}
                  <div className="mt-6">
                    <h3 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                      Онлайн — 5
                    </h3>
                    <div className="space-y-1">
                      {selectedServer.voiceChannels
                        .flatMap((vc) => vc.users)
                        .slice(0, 5)
                        .map((u, uIdx) => (
                          <div key={`online-${uIdx}-${u.id}`} className="flex items-center gap-2 px-3 py-1.5">
                            <div className="relative">
                              <Avatar className="size-7">
                                <AvatarImage src={u.avatar} alt={u.name} />
                                <AvatarFallback className="text-[9px]">{u.name.slice(0, 2)}</AvatarFallback>
                              </Avatar>
                              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-background" />
                            </div>
                            <span className="text-xs text-muted-foreground">{u.name}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Text Channel View */}
            {selectedServer && selectedChannel && (
              <div className="w-full h-full">
                <TextChannelView channel={selectedChannel} serverId={selectedServer.id} />
              </div>
            )}

            {/* Voice Channel View */}
            {selectedServer && selectedVoiceChannel && (
              <div className="w-full h-full">
                <VoiceChannelView
                  channel={selectedVoiceChannel}
                  onJoin={handleJoinVoice}
                  onLeave={handleLeaveVoice}
                  isInVoice={isInVoice}
                />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
