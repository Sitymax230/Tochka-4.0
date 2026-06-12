'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Bookmark,
  Trash2,
  Play,
  Film,
  Headphones,
  FileText,
  Image,
  MessageCircle,
  Heart,
  Clock,
  FolderOpen,
  Plus,
  Check,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, formatRelativeTime, formatNumber } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

// ============================================
// Mock Bookmarks Data
// ============================================

interface BookmarkItem {
  id: string
  type: 'post' | 'clip' | 'audio' | 'video'
  title: string
  authorName: string
  authorAvatar: string
  timestamp: string
  savedAt: string
  thumbnail?: string
  likes?: number
  comments?: number
  duration?: string
}

interface BookmarkCollection {
  id: string
  name: string
  icon: string
  count: number
  color: string
}

const BOOKMARK_COLLECTIONS: BookmarkCollection[] = [
  { id: 'c1', name: 'Избранное', icon: '⭐', count: 12, color: '#6C5CE7' },
  { id: 'c2', name: 'Посмотреть позже', icon: '🕐', count: 8, color: '#e67e22' },
  { id: 'c3', name: 'Рецепты', icon: '🍳', count: 3, color: '#2ECC71' },
  { id: 'c4', name: 'Идеи', icon: '💡', count: 5, color: '#E74C3C' },
]

const BOOKMARK_ITEMS: BookmarkItem[] = [
  {
    id: 'bm1', type: 'post', title: 'Утро в Москве никогда не надоедает 🌇 Каждый раз нахожу новые ракурсы...',
    authorName: 'Алексей Петров', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    timestamp: '1 год назад', savedAt: '2 дня назад', likes: 45, comments: 18,
  },
  {
    id: 'bm2', type: 'clip', title: 'Танцевальный челлендж #ТочкаКлипы',
    authorName: 'Виктория Федорова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория',
    timestamp: '6 мес назад', savedAt: '3 дня назад', likes: 890, comments: 56, duration: '0:30',
  },
  {
    id: 'bm3', type: 'audio', title: 'Подкаст «Внутри себя» — Выгорание',
    authorName: 'Елена Смирнова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    timestamp: '1 год назад', savedAt: '5 дней назад', likes: 156, comments: 34, duration: '45:20',
  },
  {
    id: 'bm4', type: 'post', title: 'Гео-задание завершено! 📍 +50 очков Кодекса',
    authorName: 'Мария Иванова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    timestamp: '3 мес назад', savedAt: '1 неделю назад', likes: 89, comments: 42,
  },
  {
    id: 'bm5', type: 'video', title: 'Мастер-класс по фотографии',
    authorName: 'Дмитрий Козлов', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    timestamp: '2 мес назад', savedAt: '1 неделю назад', likes: 234, comments: 89, duration: '12:45',
  },
  {
    id: 'bm6', type: 'post', title: 'Как стать креатором в Точке? Полный гайд 🚀',
    authorName: 'Артём Волков', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём',
    timestamp: '1 мес назад', savedAt: '2 недели назад', likes: 567, comments: 123,
  },
  {
    id: 'bm7', type: 'clip', title: 'Закат на Москве-реке 🌅',
    authorName: 'Ольга Попова', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
    timestamp: '4 мес назад', savedAt: '2 недели назад', likes: 456, comments: 34, duration: '0:15',
  },
  {
    id: 'bm8', type: 'audio', title: 'Лоу-фай для работы — микс',
    authorName: 'Сергей Морозов', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Сергей',
    timestamp: '2 нед назад', savedAt: '3 недели назад', likes: 345, comments: 23, duration: '1:20:00',
  },
]

// ============================================
// Bookmarks Screen
// ============================================

export function BookmarksScreen() {
  const { bookmarksOpen, setBookmarksOpen } = useAppStore()
  const [activeTab, setActiveTab] = useState<'all' | 'collections'>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set())

  const filteredItems = BOOKMARK_ITEMS.filter(item => {
    if (removedIds.has(item.id)) return false
    if (typeFilter !== 'all' && item.type !== typeFilter) return false
    return true
  })

  const handleRemove = (id: string) => {
    setRemovedIds(prev => new Set(prev).add(id))
    toast.success('Удалено из закладок')
  }

  const getTypeIcon = (type: BookmarkItem['type']) => {
    switch (type) {
      case 'post': return <FileText className="w-3.5 h-3.5" />
      case 'clip': return <Film className="w-3.5 h-3.5" />
      case 'audio': return <Headphones className="w-3.5 h-3.5" />
      case 'video': return <Play className="w-3.5 h-3.5" />
    }
  }

  const getTypeColor = (type: BookmarkItem['type']) => {
    switch (type) {
      case 'post': return 'bg-blue-500/10 text-blue-600'
      case 'clip': return 'bg-red-500/10 text-red-600'
      case 'audio': return 'bg-green-500/10 text-green-600'
      case 'video': return 'bg-purple-500/10 text-purple-600'
    }
  }

  const getTypeLabel = (type: BookmarkItem['type']) => {
    switch (type) {
      case 'post': return 'Пост'
      case 'clip': return 'Клип'
      case 'audio': return 'Аудио'
      case 'video': return 'Видео'
    }
  }

  return (
    <AnimatePresence>
      {bookmarksOpen && (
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
                <Bookmark className="w-5 h-5 text-[#6C5CE7] fill-[#6C5CE7]" />
                <h1 className="text-lg font-bold">Закладки</h1>
                <Badge variant="secondary" className="text-[10px]">
                  {filteredItems.length}
                </Badge>
              </div>
              <button
                onClick={() => setBookmarksOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-4 gap-1 pb-2">
              <button
                onClick={() => setActiveTab('all')}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                  activeTab === 'all'
                    ? 'bg-[#6C5CE7] text-white'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Все
              </button>
              <button
                onClick={() => setActiveTab('collections')}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-all',
                  activeTab === 'collections'
                    ? 'bg-[#6C5CE7] text-white'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Коллекции
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto h-[calc(100vh-120px)] pb-8">
            {activeTab === 'all' && (
              <div className="px-4 pt-4 space-y-4">
                {/* Type filter pills */}
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { key: 'all', label: 'Все', icon: <Bookmark className="w-3 h-3" /> },
                    { key: 'post', label: 'Посты', icon: <FileText className="w-3 h-3" /> },
                    { key: 'clip', label: 'Клипы', icon: <Film className="w-3 h-3" /> },
                    { key: 'video', label: 'Видео', icon: <Play className="w-3 h-3" /> },
                    { key: 'audio', label: 'Аудио', icon: <Headphones className="w-3 h-3" /> },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setTypeFilter(filter.key)}
                      className={cn(
                        'shrink-0 flex items-center gap-1 h-7 px-3 rounded-full text-xs font-medium transition-all',
                        typeFilter === filter.key
                          ? 'bg-[#6C5CE7] text-white'
                          : 'bg-muted/50 text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {filter.icon}
                      {filter.label}
                    </button>
                  ))}
                </div>

                {/* Bookmarks list */}
                <div className="space-y-2">
                  {filteredItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="flex gap-3 p-3 rounded-xl border border-border bg-card hover:shadow-sm transition-all"
                    >
                      {/* Type icon */}
                      <div className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                        getTypeColor(item.type)
                      )}>
                        {getTypeIcon(item.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-snug line-clamp-2">{item.title}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <Avatar className="size-4">
                            <AvatarImage src={item.authorAvatar} alt={item.authorName} />
                            <AvatarFallback className="text-[6px]">{item.authorName.slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground truncate">{item.authorName}</span>
                          <span className="text-[10px] text-muted-foreground/50">·</span>
                          <Badge className={cn('text-[9px] px-1.5 py-0', getTypeColor(item.type))}>
                            {getTypeLabel(item.type)}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                          {item.likes !== undefined && (
                            <span className="flex items-center gap-0.5">
                              <Heart className="w-2.5 h-2.5" />
                              {formatNumber(item.likes)}
                            </span>
                          )}
                          {item.comments !== undefined && (
                            <span className="flex items-center gap-0.5">
                              <MessageCircle className="w-2.5 h-2.5" />
                              {formatNumber(item.comments)}
                            </span>
                          )}
                          {item.duration && (
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-2.5 h-2.5" />
                              {item.duration}
                            </span>
                          )}
                          <span className="ml-auto">Сохранено {item.savedAt}</span>
                        </div>
                      </div>

                      {/* Remove button */}
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}

                  {filteredItems.length === 0 && (
                    <div className="text-center py-12">
                      <Bookmark className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
                      <p className="text-muted-foreground font-medium">Нет закладок</p>
                      <p className="text-xs text-muted-foreground mt-1">Сохраняйте контент, чтобы вернуться к нему позже</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'collections' && (
              <div className="px-4 pt-4 space-y-3">
                {/* Add collection button */}
                <Button
                  variant="outline"
                  className="w-full h-11 border-dashed"
                  onClick={() => toast.info('Создание коллекции — скоро доступно!')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Новая коллекция
                </Button>

                {/* Collection cards */}
                {BOOKMARK_COLLECTIONS.map((collection, idx) => (
                  <motion.div
                    key={collection.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-all cursor-pointer"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${collection.color}15` }}
                    >
                      {collection.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{collection.name}</p>
                      <p className="text-xs text-muted-foreground">{collection.count} элементов</p>
                    </div>
                    <FolderOpen className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
