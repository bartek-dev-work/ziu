import { Truck, ShieldCheck, Headphones, RotateCcw } from 'lucide-react'

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Free standard shipping on all orders over $99. Express options available at checkout.',
  },
  {
    icon: ShieldCheck,
    title: 'Authentic Products',
    description: 'All products are sourced directly from manufacturers. 100% genuine guaranteed.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day hassle-free return policy. No questions asked for unopened items.',
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: 'Our team of PC enthusiasts is available 24/7 to help with your build.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="border-y border-gray-800 bg-gray-900/30 py-20" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="why-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why ByteForge?
          </h2>
          <p className="mt-3 text-gray-400">
            We make building your PC simple and stress-free
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 ring-1 ring-brand-500/20">
                  <Icon className="h-6 w-6 text-brand-400" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
