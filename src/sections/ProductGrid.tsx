import { ShoppingCart, Star, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/data/products'

interface ProductGridProps {
  products: Product[]
  title?: string
  subtitle?: string
}

export default function ProductGrid({ products, title = 'Öne Çıkan Ürünler', subtitle }: ProductGridProps) {
  const { addItem } = useCart()

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <section id="products" className="py-12 md:py-16 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                {product.badge && (
                  <Badge className="absolute left-3 top-3 bg-slate-900 text-white hover:bg-slate-900">
                    {product.badge}
                  </Badge>
                )}
                <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500">
                  <Heart className="h-4 w-4" />
                </button>
              </div>
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews} değerlendirme)</span>
                </div>
                <h3 className="text-sm font-medium line-clamp-2 mb-2">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold">{product.price.toLocaleString('tr-TR')} ₺</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice.toLocaleString('tr-TR')} ₺
                    </span>
                  )}
                </div>
                <Button
                  className="w-full gap-2"
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="h-4 w-4" /> Sepete Ekle
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
