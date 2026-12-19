import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Product } from '../data/types'
import { priceRange } from '../lib/format'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'

interface Props {
  path: string // e.g. "/wears"
  products: Product[]
  categories: string[]
  showGender?: boolean
}

export function Catalogue({ path, products, categories, showGender }: Props) {
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState('All')
  const [gender, setGender] = useState('All')
  const [sort, setSort] = useState<'featured' | 'low' | 'high'>('featured')

  const open = products.find((p) => p.slug === params.get('item'))

  const list = useMemo(() => {
    let out = products.filter(
      (p) => (category === 'All' || p.category === category) && (gender === 'All' || p.gender === gender || p.gender === 'Unisex'),
    )
    if (sort === 'low') out = [...out].sort((a, b) => priceRange(a).min - priceRange(b).min)
    if (sort === 'high') out = [...out].sort((a, b) => priceRange(b).min - priceRange(a).min)
    return out
  }, [products, category, gender, sort])

  return (
    <div>
      <div className="flex flex-col gap-4">
        {showGender && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Shop for">
            <span className="mr-1 text-sm font-semibold text-white">Shop for</span>
            {['All', 'Men', 'Women'].map((g) => (
              <button key={g} type="button" className="chip" aria-pressed={gender === g} onClick={() => setGender(g)}>
                {g}
              </button>
            ))}
          </div>
        )}
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Category">
          {['All', ...categories].map((c) => (
            <button key={c} type="button" className="chip shrink-0" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-white/60" aria-live="polite">
            {list.length} {list.length === 1 ? 'item' : 'items'}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-white/60">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="field w-auto py-2">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      {list.length ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} to={`${path}?item=${p.slug}`} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-2xl border border-white/10 p-8 text-center text-white/70">
          Nothing here yet. Try another category, or message us to ask what we have.
        </p>
      )}

      {open && (
        <ProductModal
          key={open.slug}
          product={open}
          path={path}
          onClose={() => {
            const next = new URLSearchParams(params)
            next.delete('item')
            setParams(next, { replace: true })
          }}
        />
      )}
    </div>
  )
}
