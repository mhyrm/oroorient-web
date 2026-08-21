import Header from '@/sections/Header'
import HeroBanner from '@/sections/HeroBanner'
import Categories from '@/sections/Categories'
import ProductGrid from '@/sections/ProductGrid'
import Features from '@/sections/Features'
import Footer from '@/sections/Footer'
import CartDrawer from '@/sections/CartDrawer'
import { categories, products } from '@/data/products'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroBanner />
        <Categories categories={categories} />
        <ProductGrid
          products={products}
          title="Öne Çıkan Ürünler"
          subtitle="Bu hafta en çok ilgi gören ürünler"
        />
        <Features />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
