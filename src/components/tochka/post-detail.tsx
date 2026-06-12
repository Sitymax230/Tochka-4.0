'use client'

import { useState, useMemo, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  MapPin,
  MessageCircle,
  Share2,
  Coins,
  Bookmark,
  Send,
  Heart,
  CornerDownRight,
  BadgeCheck,
  Paperclip,
  Smile,
  X,
  Copy,
  ChevronDown,
  Eye,
  Image as ImageIcon,
} from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/stores/app-store'
import { getPostsWithUsers, getCommentsWithUsers, type PostWithUser, type CommentWithUser } from '@/lib/mock-data'
import { formatRelativeTime, formatNumber, cn, getKodexLevelColor } from '@/lib/utils-tochka'

// ============================================
// Constants
// ============================================
const PRIMARY_COLOR = '#6C5CE7'

const REACTION_EMOJIS = [
  { key: 'fire' as const, emoji: '🔥', activeBg: 'bg-orange-100 dark:bg-orange-500/20', activeColor: 'text-orange-600 dark:text-orange-400' },
  { key: 'laugh' as const, emoji: '😂', activeBg: 'bg-yellow-100 dark:bg-yellow-500/20', activeColor: 'text-yellow-600 dark:text-yellow-400' },
  { key: 'heart' as const, emoji: '❤️', activeBg: 'bg-red-100 dark:bg-red-500/20', activeColor: 'text-red-600 dark:text-red-400' },
  { key: 'hundred' as const, emoji: '💯', activeBg: 'bg-purple-100 dark:bg-purple-500/20', activeColor: 'text-purple-600 dark:text-purple-400' },
  { key: 'handshake' as const, emoji: '🤝', activeBg: 'bg-emerald-100 dark:bg-emerald-500/20', activeColor: 'text-emerald-600 dark:text-emerald-400' },
]

const COMMENTS_PER_PAGE = 8

type CommentSortMode = 'popular' | 'new' | 'old'

// ============================================
// Mock Extended Comments (rich local data)
// ============================================
interface LocalComment {
  id: string
  userId: string
  userName: string
  userAvatar: string
  userKodexLevel: number
  userKodexName: string
  userUsername: string
  isVerified: boolean
  text: string
  timestamp: string
  likesCount: number
  replyToId: string | null
  replyToName?: string
}

const MOCK_COMMENTS: LocalComment[] = [
  {
    id: 'mc-1',
    userId: 'user-2',
    userName: 'Мария Иванова',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    userKodexLevel: 4,
    userKodexName: 'Эксперт',
    userUsername: 'masha_iva',
    isVerified: true,
    text: 'Обалденный вид! 😍 Москва сверху — это что-то невероятное. Каждый раз удивляюсь!',
    timestamp: '2025-03-04T09:15:00Z',
    likesCount: 24,
    replyToId: null,
  },
  {
    id: 'mc-2',
    userId: 'user-3',
    userName: 'Дмитрий Кодов',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    userKodexLevel: 5,
    userKodexName: 'Легенда',
    userUsername: 'dima_code',
    isVerified: true,
    text: 'Где именно снимал? Хочу туда же! Давно ищу хорошие точки для ночной съёмки',
    timestamp: '2025-03-04T09:30:00Z',
    likesCount: 12,
    replyToId: null,
  },
  {
    id: 'mc-2-r1',
    userId: 'user-1',
    userName: 'Алексей Петров',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    userKodexLevel: 3,
    userKodexName: 'Мастер',
    userUsername: 'alexey_p',
    isVerified: false,
    text: 'С Москва-Сити, 56 этаж 🏙️ Рекомендую! Лучшее время — закат, минут за 20 до того как солнце сядет',
    timestamp: '2025-03-04T09:45:00Z',
    likesCount: 8,
    replyToId: 'mc-2',
    replyToName: 'dima_code',
  },
  {
    id: 'mc-2-r2',
    userId: 'user-3',
    userName: 'Дмитрий Кодов',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    userKodexLevel: 5,
    userKodexName: 'Легенда',
    userUsername: 'dima_code',
    isVerified: true,
    text: 'Огонь! 🔥 Обязательно заскочу на днях',
    timestamp: '2025-03-04T09:50:00Z',
    likesCount: 5,
    replyToId: 'mc-2',
    replyToName: 'alexey_p',
  },
  {
    id: 'mc-3',
    userId: 'user-5',
    userName: 'Артём Уральский',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём',
    userKodexLevel: 2,
    userKodexName: 'Активист',
    userUsername: 'art_urals',
    isVerified: false,
    text: 'Круто! Я тоже фоткаю города, но у нас в Екб попроще виды 😅 Зато уральская природа компенсирует!',
    timestamp: '2025-03-04T10:00:00Z',
    likesCount: 9,
    replyToId: null,
  },
  {
    id: 'mc-4',
    userId: 'user-4',
    userName: 'Елена Подкастова',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    userKodexLevel: 4,
    userKodexName: 'Эксперт',
    userUsername: 'elena_podcast',
    isVerified: true,
    text: 'Фотографии потрясающие! Подскажи, на что снимаешь? Хочу перейти с телефона на камеру',
    timestamp: '2025-03-04T10:20:00Z',
    likesCount: 15,
    replyToId: null,
  },
  {
    id: 'mc-4-r1',
    userId: 'user-1',
    userName: 'Алексей Петров',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    userKodexLevel: 3,
    userKodexName: 'Мастер',
    userUsername: 'alexey_p',
    isVerified: false,
    text: 'Sony A7 IV, объектив 24-70 GM 👌 Для начала — идеальная связка!',
    timestamp: '2025-03-04T10:35:00Z',
    likesCount: 11,
    replyToId: 'mc-4',
    replyToName: 'elena_podcast',
  },
  {
    id: 'mc-5',
    userId: 'user-6',
    userName: 'Ольга Музы',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
    userKodexLevel: 3,
    userKodexName: 'Мастер',
    userUsername: 'olga_muz',
    isVerified: false,
    text: 'Так красиво! Я тоже хочу в Москву 😭 Вот накоплю на Kodex-бонусы и поеду!',
    timestamp: '2025-03-04T11:00:00Z',
    likesCount: 7,
    replyToId: null,
  },
  {
    id: 'mc-6',
    userId: 'user-9',
    userName: 'Игорь Фитнес',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    userKodexLevel: 2,
    userKodexName: 'Активист',
    userUsername: 'igor_fit',
    isVerified: false,
    text: 'Утро + Москва + фото = идеально 💯 Вот это я понимаю — правильный старт дня!',
    timestamp: '2025-03-04T11:30:00Z',
    likesCount: 14,
    replyToId: null,
  },
  {
    id: 'mc-7',
    userId: 'user-11',
    userName: 'Никита Казанский',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Никита',
    userKodexLevel: 1,
    userKodexName: 'Новичок',
    userUsername: 'nika_kzn',
    isVerified: false,
    text: 'Лайк за Москва-Сити! Я тоже там был на выходных, вид с панорамы — космос 🌆',
    timestamp: '2025-03-04T14:00:00Z',
    likesCount: 3,
    replyToId: null,
  },
  {
    id: 'mc-8',
    userId: 'user-12',
    userName: 'Виктор Студент',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктор',
    userKodexLevel: 1,
    userKodexName: 'Новичок',
    userUsername: 'vik_stud',
    isVerified: false,
    text: 'Просто магия города ✨ Фотографы — настоящие художники нашего времени',
    timestamp: '2025-03-04T14:30:00Z',
    likesCount: 6,
    replyToId: null,
  },
  {
    id: 'mc-9',
    userId: 'user-13',
    userName: 'Анна Путешественница',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна',
    userKodexLevel: 3,
    userKodexName: 'Мастер',
    userUsername: 'anna_travel',
    isVerified: true,
    text: 'Каждый раз когда вижу такие фото — хочу переехать в Москву 😂 Но потом вспоминаю про пробки...',
    timestamp: '2025-03-04T15:00:00Z',
    likesCount: 21,
    replyToId: null,
  },
  {
    id: 'mc-9-r1',
    userId: 'user-1',
    userName: 'Алексей Петров',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    userKodexLevel: 3,
    userKodexName: 'Мастер',
    userUsername: 'alexey_p',
    isVerified: false,
    text: 'Хахаха, пробки это да 😅 Но зато закаты какие! Стоит того 👀',
    timestamp: '2025-03-04T15:15:00Z',
    likesCount: 4,
    replyToId: 'mc-9',
    replyToName: 'anna_travel',
  },
]

// Verified user IDs
const VERIFIED_USERS = new Set(['user-2', 'user-3', 'user-4', 'user-13'])

// Share options
const SHARE_OPTIONS = [
  { id: 'copy', label: 'Копировать', icon: Copy, color: 'text-gray-600 dark:text-gray-400' },
  { id: 'telegram', label: 'Telegram', icon: Send, color: 'text-blue-500' },
  { id: 'vk', label: 'VK', icon: Share2, color: 'text-blue-600' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: 'text-green-500' },
]

// ============================================
// Animation variants
// ============================================
const commentVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      delay: i * 0.05,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
  exit: { opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.2 } },
}

const replyVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, delay: i * 0.06 },
  }),
}

const slideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.2 } },
}

// ============================================
// Main Component
// ============================================
export function PostDetail() {
  const { postDetailOpen, setPostDetailOpen, postDetailPostId } = useAppStore()
  const [commentText, setCommentText] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyToName, setReplyToName] = useState<string | null>(null)
  const [visibleComments, setVisibleComments] = useState(COMMENTS_PER_PAGE)
  const [allCommentsExpanded, setAllCommentsExpanded] = useState(false)
  const [reactions, setReactions] = useState<Record<string, { fire: number; laugh: number; heart: number; hundred: number; handshake: number }>>({})
  const [activeReactions, setActiveReactions] = useState<Set<string>>(new Set())
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set())
  const [bookmarked, setBookmarked] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [commentSort, setCommentSort] = useState<CommentSortMode>('popular')
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)

  const commentsEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Find the post
  const post: PostWithUser | undefined = useMemo(() => {
    if (!postDetailPostId) return undefined
    const posts = getPostsWithUsers()
    return posts.find((p) => p.id === postDetailPostId)
  }, [postDetailPostId])

  // Organize mock comments: top-level + nested replies
  const organizedComments = useMemo(() => {
    const topLevel = MOCK_COMMENTS.filter((c) => c.replyToId === null)
    const replies = MOCK_COMMENTS.filter((c) => c.replyToId !== null)

    const withReplies = topLevel.map((comment) => ({
      ...comment,
      replies: replies
        .filter((r) => r.replyToId === comment.id)
        .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()),
    }))

    // Sort based on mode
    switch (commentSort) {
      case 'popular':
        return withReplies.sort((a, b) => b.likesCount - a.likesCount)
      case 'new':
        return withReplies.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      case 'old':
        return withReplies.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      default:
        return withReplies
    }
  }, [commentSort])

  const totalComments = useMemo(() => {
    return MOCK_COMMENTS.length
  }, [])

  const visibleOrganizedComments = allCommentsExpanded
    ? organizedComments
    : organizedComments.slice(0, visibleComments)
  const hasMoreComments = !allCommentsExpanded && visibleComments < organizedComments.length

  // Get current reactions state
  const currentReactions = post
    ? reactions[post.id] || post.reactions
    : { fire: 0, laugh: 0, heart: 0, hundred: 0, handshake: 0 }

  // Top reactions summary (sorted by count, top 3)
  const topReactions = useMemo(() => {
    return REACTION_EMOJIS.map(({ key, emoji }) => ({
      key,
      emoji,
      count: currentReactions[key],
    }))
      .filter((r) => r.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
  }, [currentReactions])

  const totalReactionCount = useMemo(() => {
    return Object.values(currentReactions).reduce((sum, val) => sum + val, 0)
  }, [currentReactions])

  const handleReaction = useCallback((key: string) => {
    if (!post) return
    const reactionKey = `${post.id}-${key}`
    setReactions((prev) => ({
      ...prev,
      [post.id]: {
        ...(prev[post.id] || post.reactions),
        [key]: (prev[post.id] || post.reactions)[key as keyof typeof currentReactions] + (activeReactions.has(reactionKey) ? -1 : 1),
      },
    }))
    setActiveReactions((prev) => {
      const next = new Set(prev)
      if (next.has(reactionKey)) {
        next.delete(reactionKey)
      } else {
        next.add(reactionKey)
      }
      return next
    })
  }, [post, activeReactions, currentReactions])

  const handleLikeComment = useCallback((commentId: string) => {
    setLikedComments((prev) => {
      const next = new Set(prev)
      if (next.has(commentId)) {
        next.delete(commentId)
      } else {
        next.add(commentId)
      }
      return next
    })
  }, [])

  const handleReply = useCallback((commentId: string, authorName: string) => {
    setReplyingTo(commentId)
    setReplyToName(authorName)
    inputRef.current?.focus()
  }, [])

  const handleSendComment = useCallback(() => {
    if (!commentText.trim()) return
    setCommentText('')
    setReplyingTo(null)
    setReplyToName(null)
    setShowEmojiPicker(false)
  }, [commentText])

  const handleCopyLink = useCallback(() => {
    navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  const handleViewAllComments = useCallback(() => {
    setAllCommentsExpanded(true)
  }, [])

  const handleSortChange = useCallback((mode: CommentSortMode) => {
    setCommentSort(mode)
  }, [])

  const handleClose = useCallback(() => {
    setPostDetailOpen(false)
    setShareOpen(false)
    setFullscreenImage(null)
    setShowEmojiPicker(false)
  }, [setPostDetailOpen])

  const isVerified = post ? VERIFIED_USERS.has(post.user.id) : false

  if (!post) return null

  return (
    <AnimatePresence>
      {postDetailOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed inset-0 z-[61] bg-background flex flex-col"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* ===== Header ===== */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border shrink-0">
              <button
                onClick={handleClose}
                className="p-1.5 rounded-full hover:bg-muted transition-colors"
              >
                <ArrowLeft className="size-5" />
              </button>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-sm truncate">Пост</h2>
                <p className="text-xs text-muted-foreground">
                  {formatNumber(totalComments)}{' '}
                  {totalComments === 1
                    ? 'комментарий'
                    : totalComments >= 2 && totalComments <= 4
                      ? 'комментария'
                      : 'комментариев'}
                </p>
              </div>
              <motion.button
                onClick={() => setBookmarked(!bookmarked)}
                className={cn(
                  'p-1.5 rounded-full transition-colors',
                  bookmarked ? 'text-primary' : 'hover:bg-muted text-muted-foreground'
                )}
                whileTap={{ scale: 1.2 }}
              >
                <Bookmark className={cn('size-5', bookmarked && 'fill-current')} />
              </motion.button>
              <motion.button
                className={cn(
                  'p-1.5 rounded-full transition-colors',
                  shareOpen ? 'text-primary bg-primary/10' : 'hover:bg-muted text-muted-foreground'
                )}
                onClick={() => setShareOpen(!shareOpen)}
                whileTap={{ scale: 1.1 }}
              >
                <Share2 className="size-5" />
              </motion.button>
            </div>

            {/* ===== Scrollable content ===== */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar">
              {/* Post content */}
              <div className="pb-2">
                {/* Author header with verified badge */}
                <div className="flex items-start gap-3 p-4 pb-0">
                  <Avatar className="size-11 shrink-0 ring-2 ring-background shadow-md">
                    <AvatarImage src={post.user.avatar} alt={post.user.name} />
                    <AvatarFallback>{post.user.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sm leading-tight truncate">
                        {post.user.name}
                      </span>
                      {isVerified && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.2 }}
                        >
                          <BadgeCheck
                            className="size-4.5 shrink-0"
                            style={{ color: PRIMARY_COLOR }}
                            fill="currentColor"
                            stroke="white"
                            strokeWidth={1.5}
                          />
                        </motion.div>
                      )}
                      <span
                        className="size-2.5 rounded-full shrink-0 ring-1 ring-white/50 dark:ring-white/30"
                        style={{ backgroundColor: getKodexLevelColor(post.user.kodexLevel) }}
                        title={post.user.kodexLevelName}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                      <span>@{post.user.username}</span>
                      <span>·</span>
                      <span>{formatRelativeTime(post.timestamp)}</span>
                    </div>
                    {post.geoTag && (
                      <div className="geo-tag-pill mt-1 w-fit">
                        <MapPin className="size-3" />
                        <span className="truncate max-w-[150px]">{post.geoTag}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Post text */}
                {post.text && (
                  <motion.div
                    className="px-4 pt-3"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                      {post.text}
                    </p>
                  </motion.div>
                )}

                {/* Post images with gallery + fullscreen */}
                {post.images.length > 0 && (
                  <motion.div
                    className="mt-3 px-4"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                  >
                    {post.images.length === 1 ? (
                      <div
                        className="relative overflow-hidden rounded-xl cursor-pointer group"
                        onClick={() => setFullscreenImage(post.images[0])}
                      >
                        <div className="image-placeholder aspect-[3/2]">
                          <img
                            src={post.images[0]}
                            alt="Post image"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none'
                            }}
                          />
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                          <motion.div
                            className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 rounded-full p-2"
                            whileHover={{ scale: 1.1 }}
                          >
                            <ImageIcon className="size-5 text-white" />
                          </motion.div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-1 rounded-xl overflow-hidden">
                        {post.images.length === 2 ? (
                          <div className="grid grid-cols-2 gap-1">
                            {post.images.map((img, i) => (
                              <div
                                key={`detail-img-${i}`}
                                className="image-placeholder aspect-square relative cursor-pointer group"
                                onClick={() => setFullscreenImage(img)}
                              >
                                <img
                                  src={img}
                                  alt={`Image ${i + 1}`}
                                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  loading="lazy"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-1">
                            {post.images.slice(0, 4).map((img, i) => (
                              <div
                                key={`detail-img-${i}`}
                                className={cn(
                                  'image-placeholder relative cursor-pointer group',
                                  i === 0 && post.images.length === 3 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'
                                )}
                                onClick={() => setFullscreenImage(img)}
                              >
                                <img
                                  src={img}
                                  alt={`Image ${i + 1}`}
                                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  loading="lazy"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                {i === 3 && post.images.length > 4 && (
                                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-semibold text-lg">
                                    +{post.images.length - 4}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {/* Image counter */}
                    {post.images.length > 1 && (
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <ImageIcon className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {post.images.length} {post.images.length === 1 ? 'фото' : post.images.length < 5 ? 'фото' : 'фото'}
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* ===== Reaction summary ===== */}
                <motion.div
                  className="flex items-center gap-2 px-4 py-2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <div className="flex items-center -space-x-1">
                    {topReactions.map((r, i) => (
                      <motion.span
                        key={`top-react-${r.key}`}
                        className="text-sm relative z-[3-i]"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.3 + i * 0.05 }}
                      >
                        {r.emoji}
                      </motion.span>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatNumber(totalReactionCount)}
                  </span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                    <Eye className="size-3" />
                    {formatNumber(totalReactionCount * 3 + 142)}
                  </span>
                </motion.div>

                {/* Reaction buttons */}
                <div className="flex items-center gap-1 px-3 pb-1 overflow-x-auto no-scrollbar">
                  {REACTION_EMOJIS.map(({ key, emoji, activeBg, activeColor }) => {
                    const reactionKey = `${post.id}-${key}`
                    const isActive = activeReactions.has(reactionKey)
                    return (
                      <motion.button
                        key={`detail-reaction-${key}`}
                        onClick={() => handleReaction(key)}
                        className={cn(
                          'flex items-center gap-1 px-2.5 py-1.5 rounded-full text-sm transition-all duration-200',
                          isActive
                            ? cn(activeBg, activeColor, 'font-medium reaction-glow shadow-sm')
                            : 'text-muted-foreground hover:bg-muted'
                        )}
                        whileTap={{ scale: 1.2 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <span className="text-base">{emoji}</span>
                        <span className="text-xs">{formatNumber(currentReactions[key])}</span>
                      </motion.button>
                    )
                  })}
                </div>

                {/* Action row */}
                <div className="flex items-center gap-1 px-3 pb-2 text-muted-foreground">
                  <button className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
                    <MessageCircle className="size-4" />
                    <span>{formatNumber(totalComments)}</span>
                  </button>
                  <button className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
                    <Share2 className="size-4" />
                    <span>{formatNumber(post.sharesCount)}</span>
                  </button>
                  <button className="action-btn-hover flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
                    <Coins className="size-4" />
                    <span>Донат</span>
                  </button>
                </div>

                <Separator />

                {/* ===== Share section ===== */}
                <AnimatePresence>
                  {shareOpen && (
                    <motion.div
                      variants={slideUp}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="px-4 py-3 bg-muted/30"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Поделиться
                        </span>
                        <button
                          onClick={() => setShareOpen(false)}
                          className="p-1 rounded-full hover:bg-muted text-muted-foreground"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        {SHARE_OPTIONS.map((option) => {
                          const IconComp = option.icon
                          return (
                            <motion.button
                              key={option.id}
                              onClick={() => {
                                if (option.id === 'copy') handleCopyLink()
                              }}
                              className="flex flex-col items-center gap-1.5 min-w-[56px]"
                              whileTap={{ scale: 0.9 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              <div className="size-10 rounded-full bg-muted flex items-center justify-center">
                                <IconComp className={cn('size-4.5', option.color)} />
                              </div>
                              <span className="text-[10px] text-muted-foreground">
                                {option.id === 'copy' && copied ? 'Скопировано!' : option.label}
                              </span>
                            </motion.button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Separator />

                {/* ===== Comments section header with sorting ===== */}
                <div className="px-4 py-2.5 flex items-center justify-between">
                  <h3 className="font-semibold text-sm">
                    Комментарии · {totalComments}
                  </h3>
                  {/* Sorting tabs */}
                  <div className="flex items-center bg-muted rounded-full p-0.5">
                    {([
                      { key: 'popular' as CommentSortMode, label: 'Популярные' },
                      { key: 'new' as CommentSortMode, label: 'Новые' },
                      { key: 'old' as CommentSortMode, label: 'Старые' },
                    ] as const).map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => handleSortChange(tab.key)}
                        className={cn(
                          'text-[10px] px-2.5 py-1 rounded-full transition-all duration-200 font-medium',
                          commentSort === tab.key
                            ? 'bg-background shadow-sm text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* ===== Comments list ===== */}
              <div className="px-4 space-y-0.5 pb-4">
                <AnimatePresence mode="popLayout">
                  {visibleOrganizedComments.length === 0 ? (
                    <motion.div
                      key="no-comments"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-muted-foreground"
                    >
                      <MessageCircle className="size-10 mb-2 opacity-30" />
                      <p className="text-sm">Пока нет комментариев</p>
                      <p className="text-xs mt-1">Будьте первым!</p>
                    </motion.div>
                  ) : (
                    visibleOrganizedComments.map((comment, idx) => (
                      <motion.div
                        key={`detail-comment-${comment.id}-${commentSort}`}
                        custom={idx}
                        variants={commentVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout
                      >
                        {/* Top-level comment */}
                        <div className="flex gap-2.5 py-2.5">
                          <div className="relative">
                            <Avatar className="size-9 shrink-0 mt-0.5">
                              <AvatarImage src={comment.userAvatar} alt={comment.userName} />
                              <AvatarFallback>{comment.userName.slice(0, 2)}</AvatarFallback>
                            </Avatar>
                            {/* Kodex level dot on avatar */}
                            <span
                              className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full ring-2 ring-background"
                              style={{ backgroundColor: getKodexLevelColor(comment.userKodexLevel) }}
                              title={comment.userKodexName}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-semibold text-xs truncate">
                                {comment.userName}
                              </span>
                              {comment.isVerified && (
                                <BadgeCheck
                                  className="size-3.5 shrink-0"
                                  style={{ color: PRIMARY_COLOR }}
                                  fill="currentColor"
                                  stroke="white"
                                  strokeWidth={1.5}
                                />
                              )}
                              <span className="text-[10px] text-muted-foreground">
                                {formatRelativeTime(comment.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm leading-relaxed mt-0.5 whitespace-pre-wrap break-words">
                              {comment.text}
                            </p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <motion.button
                                onClick={() => handleLikeComment(comment.id)}
                                className={cn(
                                  'flex items-center gap-1 text-[11px] transition-colors',
                                  likedComments.has(comment.id)
                                    ? 'text-red-500'
                                    : 'text-muted-foreground hover:text-foreground'
                                )}
                                whileTap={{ scale: 1.3 }}
                              >
                                <Heart
                                  className={cn(
                                    'size-3.5 transition-transform',
                                    likedComments.has(comment.id) && 'fill-current'
                                  )}
                                />
                                <span>{comment.likesCount + (likedComments.has(comment.id) ? 1 : 0)}</span>
                              </motion.button>
                              <button
                                onClick={() => handleReply(comment.id, comment.userUsername)}
                                className="text-[11px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                              >
                                <CornerDownRight className="size-3" />
                                Ответить
                              </button>
                            </div>

                            {/* ===== Nested replies ===== */}
                            {comment.replies.length > 0 && (
                              <div className="mt-2 ml-1 space-y-0.5 border-l-2 pl-3" style={{ borderColor: `${PRIMARY_COLOR}30` }}>
                                {comment.replies.map((reply, rIdx) => (
                                  <motion.div
                                    key={`detail-reply-${reply.id}`}
                                    custom={rIdx}
                                    variants={replyVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="flex gap-2 py-1.5"
                                  >
                                    <div className="relative">
                                      <Avatar className="size-6 shrink-0 mt-0.5">
                                        <AvatarImage src={reply.userAvatar} alt={reply.userName} />
                                        <AvatarFallback className="text-[8px]">
                                          {reply.userName.slice(0, 2)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span
                                        className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full ring-1 ring-background"
                                        style={{ backgroundColor: getKodexLevelColor(reply.userKodexLevel) }}
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className="font-semibold text-[11px] truncate">
                                          {reply.userName}
                                        </span>
                                        {reply.isVerified && (
                                          <BadgeCheck
                                            className="size-3 shrink-0"
                                            style={{ color: PRIMARY_COLOR }}
                                            fill="currentColor"
                                            stroke="white"
                                            strokeWidth={1.5}
                                          />
                                        )}
                                        <span className="text-[10px] text-muted-foreground">
                                          {formatRelativeTime(reply.timestamp)}
                                        </span>
                                      </div>
                                      <p className="text-xs leading-relaxed mt-0.5 whitespace-pre-wrap break-words">
                                        <span className="font-medium" style={{ color: PRIMARY_COLOR }}>@{reply.replyToName} </span>
                                        {reply.text}
                                      </p>
                                      <div className="flex items-center gap-3 mt-0.5">
                                        <motion.button
                                          onClick={() => handleLikeComment(reply.id)}
                                          className={cn(
                                            'flex items-center gap-1 text-[10px] transition-colors',
                                            likedComments.has(reply.id)
                                              ? 'text-red-500'
                                              : 'text-muted-foreground hover:text-foreground'
                                          )}
                                          whileTap={{ scale: 1.3 }}
                                        >
                                          <Heart
                                            className={cn(
                                              'size-3',
                                              likedComments.has(reply.id) && 'fill-current'
                                            )}
                                          />
                                          <span>{reply.likesCount + (likedComments.has(reply.id) ? 1 : 0)}</span>
                                        </motion.button>
                                        <button
                                          onClick={() => handleReply(reply.id, reply.userUsername)}
                                          className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-0.5"
                                        >
                                          <CornerDownRight className="size-2.5" />
                                          Ответить
                                        </button>
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>

                {/* View all comments link */}
                {hasMoreComments && (
                  <motion.div
                    className="flex justify-center py-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <button
                      onClick={handleViewAllComments}
                      className="text-sm font-medium hover:underline transition-colors px-4 py-2 rounded-full hover:bg-primary/5 flex items-center gap-1.5"
                      style={{ color: PRIMARY_COLOR }}
                    >
                      <span>Показать все {totalComments} комментариев</span>
                      <ChevronDown className="size-4" />
                    </button>
                  </motion.div>
                )}

                <div ref={commentsEndRef} />
              </div>
            </div>

            {/* ===== Reply indicator ===== */}
            <AnimatePresence>
              {replyingTo && replyToName && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="overflow-hidden border-t border-border bg-muted/30"
                >
                  <div className="flex items-center justify-between px-4 py-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CornerDownRight className="size-3.5" style={{ color: PRIMARY_COLOR }} />
                      <span>
                        Ответ для <span className="text-foreground font-medium">@{replyToName}</span>
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setReplyingTo(null)
                        setReplyToName(null)
                      }}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Отмена
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ===== Emoji picker mini bar ===== */}
            <AnimatePresence>
              {showEmojiPicker && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-border bg-muted/20"
                >
                  <div className="flex items-center gap-1 px-4 py-2 overflow-x-auto no-scrollbar">
                    {['😀', '😂', '😍', '🥰', '😎', '🤔', '😮', '😢', '🔥', '💯', '❤️', '👏', '🎉', '✨', '🤝', '💪', '🤣', '😊', '🥳', '👀'].map((emoji) => (
                      <motion.button
                        key={emoji}
                        className="text-xl p-1 hover:bg-muted rounded-md transition-colors shrink-0"
                        whileTap={{ scale: 1.3 }}
                        onClick={() => {
                          setCommentText((prev) => prev + emoji)
                          inputRef.current?.focus()
                        }}
                      >
                        {emoji}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ===== Comment input ===== */}
            <div className="shrink-0 border-t border-border bg-background px-3 py-2.5 flex items-center gap-2 safe-area-bottom">
              <Avatar className="size-8 shrink-0">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей" alt="Вы" />
                <AvatarFallback>АП</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex items-center gap-1 bg-muted rounded-full px-3 py-1.5">
                <input
                  ref={inputRef}
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendComment()
                    }
                  }}
                  placeholder="Написать комментарий..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground min-w-0"
                />
                {/* Emoji button */}
                <motion.button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className={cn(
                    'p-1 rounded-full transition-colors shrink-0',
                    showEmojiPicker ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground'
                  )}
                  whileTap={{ scale: 0.9 }}
                >
                  <Smile className="size-4" />
                </motion.button>
                {/* Attachment button */}
                <motion.button
                  className="p-1 rounded-full text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  whileTap={{ scale: 0.9 }}
                >
                  <Paperclip className="size-4" />
                </motion.button>
                {/* Send button - animates in when text is typed */}
                <AnimatePresence>
                  {commentText.trim() ? (
                    <motion.button
                      key="send-btn"
                      initial={{ scale: 0, opacity: 0, rotate: -90 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0, rotate: 90 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      onClick={handleSendComment}
                      className="p-1.5 rounded-full shrink-0 text-white"
                      style={{ backgroundColor: PRIMARY_COLOR }}
                    >
                      <Send className="size-3.5" />
                    </motion.button>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* ===== Fullscreen image viewer ===== */}
          <AnimatePresence>
            {fullscreenImage && (
              <motion.div
                className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setFullscreenImage(null)}
              >
                <motion.button
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  onClick={() => setFullscreenImage(null)}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="size-5 text-white" />
                </motion.button>
                <motion.img
                  src={fullscreenImage}
                  alt="Full screen"
                  className="max-w-full max-h-full object-contain px-4"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  onClick={(e) => e.stopPropagation()}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  )
}
