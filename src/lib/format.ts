import type { Product } from '../data/types'

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG')

/** Turn a path like "images/x.jpg" into a URL that works whatever `base` is set in vite.config.ts */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')

export function priceOf(p: Product, variant?: string) {
  const v = p.variants.find((x) => x.value === variant)
  return v?.price ?? p.price
}

export function priceRange(p: Product) {
  const prices = p.variants.map((v) => v.price ?? p.price)
  const min = Math.min(p.price, ...prices)
  const max = Math.max(p.price, ...prices)
  return { min, max, varies: min !== max }
}

export const waLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`
