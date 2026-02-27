import { Star, ShoppingCart } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'AMD Ryzen 9 9950X',
    category: 'Processor',
    price: 649.99,
    originalPrice: 749.99,
    rating: 4.9,
    reviews: 284,
    badge: 'Best Seller',
    image: '🔲',
  },
  {
    id: 2,
    name: 'NVIDIA RTX 5090 FE',
    category: 'Graphics Card',
    price: 1999.99,
    rating: 4.8,
    reviews: 152,
    badge: 'New',
    image: '🎮',
  },
  {
    id: 3,
    name: 'Corsair DDR5 64GB Kit',
    category: 'Memory',
    price: 189.99,
    originalPrice: 229.99,
    rating: 4.7,
    reviews: 423,
    badge: 'Sale',
    image: '💾',
  },
  {
    id: 4,
    name: 'Samsung 990 EVO 4TB',
    category: 'Storage',
    price: 299.99,
    rating: 4.9,
    reviews: 567,
    image: '💿',
  },
  {
    id: 5,
    name: 'ASUS ROG Crosshair X870E',
    category: 'Motherboard',
    price: 499.99,
    rating: 4.6,
    reviews: 98,
    badge: 'Popular',
    image: '🖥️',
  },
  {
    id: 6,
    name: 'Corsair RM1000x PSU',
    category: 'Power Supply',
    price: 189.99,
    originalPrice: 209.99,
    rating: 4.8,
    reviews: 312,
    image: '⚡',
  },
]

const badgeColors = {
  'Best Seller': 'bg-amber-500/20 text-amber-300',
  New: 'bg-green-500/20 text-green-300',
  Sale: 'bg-red-500/20 text-red-300',
  Popular: 'bg-brand-500/20 text-brand-300',
}

function StarRating({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex" role="img" aria-label={`${rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${i < Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-xs text-gray-500">({reviews})</span>
    </div>
  )
}

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-20" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 id="products-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 text-gray-400">
              Hand-picked components for your next build
            </p>
          </div>
          <a
            href="#products"
            className="hidden text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 sm:block"
          >
            View all &rarr;
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group rounded-2xl border border-gray-800 bg-gray-900/50 transition-all hover:border-gray-700 hover:shadow-xl hover:shadow-brand-500/5"
            >
              <div className="relative flex h-48 items-center justify-center rounded-t-2xl bg-gray-800/30">
                <span className="text-5xl" aria-hidden="true" role="presentation">
                  {product.image}
                </span>
                {product.badge && (
                  <span
                    className={`absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeColors[product.badge] || ''}`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  {product.category}
                </p>
                <h3 className="mt-1 font-semibold text-white group-hover:text-brand-300 transition-colors">
                  {product.name}
                </h3>

                <StarRating rating={product.rating} reviews={product.reviews} />

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-white">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
                    className="rounded-lg bg-brand-600 p-2 text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25"
                  >
                    <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
