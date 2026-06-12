'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingCart, X, Plus, Minus, Star, ChevronLeft, Heart, Zap, Timer, Gift, Truck, Lock } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { shopProducts as mockShopProducts, users, type ShopProduct } from '@/lib/mock-data'
import { useProducts } from '@/hooks/use-api'
import { formatPrice, cn } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

// Categories with icons
const categories = [
  { id: 'all', label: 'Все', icon: '✨' },
  { id: 'творчество', label: 'Творчество', icon: '🎨' },
  { id: 'техника', label: 'Техника', icon: '💻' },
  { id: 'одежда', label: 'Одежда', icon: '👗' },
  { id: 'дом', label: 'Дом', icon: '🏠' },
  { id: 'еда', label: 'Еда', icon: '🍕' },
  { id: 'обучение', label: 'Обучение', icon: '📚' },
  { id: 'игры', label: 'Игры', icon: '🎮' },
  { id: 'услуги', label: 'Услуги', icon: '💇' },
  { id: 'мерч', label: 'Мерч', icon: '👕' },
  { id: 'цифровой', label: 'Цифровой', icon: '💾' },
  { id: 'музыка', label: 'Музыка', icon: '🎵' },
]

// Flash deals mock data
const FLASH_DEALS = [
  { id: 'fd1', title: 'Мерч Точки Худи', originalPrice: 4990, salePrice: 2990, gradient: 'from-rose-500 to-pink-600', hoursLeft: 2, minutesLeft: 34 },
  { id: 'fd2', title: 'Наушники Pro', originalPrice: 8990, salePrice: 5990, gradient: 'from-violet-500 to-purple-600', hoursLeft: 5, minutesLeft: 12 },
  { id: 'fd3', title: 'Арт-принт "Москва"', originalPrice: 2500, salePrice: 1490, gradient: 'from-amber-500 to-orange-600', hoursLeft: 1, minutesLeft: 45 },
]

// Cart item interface
interface CartItem {
  product: ShopProduct
  quantity: number
}

// ============================================
// Flash Deal Card
// ============================================

function FlashDealCard({ deal }: { deal: typeof FLASH_DEALS[0] }) {
  const [timeLeft, setTimeLeft] = useState({
    hours: deal.hoursLeft,
    minutes: deal.minutesLeft,
    seconds: 59,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
        }
        if (minutes < 0) {
          minutes = 59
          hours--
        }
        if (hours < 0) {
          return { hours: 0, minutes: 0, seconds: 0 }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = (n: number) => n.toString().padStart(2, '0')

  const discount = Math.round(((deal.originalPrice - deal.salePrice) / deal.originalPrice) * 100)

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="shrink-0 w-[200px] rounded-2xl overflow-hidden shadow-md"
    >
      <div className={cn('bg-gradient-to-br p-4 relative', deal.gradient)}>
        {/* Pulsing badge */}
        <div className="absolute top-2 right-2">
          <span className="text-[9px] font-black text-white bg-white/25 backdrop-blur-sm px-2 py-0.5 rounded-full animate-pulse">
            ⚡ ГОРЯТ
          </span>
        </div>

        {/* Product name */}
        <h3 className="text-white font-bold text-sm mb-1 mt-4 drop-shadow-sm">
          {deal.title}
        </h3>

        {/* Prices */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-white/60 text-xs line-through">
            {formatPrice(deal.originalPrice)}
          </span>
          <span className="text-white font-bold text-base">
            {formatPrice(deal.salePrice)}
          </span>
        </div>

        {/* Discount badge */}
        <Badge className="bg-white/20 text-white border-0 text-[10px] mb-3 hover:bg-white/30">
          -{discount}%
        </Badge>

        {/* Countdown timer */}
        <div className="flex items-center gap-1">
          <Timer className="size-3 text-white/70" />
          <div className="flex items-center gap-0.5">
            <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-mono font-bold px-1.5 py-0.5 rounded">
              {pad(timeLeft.hours)}
            </span>
            <span className="text-white/60 text-[11px]">:</span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-mono font-bold px-1.5 py-0.5 rounded">
              {pad(timeLeft.minutes)}
            </span>
            <span className="text-white/60 text-[11px]">:</span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-mono font-bold px-1.5 py-0.5 rounded">
              {pad(timeLeft.seconds)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// Product Card Component (Enhanced)
// ============================================

function ProductCard({
  product,
  onAddToCart,
  onClick,
}: {
  product: ShopProduct
  onAddToCart: (product: ShopProduct) => void
  onClick: (product: ShopProduct) => void
}) {
  const seller = users.find((u) => u.id === product.seller)
  const [isFavorited, setIsFavorited] = useState(false)
  const isNew = product.reviewsCount < 10

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className="bg-card rounded-xl border border-border overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200"
    >
      {/* Product Image */}
      <button
        onClick={() => onClick(product)}
        className="w-full h-[150px] relative overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {/* Sale / Points badge */}
        {product.pricePoints > 0 && (
          <Badge className="absolute top-2 left-2 text-[10px] bg-gradient-to-r from-primary to-primary/80 text-white border-0 shadow-sm">
            {product.pricePoints} очков
          </Badge>
        )}
        {/* NEW badge */}
        {isNew && (
          <Badge className="absolute top-2 right-10 text-[9px] bg-emerald-500 text-white border-0 shadow-sm font-bold">
            NEW
          </Badge>
        )}
        {/* Heart/Favorite button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorited(!isFavorited)
          }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition-colors"
          whileTap={{ scale: 0.8 }}
        >
          <Heart
            className={cn(
              'size-3.5 transition-colors',
              isFavorited ? 'fill-red-500 text-red-500' : 'text-white'
            )}
          />
        </motion.button>
      </button>

      {/* Product Info */}
      <div className="p-3">
        <button
          onClick={() => onClick(product)}
          className="text-left w-full"
        >
          <h3 className="font-semibold text-sm line-clamp-2 leading-tight mb-1">
            {product.title}
          </h3>
        </button>

        {seller && (
          <p className="text-xs text-muted-foreground mb-1.5 truncate">
            {seller.name}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Star className="size-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">
            ({product.reviewsCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="font-bold text-sm text-foreground">
            {formatPrice(product.price)}
          </span>
          {product.pricePoints > 0 && (
            <span className="text-xs text-primary font-medium">
              или {product.pricePoints} очков
            </span>
          )}
        </div>

        {/* Add to Cart Button - gradient background */}
        <Button
          size="sm"
          className="w-full h-8 text-xs gap-1.5 bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary/75 shadow-sm"
          onClick={(e) => {
            e.stopPropagation()
            onAddToCart(product)
          }}
        >
          <ShoppingCart className="size-3" />
          В корзину
        </Button>
      </div>
    </motion.div>
  )
}

// ============================================
// Product Detail Component
// ============================================

function ProductDetail({
  product,
  onClose,
  onAddToCart,
}: {
  product: ShopProduct
  onClose: () => void
  onAddToCart: (product: ShopProduct) => void
}) {
  const seller = users.find((u) => u.id === product.seller)
  const [currentImage, setCurrentImage] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="fixed inset-0 z-50 bg-background flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-border">
        <button
          onClick={onClose}
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="size-5" />
          <span className="text-sm">Назад</span>
        </button>
        <button className="p-2 rounded-full hover:bg-accent transition-colors">
          <Heart className="size-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Image Gallery */}
        <div className="relative aspect-square bg-muted">
          <img
            src={product.images[currentImage]}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
              {product.images.map((_, idx) => (
                <button
                  key={`img-dot-${product.id}-${idx}`}
                  onClick={() => setCurrentImage(idx)}
                  className={cn(
                    'size-2 rounded-full transition-all',
                    idx === currentImage ? 'bg-primary w-6' : 'bg-white/50'
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          {/* Seller */}
          {seller && (
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
              <Avatar className="size-8">
                <AvatarImage src={seller.avatar} alt={seller.name} />
                <AvatarFallback className="text-xs">
                  {seller.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{seller.name}</p>
                <p className="text-xs text-muted-foreground">@{seller.username}</p>
              </div>
            </div>
          )}

          {/* Title */}
          <h1 className="text-lg font-bold mb-2">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={`rating-star-${star}`}
                  className={cn(
                    'size-4',
                    star <= Math.round(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-muted-foreground/30'
                  )}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviewsCount} отзывов)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.pricePoints > 0 && (
              <Badge variant="secondary" className="text-xs">
                или {product.pricePoints} очков
              </Badge>
            )}
          </div>

          {/* Description */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-1.5">Описание</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Characteristics */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-1.5">Характеристики</h3>
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Категория</span>
                <span className="font-medium capitalize">{product.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Рейтинг</span>
                <span className="font-medium">{product.rating}/5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Отзывы</span>
                <span className="font-medium">{product.reviewsCount}</span>
              </div>
            </div>
          </div>

          {/* Reviews Preview */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2">Отзывы</h3>
            <div className="space-y-2">
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Avatar className="size-6">
                    <AvatarFallback className="text-[10px]">АП</AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium">Алексей П.</span>
                  <div className="flex gap-0.5 ml-auto">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={`review1-star-${s}`} className="size-2.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Отличный товар! Качество на высоте, рекомендую всем.
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Avatar className="size-6">
                    <AvatarFallback className="text-[10px]">МИ</AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium">Мария И.</span>
                  <div className="flex gap-0.5 ml-auto">
                    {[1, 2, 3, 4].map((s) => (
                      <Star key={`review2-star-${s}`} className="size-2.5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <Star className="size-2.5 text-muted-foreground/30" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Быстрая доставка, всё соответствует описанию.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-4 border-t border-border bg-background">
        <Button
          className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary/75"
          onClick={() => {
            onAddToCart(product)
            onClose()
          }}
        >
          Добавить в корзину за {formatPrice(product.price)}
        </Button>
      </div>
    </motion.div>
  )
}

// ============================================
// Cart Sheet Component (Enhanced)
// ============================================

function CartSheet({
  open,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}: {
  open: boolean
  onClose: () => void
  cart: CartItem[]
  onUpdateQuantity: (productId: string, delta: number) => void
  onRemoveItem: (productId: string) => void
}) {
  const [promoCode, setPromoCode] = useState('')
  const [payWithPoints, setPayWithPoints] = useState(false)

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const totalPoints = cart.reduce(
    (sum, item) => sum + item.product.pricePoints * item.quantity,
    0
  )

  // Recommended products (pick 3 that aren't in the cart)
  const cartIds = new Set(cart.map((i) => i.product.id))
  const recommendedProducts = mockShopProducts.filter((p) => !cartIds.has(p.id)).slice(0, 3)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 bg-background rounded-t-2xl max-h-[85vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h2 className="font-bold text-lg">Корзина</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-accent transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="size-12 mx-auto text-muted-foreground/30 mb-3" />
                  <p className="text-muted-foreground">Корзина пуста</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Добавьте товары из каталога
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((item) => {
                    const seller = users.find((u) => u.id === item.product.seller)
                    return (
                      <div
                        key={item.product.id}
                        className="flex gap-3 bg-muted/30 rounded-xl p-3"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="size-16 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium line-clamp-1">
                            {item.product.title}
                          </h4>
                          {seller && (
                            <p className="text-xs text-muted-foreground">
                              {seller.name}
                            </p>
                          )}
                          <p className="text-sm font-bold mt-1">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, 1)
                            }
                            className="size-7 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                          >
                            <Plus className="size-3.5" />
                          </button>
                          <span className="text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => {
                              if (item.quantity <= 1) {
                                onRemoveItem(item.product.id)
                              } else {
                                onUpdateQuantity(item.product.id, -1)
                              }
                            }}
                            className="size-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center hover:bg-muted/80 transition-colors"
                          >
                            <Minus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    )
                  })}

                  {/* Delivery estimate */}
                  <div className="flex items-center gap-2 px-1 py-2 text-sm text-muted-foreground">
                    <Truck className="size-4" />
                    <span>Доставка: 2-3 дня</span>
                  </div>

                  {/* Recommended Products */}
                  {recommendedProducts.length > 0 && (
                    <div className="pt-2">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Рекомендуемые товары
                      </h4>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar">
                        {recommendedProducts.map((product) => (
                          <div
                            key={product.id}
                            className="shrink-0 w-[80px] rounded-lg overflow-hidden border border-border"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              className="w-full h-16 object-cover"
                            />
                            <div className="p-1.5">
                              <p className="text-[10px] font-medium line-clamp-1">
                                {product.title}
                              </p>
                              <p className="text-[10px] font-bold text-primary">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-border space-y-3">
                {/* Promo Code Input */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Gift className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                    <Input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Промокод"
                      className="pl-9 h-9 text-xs rounded-lg bg-muted/50 border-0"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs"
                    onClick={() => {
                      if (promoCode.trim()) {
                        toast.success('Промокод применён!', {
                          description: promoCode,
                        })
                      }
                    }}
                  >
                    Применить
                  </Button>
                </div>

                {/* Pay with Points Toggle */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <Zap className="size-4 text-amber-500" />
                    <span className="text-sm font-medium">Оплатить очками</span>
                  </div>
                  <button
                    onClick={() => setPayWithPoints(!payWithPoints)}
                    className={cn(
                      'relative w-11 h-6 rounded-full transition-colors duration-200',
                      payWithPoints ? 'bg-primary' : 'bg-muted'
                    )}
                  >
                    <motion.span
                      className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: payWithPoints ? 20 : 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Итого:</span>
                  <div className="text-right">
                    <span className="text-xl font-bold">
                      {formatPrice(total)}
                    </span>
                    {totalPoints > 0 && (
                      <p className="text-xs text-primary">
                        или {totalPoints} очков
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary/75"
                  onClick={() => {
                    toast.success('Заказ оформлен!', {
                      description: `Товаров: ${cart.reduce((s, i) => s + i.quantity, 0)} на сумму ${formatPrice(total)}`,
                    })
                    onClose()
                  }}
                >
                  Оформить заказ
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ============================================
// Main Shop Screen
// ============================================

export function ShopScreen() {
  const { shopOpen, setShopOpen, isMinor } = useAppStore()
  const [activeCategory, setActiveCategory] = useState('all')
  const [shopTab, setShopTab] = useState<'goods' | 'services'>('goods')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null)

  // Fetch products from API, fallback to mock
  const productsQuery = useProducts(1, activeCategory !== 'all' ? activeCategory : undefined)
  const shopProducts: ShopProduct[] = productsQuery.data?.products?.length
    ? productsQuery.data.products.map((p): ShopProduct => ({
        id: p.id,
        title: p.title,
        description: p.description || '',
        price: p.price,
        pricePoints: p.price,
        images: p.images ? p.images.split(',').filter(Boolean) : ['/placeholder.svg'],
        category: p.category || 'другое',
        seller: p.seller?.name || 'Продавец',
        rating: p.rating || 4.5,
        reviewCount: p.reviewCount || 0,
        inStock: p.inStock !== false,
        isAdultContent: false,
        tags: [],
      }))
    : mockShopProducts

  // Filter products by category and search
  const filteredProducts = shopProducts.filter((p) => {
    const matchesCategory =
      activeCategory === 'all' || p.category === activeCategory
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Cart operations
  const addToCart = useCallback((product: ShopProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    toast.success('Добавлено в корзину', {
      description: product.title,
    })
  }, [])

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter((item) => item.quantity > 0)
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <AnimatePresence>
        {shopOpen && (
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
                onClick={() => setShopOpen(false)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="size-5" />
              </button>
              <h1 className="font-bold text-lg">Магазин</h1>
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-full hover:bg-accent transition-colors"
              >
                <ShoppingCart className="size-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Search Bar */}
            <div className="px-4 pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-9 rounded-xl bg-muted/50 border-0 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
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
            </div>

            {/* Toggle: Товары / Услуги */}
            {/* Minor restriction notice */}
            {isMinor && (
              <div className="mx-4 mb-3 p-3 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-2">
                <Lock className="size-4 text-destructive shrink-0" />
                <div>
                  <p className="text-xs font-medium text-destructive">Покупки недоступны</p>
                  <p className="text-[11px] text-muted-foreground">Недоступно до 18 лет</p>
                </div>
              </div>
            )}
            {/* Toggle: Товары / Услуги */}
            <div className="flex px-4 pb-3 gap-2">
              <button
                onClick={() => setShopTab('goods')}
                className={cn(
                  'flex-1 h-9 rounded-lg text-sm font-medium transition-all',
                  shopTab === 'goods'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                )}
              >
                Товары
              </button>
              <button
                onClick={() => setShopTab('services')}
                className={cn(
                  'flex-1 h-9 rounded-lg text-sm font-medium transition-all',
                  shopTab === 'services'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                )}
              >
                Услуги
              </button>
            </div>

            {/* Categories */}
            <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'flex-shrink-0 flex items-center gap-1.5 px-3 h-8 rounded-full text-xs font-medium transition-all whitespace-nowrap',
                    activeCategory === cat.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                  )}
                >
                  <span>{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="p-4 overflow-y-auto" style={{ paddingBottom: 80 }}>
            {/* Flash Deals Banner */}
            {shopTab === 'goods' && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="size-4 text-rose-500" />
                  <h2 className="text-base font-bold">Горящие предложения</h2>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {FLASH_DEALS.map((deal) => (
                    <FlashDealCard key={deal.id} deal={deal} />
                  ))}
                </div>
              </div>
            )}

            {shopTab === 'goods' ? (
              filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {filteredProducts.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <ProductCard
                        product={product}
                        onAddToCart={addToCart}
                        onClick={setSelectedProduct}
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">Товары не найдены</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Попробуйте изменить фильтры
                  </p>
                </div>
              )
            ) : (
              <div className="text-center py-16">
                <span className="text-4xl mb-3 block">💇</span>
                <p className="text-muted-foreground font-medium">Услуги скоро появятся</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Раздел услуг находится в разработке
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      </AnimatePresence>

      {/* Product Detail Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
          />
        )}
      </AnimatePresence>

      {/* Cart Sheet */}
      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
    </>
  )
}
