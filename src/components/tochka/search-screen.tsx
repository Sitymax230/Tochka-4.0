'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Clock, TrendingUp, Hash, Users, ShoppingBag, Briefcase, FileText, WifiOff } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { users as mockUsers, posts, shopProducts, vacancies, type User } from '@/lib/mock-data'
import { useUserSearch } from '@/hooks/use-api'
import { formatPrice, formatNumber, cn } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

// Search history (local state, not persisted)
const INITIAL_HISTORY = [
  'Москва',
  'Фотография',
  'Мария Иванова',
  'Кодекс',
  'Мерч Точки',
]

// Popular tags
const POPULAR_TAGS = [
  { tag: '#москва', count: '12.5K' },
  { tag: '#фото', count: '8.3K' },
  { tag: '#музыка', count: '6.7K' },
  { tag: '#вайб', count: '5.1K' },
  { tag: '#путешествия', count: '4.9K' },
  { tag: '#еда', count: '4.2K' },
  { tag: '#спорт', count: '3.8K' },
  { tag: '#арт', count: '3.5K' },
]

// Search result sections
interface PeopleResult {
  type: 'people'
  user: User
}

interface TagResult {
  type: 'tag'
  tag: string
  count: string
}

interface PostResult {
  type: 'post'
  id: string
  userId: string
  text: string
  timestamp: string
}

interface ProductResult {
  type: 'product'
  id: string
  title: string
  price: number
  image: string
}

interface VacancyResult {
  type: 'vacancy'
  id: string
  title: string
  company: string
  salary: string
}

type SearchResult = PeopleResult | TagResult | PostResult | ProductResult | VacancyResult

export function SearchScreen() {
  const { searchOpen, setSearchOpen, searchQuery, setSearchQuery, setUserProfileOpen, setViewingUserId, closeAllOverlays, isOnline } = useAppStore()
  const [searchHistory, setSearchHistory] = useState(INITIAL_HISTORY)
  const inputRef = useRef<HTMLInputElement>(null)

  // API search hook
  const userSearchQuery = useUserSearch(searchQuery)

  // Auto-focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setSearchQuery('')
    }
  }, [searchOpen, setSearchQuery])

  // Search results — use API data when available, fallback to local search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null

    const q = searchQuery.toLowerCase()

    // Use API search results for people if available
    const apiUsers = userSearchQuery.data?.users?.length
      ? userSearchQuery.data.users.map((u): User => ({
          id: u.id,
          name: u.name,
          username: u.username,
          avatar: u.avatar || '',
          kodexLevel: u.kodexLevel || 1,
          kodexLevelName: (u.kodexLevelName as User['kodexLevelName']) || 'Новичок',
          kodexPoints: u.kodexPoints || 0,
          badges: u.badges || [],
          followers: u.followers || 0,
          following: u.following || 0,
          bio: u.bio || '',
          isBeaconActive: u.isBeaconActive || false,
          interests: u.interests || [],
        }))
      : null

    const peopleSource = apiUsers || mockUsers
    const people = peopleSource
      .filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.username.toLowerCase().includes(q) ||
          u.bio.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map((user): PeopleResult => ({ type: 'people', user }))

    const tags = POPULAR_TAGS.filter((t) =>
      t.tag.toLowerCase().includes(q)
    ).map((t): TagResult => ({ type: 'tag', tag: t.tag, count: t.count }))

    const foundPosts = posts
      .filter((p) => p.text.toLowerCase().includes(q))
      .slice(0, 3)
      .map(
        (p): PostResult => ({
          type: 'post',
          id: p.id,
          userId: p.userId,
          text: p.text,
          timestamp: p.timestamp,
        })
      )

    const products = shopProducts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map(
        (p): ProductResult => ({
          type: 'product',
          id: p.id,
          title: p.title,
          price: p.price,
          image: p.images[0],
        })
      )

    const jobs = vacancies
      .filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.company.toLowerCase().includes(q) ||
          v.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 3)
      .map(
        (v): VacancyResult => ({
          type: 'vacancy',
          id: v.id,
          title: v.title,
          company: v.company,
          salary: v.salary,
        })
      )

    return { people, tags, posts: foundPosts, products, vacancies: jobs }
  }, [searchQuery, userSearchQuery.data])

  const hasResults =
    searchResults &&
    (searchResults.people.length > 0 ||
      searchResults.tags.length > 0 ||
      searchResults.posts.length > 0 ||
      searchResults.products.length > 0 ||
      searchResults.vacancies.length > 0)

  const openUserProfile = (userId: string) => {
    closeAllOverlays()
    setViewingUserId(userId)
    setUserProfileOpen(true)
  }

  const handleQuerySubmit = (query: string) => {
    if (!query.trim()) return
    setSearchHistory((prev) => {
      const filtered = prev.filter((h) => h !== query)
      return [query, ...filtered].slice(0, 10)
    })
  }

  const deleteHistoryItem = (item: string) => {
    setSearchHistory((prev) => prev.filter((h) => h !== item))
  }

  const clearHistory = () => {
    setSearchHistory([])
  }

  // Highlight matching text
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text
    const idx = text.toLowerCase().indexOf(query.toLowerCase())
    if (idx === -1) return text
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-primary font-semibold bg-primary/10 px-0.5 rounded">
          {text.slice(idx, idx + query.length)}
        </span>
        {text.slice(idx + query.length)}
      </>
    )
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-background flex flex-col"
        >
          {/* Search Header */}
          <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Поиск в Точке..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleQuerySubmit(searchQuery)
                }}
                className="w-full h-[44px] pl-10 pr-9 rounded-xl bg-muted/50 border-0 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="size-4 text-muted-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={() => setSearchOpen(false)}
              className="text-primary text-sm font-medium px-2 py-1 hover:bg-accent rounded-lg transition-colors"
            >
              Отмена
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Offline search label */}
            {!isOnline && (
              <div className="flex items-center gap-1.5 px-4 py-2 bg-muted/50 text-xs text-muted-foreground border-b border-border">
                <WifiOff className="size-3" />
                <span>Поиск по кэшированным данным</span>
              </div>
            )}
            {!searchQuery.trim() ? (
              /* Default State: History + Popular */
              <div className="p-4">
                {/* Search History */}
                {searchHistory.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-sm text-muted-foreground">
                        История поиска
                      </h3>
                      <button
                        onClick={clearHistory}
                        className="text-xs text-primary hover:underline"
                      >
                        Очистить
                      </button>
                    </div>
                    <div className="space-y-0.5">
                      {searchHistory.map((item, idx) => (
                        <motion.div
                          key={`history-${idx}-${item}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          onClick={() => setSearchQuery(item)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => { if (e.key === 'Enter') setSearchQuery(item) }}
                          className="w-full flex items-center gap-3 py-2.5 px-1 hover:bg-accent/50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Clock className="size-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm flex-1 text-left">
                            {item}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteHistoryItem(item)
                            }}
                            className="p-1 rounded-full hover:bg-muted transition-colors"
                          >
                            <X className="size-3.5 text-muted-foreground" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Tags */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="size-4 text-primary" />
                    <h3 className="font-semibold text-sm text-muted-foreground">
                      Популярные запросы
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_TAGS.map((item, idx) => (
                      <motion.button
                        key={`populartag-${idx}-${item.tag}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.04 }}
                        onClick={() => setSearchQuery(item.tag.slice(1))}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 hover:bg-muted text-sm transition-colors"
                      >
                        <Hash className="size-3 text-primary" />
                        <span>{item.tag.slice(1)}</span>
                        <span className="text-xs text-muted-foreground">
                          {item.count}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            ) : hasResults && searchResults ? (
              /* Active Search Results */
              <div className="p-4 space-y-6">
                {/* People Section */}
                {searchResults.people.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="size-4 text-primary" />
                      <h3 className="font-semibold text-sm">Люди</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5">
                        {searchResults.people.length}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      {searchResults.people.map((result, idx) => (
                        <motion.div
                          key={`search-user-${result.user.id}-${idx}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3 p-2 hover:bg-accent/50 rounded-lg transition-colors cursor-pointer"
                          onClick={() => openUserProfile(result.user.id)}
                        >
                          <Avatar className="size-10">
                            <AvatarImage
                              src={result.user.avatar}
                              alt={result.user.name}
                            />
                            <AvatarFallback className="text-xs">
                              {result.user.name.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold">
                              {highlightMatch(result.user.name, searchQuery)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              @{result.user.username} ·{' '}
                              {formatNumber(result.user.followers)} подписчиков
                            </p>
                          </div>
                          <Button size="sm" variant="outline" className="text-xs h-7" onClick={(e) => e.stopPropagation()}>
                            Подписаться
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags Section */}
                {searchResults.tags.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Hash className="size-4 text-primary" />
                      <h3 className="font-semibold text-sm">Теги</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5">
                        {searchResults.tags.length}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {searchResults.tags.map((result, idx) => (
                        <motion.button
                          key={`search-tagresult-${result.tag}-${idx}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                        >
                          <Hash className="size-3.5" />
                          {result.tag.slice(1)}
                          <span className="text-[10px] text-primary/60">
                            {result.count}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Posts Section */}
                {searchResults.posts.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="size-4 text-primary" />
                      <h3 className="font-semibold text-sm">Посты</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5">
                        {searchResults.posts.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {searchResults.posts.map((result, idx) => {
                        const author = mockUsers.find(
                          (u) => u.id === result.userId
                        )
                        return (
                          <motion.div
                            key={`search-post-${result.id}`}                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                          >
                            {author && (
                              <div className="flex items-center gap-2 mb-1.5">
                                <Avatar className="size-5">
                                  <AvatarImage
                                    src={author.avatar}
                                    alt={author.name}
                                  />
                                  <AvatarFallback className="text-[8px]">
                                    {author.name.slice(0, 2).toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium">
                                  {author.name}
                                </span>
                              </div>
                            )}
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {highlightMatch(
                                result.text.length > 120
                                  ? result.text.slice(0, 120) + '...'
                                  : result.text,
                                searchQuery
                              )}
                            </p>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Products Section */}
                {searchResults.products.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <ShoppingBag className="size-4 text-primary" />
                      <h3 className="font-semibold text-sm">Товары</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5">
                        {searchResults.products.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {searchResults.products.map((result, idx) => (
                        <motion.div
                          key={`search-product-${result.id}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3 p-2 hover:bg-accent/50 rounded-lg transition-colors"
                        >
                          <img
                            src={result.image}
                            alt={result.title}
                            className="size-12 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium line-clamp-1">
                              {highlightMatch(result.title, searchQuery)}
                            </p>
                            <p className="text-sm font-bold text-primary">
                              {formatPrice(result.price)}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Vacancies Section */}
                {searchResults.vacancies.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="size-4 text-primary" />
                      <h3 className="font-semibold text-sm">Вакансии</h3>
                      <Badge variant="secondary" className="text-[10px] px-1.5">
                        {searchResults.vacancies.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {searchResults.vacancies.map((result, idx) => (
                        <motion.div
                          key={`search-vacancy-${result.id}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <p className="text-sm font-semibold">
                            {highlightMatch(result.title, searchQuery)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {result.company}
                          </p>
                          <p className="text-sm font-medium text-primary mt-1">
                            {result.salary}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : searchQuery.trim() ? (
              /* No Results */
              <div className="text-center py-16 px-4">
                <Search className="size-12 mx-auto text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground font-medium">
                  Ничего не найдено
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Попробуйте изменить запрос
                </p>
              </div>
            ) : null}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
