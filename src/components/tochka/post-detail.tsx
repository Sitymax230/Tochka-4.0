'use client'

import { useState, useMemo, useRef } from 'react'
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
} from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/stores/app-store'
import { getPostsWithUsers, getCommentsWithUsers, type PostWithUser, type CommentWithUser } from '@/lib/mock-data'
import { formatRelativeTime, formatNumber, cn, getKodexLevelColor } from '@/lib/utils-tochka'

const REACTION_EMOJIS = [
  { key: 'fire' as const, emoji: '🔥', activeBg: 'bg-orange-100 dark:bg-orange-500/20', activeColor: 'text-orange-600 dark:text-orange-400' },
  { key: 'laugh' as const, emoji: '😂', activeBg: 'bg-yellow-100 dark:bg-yellow-500/20', activeColor: 'text-yellow-600 dark:text-yellow-400' },
  { key: 'heart' as const, emoji: '❤️', activeBg: 'bg-red-100 dark:bg-red-500/20', activeColor: 'text-red-600 dark:text-red-400' },
  { key: 'hundred' as const, emoji: '💯', activeBg: 'bg-purple-100 dark:bg-purple-500/20', activeColor: 'text-purple-600 dark:text-purple-400' },
  { key: 'handshake' as const, emoji: '🤝', activeBg: 'bg-emerald-100 dark:bg-emerald-500/20', activeColor: 'text-emerald-600 dark:text-emerald-400' },
]

const COMMENTS_PER_PAGE = 8

export function PostDetail() {
  const { postDetailOpen, setPostDetailOpen, postDetailPostId } = useAppStore()
  const [commentText, setCommentText] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyToName, setReplyToName] = useState<string | null>(null)
  const [visibleComments, setVisibleComments] = useState(COMMENTS_PER_PAGE)
  const [reactions, setReactions] = useState<Record<string, { fire: number; laugh: number; heart: number; hundred: number; handshake: number }>>({})
  const [activeReactions, setActiveReactions] = useState<Set<string>>(new Set())
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set())
  const [bookmarked, setBookmarked] = useState(false)
  const [moreMenuOpen, setMoreMenuOpen] = useState(false)
  const commentsEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Find the post
  const post: PostWithUser | undefined = useMemo(() => {
    if (!postDetailPostId) return undefined
    const posts = getPostsWithUsers()
    return posts.find((p) => p.id === postDetailPostId)
  }, [postDetailPostId])

  // Get comments for this post
  const allComments: CommentWithUser[] = useMemo(() => {
    if (!postDetailPostId) return []
    return getCommentsWithUsers(postDetailPostId)
  }, [postDetailPostId])

  // Organize comments: top-level + nested replies (1 level)
  const organizedComments = useMemo(() => {
    const topLevel = allComments.filter((c) => c.replyToId === null)
    const replies = allComments.filter((c) => c.replyToId !== null)

    return topLevel.map((comment) => ({
      ...comment,
      replies: replies
        .filter((r) => r.replyToId === comment.id)
        .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()),
    }))
  }, [allComments])

  const visibleOrganizedComments = organizedComments.slice(0, visibleComments)
  const hasMoreComments = visibleComments < organizedComments.length

  // Get current reactions state
  const currentReactions = post
    ? reactions[post.id] || post.reactions
    : { fire: 0, laugh: 0, heart: 0, hundred: 0, handshake: 0 }

  const handleReaction = (key: string) => {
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
  }

  const handleLikeComment = (commentId: string) => {
    setLikedComments((prev) => {
      const next = new Set(prev)
      if (next.has(commentId)) {
        next.delete(commentId)
      } else {
        next.add(commentId)
      }
      return next
    })
  }

  const handleReply = (commentId: string, authorName: string) => {
    setReplyingTo(commentId)
    setReplyToName(authorName)
    inputRef.current?.focus()
  }

  const handleSendComment = () => {
    if (!commentText.trim()) return
    // In a real app, this would send the comment to the server
    setCommentText('')
    setReplyingTo(null)
    setReplyToName(null)
  }

  const handleOpenPost = (postId: string) => {
    const { closeAllOverlays } = useAppStore.getState()
    closeAllOverlays()
    // Small delay to let close animation finish
    setTimeout(() => {
      useAppStore.getState().setPostDetailPostId(postId)
      useAppStore.getState().setPostDetailOpen(true)
    }, 100)
  }

  const handleClose = () => {
    setPostDetailOpen(false)
  }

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
            {/* Header */}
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
                  {formatNumber(allComments.length)}{' '}
                  {allComments.length === 1
                    ? 'комментарий'
                    : allComments.length >= 2 && allComments.length <= 4
                      ? 'комментария'
                      : 'комментариев'}
                </p>
              </div>
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={cn(
                  'p-1.5 rounded-full transition-colors',
                  bookmarked ? 'text-primary' : 'hover:bg-muted text-muted-foreground'
                )}
              >
                <Bookmark className={cn('size-5', bookmarked && 'fill-current')} />
              </button>
              <button
                className="p-1.5 rounded-full hover:bg-muted transition-colors text-muted-foreground"
                onClick={() => {
                  // Share action placeholder
                }}
              >
                <Share2 className="size-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto no-scrollbar">
              {/* Post content */}
              <div className="pb-2">
                {/* Author header */}
                <div className="flex items-start gap-3 p-4 pb-0">
                  <Avatar className="size-10 shrink-0">
                    <AvatarImage src={post.user.avatar} alt={post.user.name} />
                    <AvatarFallback>{post.user.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sm leading-tight truncate">
                        {post.user.name}
                      </span>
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
                  <div className="px-4 pt-2">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                      {post.text}
                    </p>
                  </div>
                )}

                {/* Post images */}
                {post.images.length > 0 && (
                  <div className="mt-2 px-4">
                    {post.images.length === 1 ? (
                      <div className="relative overflow-hidden rounded-xl">
                        <div className="image-placeholder aspect-[3/2]">
                          <img
                            src={post.images[0]}
                            alt="Post image"
                            className="absolute inset-0 w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none'
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-1 rounded-xl overflow-hidden">
                        {post.images.length === 2 ? (
                          <div className="grid grid-cols-2 gap-1">
                            {post.images.map((img, i) => (
                              <div key={`detail-img-${i}`} className="image-placeholder aspect-square relative">
                                <img
                                  src={img}
                                  alt={`Image ${i + 1}`}
                                  className="absolute inset-0 w-full h-full object-cover"
                                  loading="lazy"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-1">
                            {post.images.slice(0, 4).map((img, i) => (
                              <div
                                key={`detail-img-${i}`}
                                className={cn(
                                  'image-placeholder relative',
                                  i === 0 && post.images.length === 3 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'
                                )}
                              >
                                <img
                                  src={img}
                                  alt={`Image ${i + 1}`}
                                  className="absolute inset-0 w-full h-full object-cover"
                                  loading="lazy"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none'
                                  }}
                                />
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
                  </div>
                )}

                {/* Reactions */}
                <div className="flex items-center gap-1 px-3 py-2 overflow-x-auto no-scrollbar">
                  {REACTION_EMOJIS.map(({ key, emoji, activeBg, activeColor }) => {
                    const reactionKey = `${post.id}-${key}`
                    const isActive = activeReactions.has(reactionKey)
                    return (
                      <motion.button
                        key={`detail-reaction-${key}`}
                        onClick={() => handleReaction(key)}
                        className={cn(
                          'flex items-center gap-1 px-2.5 py-1 rounded-full text-sm transition-all duration-200',
                          isActive
                            ? cn(activeBg, activeColor, 'font-medium reaction-glow')
                            : 'text-muted-foreground hover:bg-muted'
                        )}
                        whileTap={{ scale: 1.15 }}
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
                    <span>{formatNumber(allComments.length)}</span>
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

                {/* Comments section header */}
                <div className="px-4 py-2">
                  <h3 className="font-semibold text-sm">
                    Комментарии · {allComments.length}
                  </h3>
                </div>
              </div>

              {/* Comments list */}
              <div className="px-4 space-y-1 pb-4">
                {visibleOrganizedComments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <MessageCircle className="size-10 mb-2 opacity-30" />
                    <p className="text-sm">Пока нет комментариев</p>
                    <p className="text-xs mt-1">Будьте первым!</p>
                  </div>
                ) : (
                  visibleOrganizedComments.map((comment, idx) => (
                    <motion.div
                      key={`detail-comment-${comment.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                    >
                      {/* Top-level comment */}
                      <div className="flex gap-2.5 py-2">
                        <Avatar className="size-8 shrink-0 mt-0.5">
                          <AvatarImage src={comment.user.avatar} alt={comment.user.name} />
                          <AvatarFallback>{comment.user.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-xs truncate">
                              {comment.user.name}
                            </span>
                            <span
                              className="size-2 rounded-full shrink-0 ring-1 ring-white/50 dark:ring-white/30"
                              style={{ backgroundColor: getKodexLevelColor(comment.user.kodexLevel) }}
                            />
                            <span className="text-[10px] text-muted-foreground">
                              {formatRelativeTime(comment.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed mt-0.5 whitespace-pre-wrap break-words">
                            {comment.text}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <button
                              onClick={() => handleLikeComment(comment.id)}
                              className={cn(
                                'flex items-center gap-1 text-[11px] transition-colors',
                                likedComments.has(comment.id)
                                  ? 'text-red-500'
                                  : 'text-muted-foreground hover:text-foreground'
                              )}
                            >
                              <Heart
                                className={cn(
                                  'size-3.5',
                                  likedComments.has(comment.id) && 'fill-current'
                                )}
                              />
                              <span>{comment.likesCount + (likedComments.has(comment.id) ? 1 : 0)}</span>
                            </button>
                            <button
                              onClick={() => handleReply(comment.id, comment.user.name)}
                              className="text-[11px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                            >
                              <CornerDownRight className="size-3" />
                              Ответить
                            </button>
                          </div>

                          {/* Nested replies (1 level deep) */}
                          {comment.replies.length > 0 && (
                            <div className="mt-2 ml-2 space-y-1 border-l-2 border-border pl-3">
                              {comment.replies.map((reply) => (
                                <div key={`detail-reply-${reply.id}`} className="flex gap-2 py-1.5">
                                  <Avatar className="size-6 shrink-0 mt-0.5">
                                    <AvatarImage src={reply.user.avatar} alt={reply.user.name} />
                                    <AvatarFallback className="text-[8px]">
                                      {reply.user.name.slice(0, 2)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-semibold text-[11px] truncate">
                                        {reply.user.name}
                                      </span>
                                      <span
                                        className="size-1.5 rounded-full shrink-0"
                                        style={{ backgroundColor: getKodexLevelColor(reply.user.kodexLevel) }}
                                      />
                                      <span className="text-[10px] text-muted-foreground">
                                        {formatRelativeTime(reply.timestamp)}
                                      </span>
                                    </div>
                                    <p className="text-xs leading-relaxed mt-0.5 whitespace-pre-wrap break-words">
                                      <span className="text-primary font-medium">@{comment.user.username} </span>
                                      {reply.text}
                                    </p>
                                    <div className="flex items-center gap-3 mt-0.5">
                                      <button
                                        onClick={() => handleLikeComment(reply.id)}
                                        className={cn(
                                          'flex items-center gap-1 text-[10px] transition-colors',
                                          likedComments.has(reply.id)
                                            ? 'text-red-500'
                                            : 'text-muted-foreground hover:text-foreground'
                                        )}
                                      >
                                        <Heart
                                          className={cn(
                                            'size-3',
                                            likedComments.has(reply.id) && 'fill-current'
                                          )}
                                        />
                                        <span>{reply.likesCount + (likedComments.has(reply.id) ? 1 : 0)}</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}

                {/* Load more comments button */}
                {hasMoreComments && (
                  <div className="flex justify-center py-3">
                    <button
                      onClick={() => setVisibleComments((prev) => prev + COMMENTS_PER_PAGE)}
                      className="text-sm text-primary font-medium hover:underline transition-colors px-4 py-2 rounded-full hover:bg-primary/5"
                    >
                      Показать ещё комментарии
                    </button>
                  </div>
                )}

                <div ref={commentsEndRef} />
              </div>
            </div>

            {/* Reply indicator */}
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
                      <CornerDownRight className="size-3.5" />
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

            {/* Comment input */}
            <div className="shrink-0 border-t border-border bg-background px-4 py-3 flex items-center gap-2 safe-area-bottom">
              <Avatar className="size-8 shrink-0">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей" alt="You" />
                <AvatarFallback>АП</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex items-center gap-2 bg-muted rounded-full px-3 py-1.5">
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
                <button
                  onClick={handleSendComment}
                  disabled={!commentText.trim()}
                  className={cn(
                    'p-1 rounded-full transition-all duration-200',
                    commentText.trim()
                      ? 'text-primary scale-100'
                      : 'text-muted-foreground/40 scale-90'
                  )}
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
