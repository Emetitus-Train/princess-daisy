import type { Product } from './types'

// ─────────────────────────────────────────────────────────────
//  WIGS & HAIRLINE catalogue. All items and prices below are SAMPLES.
//  `variants` are the lengths. Give a variant its own `price` when longer = costlier.
//  Add real photos: put them in public/images/wigs/ and set `image: 'images/wigs/name.jpg'`.
// ─────────────────────────────────────────────────────────────

const lengths = (prices: [string, number][]) => prices.map(([value, price]) => ({ value, price }))

export const wigs: Product[] = [
  {
    slug: 'bone-straight-frontal-wig',
    name: 'Bone Straight 13x4 Lace Frontal Wig',
    category: 'Lace frontal wigs',
    price: 95000,
    art: { kind: 'wig', tone: 'black' },
    description: 'Sleek, silky bone straight wig with a pre-plucked hairline and a natural parting space.',
    details: ['Lace: 13x4 HD lace frontal', 'Density: 200%', 'Colour: natural black', 'Bleached knots, pre-plucked hairline'],
    variantLabel: 'Length',
    variants: lengths([['14"', 95000], ['18"', 120000], ['22"', 150000], ['26"', 185000]]),
    tag: 'Best seller',
    featured: true,
  },
  {
    slug: 'body-wave-frontal-wig',
    name: 'Body Wave 13x4 Lace Frontal Wig',
    category: 'Lace frontal wigs',
    price: 98000,
    art: { kind: 'wig', tone: 'brown' },
    description: 'Soft, bouncy body waves that keep their shape. Glueless-friendly cap with an adjustable strap.',
    details: ['Lace: 13x4 HD lace frontal', 'Density: 200%', 'Colour: natural dark brown', 'Adjustable cap strap'],
    variantLabel: 'Length',
    variants: lengths([['14"', 98000], ['18"', 125000], ['22"', 158000], ['26"', 195000]]),
    featured: true,
  },
  {
    slug: 'deep-wave-closure-wig',
    name: 'Deep Wave 5x5 Closure Wig',
    category: 'Closure wigs',
    price: 78000,
    art: { kind: 'wig', tone: 'black' },
    description: 'Defined deep waves with a 5x5 closure for a clean, natural-looking part.',
    details: ['Lace: 5x5 closure', 'Density: 180%', 'Colour: natural black'],
    variantLabel: 'Length',
    variants: lengths([['12"', 78000], ['16"', 98000], ['20"', 122000], ['24"', 150000]]),
    featured: true,
  },
  {
    slug: 'burgundy-bob-wig',
    name: 'Burgundy Bob Wig',
    category: 'Short & bob wigs',
    price: 55000,
    art: { kind: 'wig', tone: 'burgundy' },
    description: 'Blunt-cut burgundy bob. Quick to style, easy to wear, hard to miss.',
    details: ['Lace: 13x4 frontal', 'Density: 180%', 'Colour: deep burgundy'],
    variantLabel: 'Length',
    variants: lengths([['8"', 55000], ['10"', 62000], ['12"', 70000]]),
    tag: 'New',
    featured: true,
  },
  {
    slug: 'honey-blonde-curly-wig',
    name: 'Honey Blonde Curly Wig',
    category: 'Colored wigs',
    price: 105000,
    art: { kind: 'wig', tone: 'honey' },
    description: 'Voluminous bouncy curls in a warm honey blonde. Pre-coloured and ready to wear.',
    details: ['Lace: 13x4 HD lace frontal', 'Density: 200%', 'Colour: honey blonde'],
    variantLabel: 'Length',
    variants: lengths([['16"', 105000], ['20"', 132000], ['24"', 165000]]),
    tag: 'Few left',
  },
  {
    slug: 'straight-hair-bundles',
    name: 'Straight Hair Bundles (3 bundles)',
    category: 'Bundles',
    price: 60000,
    art: { kind: 'bundle', tone: 'black' },
    description: 'Silky straight bundles that can be coloured, curled and reinstalled. Sold as a set of three.',
    details: ['3 bundles per set', 'Weight: about 100g per bundle', 'Colour: natural black'],
    variantLabel: 'Length',
    variants: lengths([['12" 14" 16"', 60000], ['16" 18" 20"', 85000], ['20" 22" 24"', 115000]]),
  },
  {
    slug: 'body-wave-hair-bundles',
    name: 'Body Wave Hair Bundles (3 bundles)',
    category: 'Bundles',
    price: 62000,
    art: { kind: 'bundle', tone: 'brown' },
    description: 'Soft body wave bundles with full, even ends. Sold as a set of three.',
    details: ['3 bundles per set', 'Weight: about 100g per bundle', 'Colour: natural dark brown'],
    variantLabel: 'Length',
    variants: lengths([['12" 14" 16"', 62000], ['16" 18" 20"', 88000], ['20" 22" 24"', 120000]]),
  },
  {
    slug: 'hair-accessories-pack',
    name: 'Hair Accessories Pack',
    category: 'Hair accessories',
    price: 6500,
    art: { kind: 'accessory', tone: 'pink' },
    description: 'Scrunchies, claw clips and satin bands to finish any look and protect your hair overnight.',
    details: ['Mixed colours', 'Satin and rhinestone styles'],
    variantLabel: 'Pack',
    variants: [{ value: 'Small (5 pcs)', price: 6500 }, { value: 'Large (12 pcs)', price: 13500 }],
  },
]

export const wigCategories = ['Lace frontal wigs', 'Closure wigs', 'Short & bob wigs', 'Colored wigs', 'Bundles', 'Hair accessories']
