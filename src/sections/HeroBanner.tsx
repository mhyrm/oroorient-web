import { Button } from '@/components/ui/button'
import { ArrowRight, Truck, Shield, RotateCcw } from 'lucide-react'

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-blue-500 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-purple-500 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-sm">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Yaz İndirimleri Başladı
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Kaliteli Ürünler,{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Uygun Fiyatlar
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-lg">
              Binlerce ürün arasından seçim yapın, kapınıza kadar teslim edelim. Hızlı kargo, güvenli ödeme, kolay iade.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="gap-2">
                Alışverişe Başla <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                İndirimleri Keşfet
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-blue-400" />
                <span>Ücretsiz Kargo</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-400" />
                <span>Güvenli Ödeme</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-purple-400" />
                <span>30 Gün İade</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=80"
                alt="Alışveriş"
                className="rounded-xl object-cover w-full h-[400px]"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/95 p-4 text-slate-900 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bu Haftanın Fırsatı</p>
                    <p className="text-lg font-bold">Elektronikte %30'a Varan İndirim</p>
                  </div>
                  <Button size="sm">İncele</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
