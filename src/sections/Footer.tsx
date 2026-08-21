import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Marka */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="OroOrient" className="h-8 w-auto" />
            </div>
            <p className="text-sm text-slate-400">
              Kaliteli ürünleri uygun fiyatlarla müşterilerimize ulaştırmak için çalışıyoruz.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Hızlı Linkler</h4>
            <ul className="space-y-2 text-sm">
              {['Ana Sayfa', 'Ürünler', 'Kampanyalar', 'Yeni Gelenler', 'İletişim'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 transition-colors hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Müşteri Hizmetleri */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Müşteri Hizmetleri</h4>
            <ul className="space-y-2 text-sm">
              {['Sipariş Takibi', 'İade Politikası', 'Sıkça Sorulan Sorular', 'Gizlilik Politikası', 'Kullanım Koşulları'].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-400 transition-colors hover:text-white">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="mb-4 font-semibold text-white">İletişim</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                <span className="text-slate-400">
                  Atatürk Mah. Cumhuriyet Cad. No:123<br />
                  Şişli / İstanbul
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="text-slate-400">0850 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="text-slate-400">destek@oroorient.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          <p>© 2026 OroOrient. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  )
}
