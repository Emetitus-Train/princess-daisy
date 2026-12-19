import { faqs } from '../data/content'
import { PlusIcon } from './Icons'

export function FAQ({ limit }: { limit?: number }) {
  return (
    <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-night-800">
      {faqs.slice(0, limit).map((f) => (
        <details key={f.q} className="faq group px-5 py-4 sm:px-6">
          <summary className="flex items-center justify-between gap-4 font-display text-lg font-semibold text-white">
            {f.q}
            <PlusIcon className="faq-plus h-5 w-5 shrink-0 text-gold-400 transition-transform" />
          </summary>
          <p className="mt-3 max-w-prose leading-relaxed text-white/75">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
