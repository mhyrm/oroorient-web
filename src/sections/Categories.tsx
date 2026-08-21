import { Headphones, Shirt, Sofa, Dumbbell, Sparkles, BookOpen, ArrowRight } from 'lucide-react'
import type { ComponentType } from 'react'

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Headphones,
  Shirt,
  Sofa,
  Dumbbell,
  Sparkles,
  BookOpen,
}

interface CategoriesProps {
  categories: { id: string; name: string; icon: string }[]
}

export default function Categories({ categories }: CategoriesProps) {
  return (
    <section id="categories" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Kategoriler</h2>
            <p className="mt-1 text-muted-foreground">İhtiyacınız olan her şey bir tık uzağınızda</p>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            Tümünü Gör <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Shirt
            return (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-primary/20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">{cat.name}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
