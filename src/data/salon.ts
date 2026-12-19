import type { ArtKind, Tone } from './types'

// ─────────────────────────────────────────────────────────────
//  SALON services. Prices and times below are SAMPLES: edit freely.
// ─────────────────────────────────────────────────────────────

export interface Service {
  name: string
  description: string
  from: number
  time: string
}

export const serviceGroups: { title: string; services: Service[] }[] = [
  {
    title: 'Wig services',
    services: [
      { name: 'Wig installation', description: 'Lace melted and blended into your hairline for a natural finish.', from: 15000, time: '2 to 3 hrs' },
      { name: 'Wig revamp', description: 'Wash, deep condition, restyle and re-pluck your old wig.', from: 12000, time: '2 to 3 hrs' },
      { name: 'Wig customisation', description: 'Plucking, bleaching knots, cutting and coloring to fit you.', from: 10000, time: '1 to 2 hrs' },
    ],
  },
  {
    title: 'Braids & natural hair',
    services: [
      { name: 'Knotless braids', description: 'Lightweight braids that start flat and feel gentle on your scalp.', from: 25000, time: '4 to 6 hrs' },
      { name: 'Cornrows', description: 'Straight-back, patterned or stitch cornrows.', from: 8000, time: '1 to 3 hrs' },
      { name: 'Silk press', description: 'Wash, treat and press your natural hair silky straight.', from: 20000, time: '2 to 3 hrs' },
    ],
  },
  {
    title: 'Styling & care',
    services: [
      { name: 'Sleek ponytail', description: 'High or low ponytail with extension hair for length and volume.', from: 10000, time: '1 hr' },
      { name: 'Wash & deep treatment', description: 'Cleanse, condition and treat dry or tired hair.', from: 7000, time: '1 to 2 hrs' },
      { name: 'Hair coloring', description: 'Single colour or highlights, applied with care.', from: 18000, time: '2 to 4 hrs' },
    ],
  },
]

export const gallery: { title: string; image?: string; art: { kind: ArtKind; tone: Tone } }[] = [
  { title: 'Wig installation', art: { kind: 'wig', tone: 'black' } },
  { title: 'Knotless braids', art: { kind: 'braids', tone: 'brown' } },
  { title: 'Sleek styling', art: { kind: 'wig', tone: 'burgundy' } },
  { title: 'Cornrows', art: { kind: 'braids', tone: 'black' } },
  { title: 'Honey blonde color', art: { kind: 'wig', tone: 'honey' } },
  { title: 'Bundles & extensions', art: { kind: 'bundle', tone: 'brown' } },
]
