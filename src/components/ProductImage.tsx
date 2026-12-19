import { useId } from 'react'
import type { ArtKind, Tone } from '../data/types'
import { asset } from '../lib/format'

const tones: Record<Tone, { base: string; hi: string }> = {
  black: { base: '#1a1222', hi: '#5b4a6e' },
  brown: { base: '#4a2a1a', hi: '#b27646' },
  burgundy: { base: '#5c0f2e', hi: '#d1456f' },
  honey: { base: '#a8741f', hi: '#f6cd68' },
  plum: { base: '#5a1584', hi: '#d08af5' },
  pink: { base: '#a30560', hi: '#ff74bd' },
}

function Art({ kind, tone, uid }: { kind: ArtKind; tone: Tone; uid: string }) {
  const t = tones[tone]
  const fill = `url(#${uid}-fill)`
  const strands = Array.from({ length: 8 }, (_, i) => {
    const o = i * 9
    return `M${196 - o * 0.2} ${70 + i * 3} C ${150 - o} ${95 + i * 4} ${112 - o * 0.9} ${180} ${108 - o * 0.6} ${290} C ${105 - o * 0.5} ${370} ${100 - o * 0.3} ${425} ${112 - o * 0.2} ${470}`
  })

  return (
    <>
      <defs>
        <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.hi} />
          <stop offset="0.35" stopColor={t.base} />
          <stop offset="1" stopColor={t.base} />
        </linearGradient>
      </defs>
      {kind === 'wig' && (
        <g>
          <path
            d="M200 60C110 60 80 150 85 260c5 100-15 170 25 210 30-30 40-90 40-140 10-80 30-130 50-140 20 10 40 60 50 140 0 50 10 110 40 140 40-40 20-110 25-210C320 150 290 60 200 60z"
            fill={fill}
          />
          <g fill="none" stroke={t.hi} strokeOpacity="0.4" strokeWidth="2">
            {strands.map((d, i) => (
              <path key={i} d={d} />
            ))}
            <g transform="translate(400 0) scale(-1 1)">
              {strands.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            <path d="M200 64 L200 190" strokeOpacity="0.7" strokeWidth="3" />
          </g>
        </g>
      )}
      {kind === 'bundle' && (
        <g>
          {[110, 200, 290].map((x, i) => (
            <g key={x}>
              <path
                d={`M${x} 110C${x - 30} 200 ${x - 38} 330 ${x - 22} 440L${x + 22} 440C${x + 38} 330 ${x + 30} 200 ${x} 110z`}
                fill={fill}
                transform={`translate(0 ${i === 1 ? -14 : 0})`}
              />
              <g fill="none" stroke={t.hi} strokeOpacity="0.4" strokeWidth="2" transform={`translate(0 ${i === 1 ? -14 : 0})`}>
                <path d={`M${x - 6} 120C${x - 22} 210 ${x - 26} 330 ${x - 12} 436`} />
                <path d={`M${x + 6} 120C${x + 22} 210 ${x + 26} 330 ${x + 12} 436`} />
              </g>
              <rect x={x - 16} y={96 - (i === 1 ? 14 : 0)} width="32" height="16" rx="3" fill="#fcca37" />
            </g>
          ))}
        </g>
      )}
      {kind === 'braids' && (
        <g fill="none" strokeLinecap="round" strokeWidth="9">
          {Array.from({ length: 7 }, (_, i) => {
            const x = 80 + i * 40
            let d = `M${x} 90`
            for (let n = 0; n < 12; n++) d += ` q ${n % 2 ? -7 : 7} 15 0 30`
            return <path key={i} d={d} stroke={i % 2 ? t.base : t.hi} strokeOpacity={i % 2 ? 1 : 0.85} />
          })}
        </g>
      )}
      {kind === 'garment' && (
        <g>
          <path d="M200 52a10 10 0 1 1 10 10l-10 9-82 44h184l-82-44" fill="none" stroke="#fcca37" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M170 125h60l18 80 56 225H96l56-225z" fill={fill} />
          <path d="M152 205h96" stroke={t.hi} strokeOpacity="0.6" strokeWidth="3" />
          <path d="M200 205v225" stroke={t.hi} strokeOpacity="0.25" strokeWidth="2" />
        </g>
      )}
      {kind === 'accessory' && (
        <g>
          <circle cx="200" cy="230" r="92" fill="none" stroke={t.hi} strokeWidth="34" strokeOpacity="0.9" />
          <circle cx="200" cy="230" r="92" fill="none" stroke={t.base} strokeWidth="10" strokeOpacity="0.8" />
          <circle cx="200" cy="138" r="13" fill="#fcca37" />
          <circle cx="292" cy="230" r="9" fill="#fcca37" />
          <circle cx="108" cy="230" r="9" fill="#fcca37" />
          <rect x="150" y="390" width="100" height="26" rx="13" fill="#fcca37" />
        </g>
      )}
    </>
  )
}

interface Props {
  src?: string
  alt: string
  art?: { kind: ArtKind; tone?: Tone }
  className?: string
  eager?: boolean
}

/** Shows the product photo, or a branded illustration when no photo has been added yet. */
export function ProductImage({ src, alt, art, className = '', eager }: Props) {
  const uid = useId().replace(/:/g, '')
  if (src) {
    return <img src={asset(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${className}`} />
  }
  const kind = art?.kind ?? 'wig'
  const tone = art?.tone ?? 'plum'
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label={alt} preserveAspectRatio="xMidYMid slice" className={`h-full w-full ${className}`}>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="35%" r="80%">
          <stop offset="0" stopColor="#53107a" />
          <stop offset="1" stopColor="#10061a" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}-bg)`} />
      <circle cx="200" cy="250" r="170" fill="none" stroke="#fcca37" strokeOpacity="0.18" strokeWidth="2" />
      <Art kind={kind} tone={tone} uid={uid} />
    </svg>
  )
}
