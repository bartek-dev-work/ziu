import { Mail } from 'lucide-react'

export default function Newsletter() {
  return (
    <section className="py-20" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-br from-brand-950 to-gray-900 px-6 py-16 sm:px-16">
          {/* Decorative element */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-xl text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600/20">
              <Mail className="h-6 w-6 text-brand-400" aria-hidden="true" />
            </div>
            <h2 id="newsletter-heading" className="text-2xl font-bold sm:text-3xl">
              Get the Latest Deals
            </h2>
            <p className="mt-3 text-gray-400">
              Subscribe to our newsletter for exclusive offers, new arrivals, and build guides.
            </p>

            <form
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter signup"
            >
              <label htmlFor="email-input" className="sr-only">
                Email address
              </label>
              <input
                id="email-input"
                type="email"
                required
                placeholder="Enter your email"
                autoComplete="email"
                className="flex-1 rounded-xl border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-xs text-gray-500">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
