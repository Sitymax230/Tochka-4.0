'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingCart, X, Plus, Minus, Star, ChevronLeft, Heart } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { shopProducts, users, type ShopProduct } from '@/lib/mock-data'
import { formatPrice, cn } from '@/lib/utils-tochka'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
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

// Cart item interface
interface CartItem {
  product: ShopProduct
  quantity: number
}

// Product Card Component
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

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className="bg-card rounded-xl border border-border overflow-hidden shadow-sm"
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
        {product.pricePoints > 0 && (
          <Badge className="absolute top-2 left-2 text-[10px] bg-primary/90 text-white border-0">
            {product.pricePoints} очков
          </Badge>
        )}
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

        {/* Add to Cart Button */}
        <Button
          size="sm"
          className="w-full h-8 text-xs gap-1.5"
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

// Product Detail Component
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
          className="w-full h-12 text-base font-semibold"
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

// Cart Sheet Component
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
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
  const totalPoints = cart.reduce(
    (sum, item) => sum + item.product.pricePoints * item.quantity,
    0
  )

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
                cart.map((item) => {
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
                })
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-border">
                <div className="flex items-baseline justify-between mb-3">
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
                  className="w-full h-12 text-base font-semibold"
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

export function ShopScreen() {
  const { shopOpen, setShopOpen } = useAppStore()
  const [activeCategory, setActiveCategory] = useState('all')
  const [shopTab, setShopTab] = useState<'goods' | 'services'>('goods')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null)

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

          {/* Product Grid */}
          <div className="p-4 overflow-y-auto" style={{ paddingBottom: 80 }}>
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
