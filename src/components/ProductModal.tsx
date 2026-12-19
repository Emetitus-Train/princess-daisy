import { useEffect, useRef, useState } from 'react'
import type { Product } from '../data/types'
import { site } from '../data/site'
import { naira, priceOf, waLink } from '../lib/format'
import { ProductImage } from './ProductImage'
import { CloseIcon, TruckIcon, WhatsAppIcon } from './Icons'

export function ProductModal({ product, onClose, path }: { product: Product; onClose: () => void; path: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [variant, setVariant] = useState<string>()
  const [color, setColor] = useState<string>(product.colors?.[0] ?? '')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const unit = priceOf(product, variant)
  const lineTotal = unit * qty

  const order = () => {
    if (!variant) {
      setError(true)
      return
    }
    const lines = [
      `Hello Princess Daisy, I'd like to order:`,
      '',
      `Item: ${product.name}`,
      `${product.variantLabel}: ${variant}`,
      color ? `Colour: ${color}` : '',
      `Quantity: ${qty}`,
      `Price: ${naira(unit)} each (${naira(lineTotal)} total)`,
      `Link: ${window.location.origin}${path}?item=${product.slug}`,
      '',
      'My delivery location:',
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '')
    window.open(waLink(site.whatsapp, lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <dialog
      ref={ref}
      className="sheet w-full"
      aria-label={product.name}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <div className="mx-auto my-4 grid max-h-[calc(100dvh-2rem)] w-[min(960px,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border border-gold-400/30 bg-night-900 md:grid-cols-2">
        <div className="relative aspect-[4/5] bg-night-700 md:aspect-auto md:min-h-[520px]">
          <ProductImage src={product.image} art={product.art} alt={product.name} eager />
        </div>

        <div className="relative flex flex-col gap-5 p-6 sm:p-8">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full border border-white/20 p-2 text-white hover:bg-white/10"
          >
            <CloseIcon />
          </button>

          <div className="pr-12">
            <p className="text-sm text-white/60">
              {product.category}
              {product.gender ? ` · ${product.gender}` : ''}
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{product.name}</h2>
            <p className="mt-3 font-display text-3xl font-extrabold text-gold-300">{naira(unit)}</p>
          </div>

          <p className="max-w-prose leading-relaxed text-white/80">{product.description}</p>

          {product.details && (
            <ul className="space-y-1 text-sm text-white/70">
              {product.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hotpink-500" />
                  {d}
                </li>
              ))}
            </ul>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-white">{product.variantLabel}</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={product.variantLabel}>
              {product.variants.map((v) => (
                <button
                  key={v.value}
                  type="button"
                  role="radio"
                  aria-checked={variant === v.value}
                  className="chip"
                  onClick={() => {
                    setVariant(v.value)
                    setError(false)
                  }}
                >
                  {v.value}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-2 text-sm font-medium text-hotpink-300">
                Choose a {product.variantLabel.toLowerCase()} first.
              </p>
            )}
            {product.variantLabel === 'Size' && (
              <p className="mt-2 text-xs text-white/55">Not sure of your size? Message us your height and weight.</p>
            )}
          </fieldset>

          {product.colors && (
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-white">Colour</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Colour">
                {product.colors.map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={color === c} className="chip" onClick={() => setColor(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">Quantity</span>
            <div className="flex items-center rounded-full border border-white/20">
              <button type="button" aria-label="Decrease quantity" className="px-4 py-2 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span className="min-w-8 text-center font-semibold" aria-live="polite">
                {qty}
              </span>
              <button type="button" aria-label="Increase quantity" className="px-4 py-2 text-lg" onClick={() => setQty((q) => Math.min(20, q + 1))}>
                +
              </button>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <button type="button" onClick={order} className="btn btn-gold w-full py-4 text-base">
              <WhatsAppIcon /> Order on WhatsApp{qty > 1 ? ` · ${naira(lineTotal)}` : ''}
            </button>
            <p className="flex items-center gap-2 text-xs text-white/60">
              <TruckIcon className="h-4 w-4 shrink-0 text-gold-400" /> {site.deliveryLine}. We confirm price and delivery with you on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
