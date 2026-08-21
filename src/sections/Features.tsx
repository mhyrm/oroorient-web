import { Truck, ShieldCheck, RotateCcw, Headset, CreditCard, Gift } from 'lucide-react'

const features = [
  {
    icon: Truck,
    title: 'Hızlı Teslimat',
    description: 'Siparişleriniz 1-3 iş günü içinde kapınızda.',
  },
  {
    icon: ShieldCheck,
    title: 'Güvenli Alışveriş',
    description: '256-bit SSL şifreleme ile güvende alışveriş yapın.',
  },
  {
    icon: RotateCcw,
    title: 'Kolay İade',
    description: '30 gün içinde koşulsuz iade garantisi.',
  },
  {
    icon: Headset,
    title: '7/24 Destek',
    description: 'Uzman destek ekibimiz her zaman yanınızda.',
  },
  {
    icon: CreditCard,
    title: 'Taksitli Ödeme',
    description: 'Tüm kredi kartlarına 12 taksit imkanı.',
  },
  {
    icon: Gift,
    title: 'Özel Kampanyalar',
    description: 'Düzenli indirimler ve sadakat programı.',
  },
]

export default function Features() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Neden OroOrient?</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Müşteri memnuniyeti bizim için her şeyden önce gelir. Size en iyi alışveriş deneyimini sunmak için çalışıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-xl border bg-card p-6 transition-colors hover:bg-accent/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
