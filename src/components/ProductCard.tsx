import { Link } from 'react-router-dom'
import type { Product } from '../data/types'
import { naira, priceRange } from '../lib/format'
import { ProductImage } from './ProductImage'

export function ProductCard({ product, to }: { product: Product; to: string }) {
  const { min, varies } = priceRange(product)
  return (
    <Link
      to={to}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-night-800 transition-colors hover:border-gold-400/60"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-night-700">
        <ProductImage
          src={product.image}
          art={product.art}
          alt={product.name}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
              product.tag === 'Few left' ? 'bg-hotpink-500 text-white' : 'gold-bg text-night-950'
            }`}
          >
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-base font-semibold leading-snug">{product.name}</h3>
        <p className="text-sm text-white/60">{product.category}</p>
        <p className="mt-auto pt-3 font-display text-lg font-bold text-gold-300">
          {varies && <span className="mr-1 text-sm font-medium text-white/60">From</span>}
          {naira(min)}
        </p>
      </div>
    </Link>
  )
}
