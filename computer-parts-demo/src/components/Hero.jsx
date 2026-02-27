import { ArrowRight, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="hero-heading"
    >
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-purple-600/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300">
            <Zap className="h-4 w-4" aria-hidden="true" />
            New RTX 5090 Now Available
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Build Your Dream
            <span className="mt-2 block bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
              PC Setup
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            Premium components from top brands. Whether you're a gamer, creator,
            or professional — find everything you need to build the ultimate machine.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-500 hover:shadow-brand-500/30 focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-gray-950"
            >
              Shop Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 transition-all hover:border-gray-500 hover:text-white"
            >
              Browse Categories
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
              Free Shipping over $99
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
              30-Day Returns
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
              2-Year Warranty
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
