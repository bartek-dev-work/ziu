import { Cpu, MemoryStick, HardDrive, Monitor, Keyboard, Fan } from 'lucide-react'

const categories = [
  { name: 'Processors', icon: Cpu, count: 48, color: 'from-blue-500/20 to-blue-600/5' },
  { name: 'Graphics Cards', icon: Monitor, count: 36, color: 'from-purple-500/20 to-purple-600/5' },
  { name: 'Memory', icon: MemoryStick, count: 64, color: 'from-green-500/20 to-green-600/5' },
  { name: 'Storage', icon: HardDrive, count: 52, color: 'from-orange-500/20 to-orange-600/5' },
  { name: 'Peripherals', icon: Keyboard, count: 89, color: 'from-pink-500/20 to-pink-600/5' },
  { name: 'Cooling', icon: Fan, count: 31, color: 'from-cyan-500/20 to-cyan-600/5' },
]

export default function Categories() {
  return (
    <section id="categories" className="py-20" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="categories-heading" className="text-3xl font-bold tracking-tight text-gray-700 sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-3 text-gray-800">
            Find exactly what you need for your build
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <a
                key={cat.name}
                href={`#${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`group relative overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br ${cat.color} p-6 transition-all hover:border-gray-600 hover:shadow-lg hover:shadow-brand-500/5`}
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-gray-800/50 p-3">
                    <Icon className="h-6 w-6 text-gray-700" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-700">{cat.name}</h3>
                    <p className="text-sm text-gray-800">{cat.count} products</p>
                  </div>
                </div>
                <span
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 transition-transform group-hover:translate-x-1 group-hover:text-gray-400"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
