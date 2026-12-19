import { Link } from 'react-router-dom'
import { useId } from 'react'

export function Crown({ className = 'h-9 w-9' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0a8" />
          <stop offset=".5" stopColor="#fcca37" />
          <stop offset="1" stopColor="#b97f12" />
        </linearGradient>
      </defs>
      <path d="M8 42 5 18l15 10L32 8l12 20 15-10-3 24z" fill={`url(#${id})`} />
      <rect x="8" y="44" width="48" height="6" rx="3" fill={`url(#${id})`} />
      <circle cx="5" cy="15" r="3.4" fill="#e90679" />
      <circle cx="32" cy="6" r="3.4" fill="#e90679" />
      <circle cx="59" cy="15" r="3.4" fill="#e90679" />
    </svg>
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Princess Daisy Hairline and Luxury Wears, home">
      <Crown className={compact ? 'h-8 w-8' : 'h-10 w-10'} />
      <span className="leading-none">
        <span className="gold-text block font-script text-[1.9rem] leading-[1.05]">Princess Daisy</span>
        <span className="mt-0.5 block font-display text-[0.7rem] font-semibold tracking-wide text-white/75">
          Hairline &amp; Luxury Wears
        </span>
      </span>
    </Link>
  )
}
