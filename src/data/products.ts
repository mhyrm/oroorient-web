export interface Product {
  id: number
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  badge?: string
}

export const categories = [
  { id: 'elektronik', name: 'Elektronik', icon: 'Headphones' },
  { id: 'moda', name: 'Moda', icon: 'Shirt' },
  { id: 'ev-yasam', name: 'Ev & Yaşam', icon: 'Sofa' },
  { id: 'spor', name: 'Spor', icon: 'Dumbbell' },
  { id: 'kozmetik', name: 'Kozmetik', icon: 'Sparkles' },
  { id: 'kitap', name: 'Kitap & Hobi', icon: 'BookOpen' },
]

export const products: Product[] = [
  {
    id: 1,
    name: 'Kablosuz Bluetooth Kulaklık Pro',
    category: 'elektronik',
    price: 1299,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
    rating: 4.8,
    reviews: 234,
    badge: 'En Çok Satan',
  },
  {
    id: 2,
    name: 'Akıllı Saat Series 5',
    category: 'elektronik',
    price: 3499,
    originalPrice: 4299,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
    rating: 4.6,
    reviews: 189,
    badge: 'İndirim',
  },
  {
    id: 3,
    name: 'Premium Deri Ceket',
    category: 'moda',
    price: 2890,
    image: 'https://images.unsplash.com/photo-1551028919-ac76c9028d1e?w=500&auto=format&fit=crop&q=60',
    rating: 4.7,
    reviews: 56,
  },
  {
    id: 4,
    name: 'Koşu Ayakkabısı Ultra',
    category: 'spor',
    price: 1899,
    originalPrice: 2199,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
    rating: 4.9,
    reviews: 412,
    badge: 'Yeni',
  },
  {
    id: 5,
    name: 'Minimalist Masa Lambası',
    category: 'ev-yasam',
    price: 459,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=60',
    rating: 4.5,
    reviews: 78,
  },
  {
    id: 6,
    name: 'Organik Cilt Bakım Seti',
    category: 'kozmetik',
    price: 799,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&auto=format&fit=crop&q=60',
    rating: 4.7,
    reviews: 145,
    badge: 'İndirim',
  },
  {
    id: 7,
    name: 'Profesyonel Yoga Matı',
    category: 'spor',
    price: 349,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&auto=format&fit=crop&q=60',
    rating: 4.4,
    reviews: 203,
  },
  {
    id: 8,
    name: 'Vintage Kitap Koleksiyonu',
    category: 'kitap',
    price: 599,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=60',
    rating: 4.8,
    reviews: 67,
    badge: 'Sınırlı Stok',
  },
]
