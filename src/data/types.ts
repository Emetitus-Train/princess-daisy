export type Tone = 'black' | 'brown' | 'burgundy' | 'honey' | 'plum' | 'pink'
export type ArtKind = 'wig' | 'bundle' | 'braids' | 'garment' | 'accessory'

export interface Variant {
  value: string // e.g. "M" or `18"`
  price?: number // overrides the base price for this size/length
}

export interface Product {
  slug: string
  name: string
  category: string
  gender?: 'Men' | 'Women' | 'Unisex'
  price: number // base price in naira
  /** Path inside /public, e.g. "images/wears/my-shirt.jpg". Leave out to show a branded placeholder. */
  image?: string
  /** Placeholder style when there is no image. */
  art?: { kind: ArtKind; tone?: Tone }
  description: string
  details?: string[]
  variantLabel: 'Size' | 'Length' | 'Pack'
  variants: Variant[]
  colors?: string[]
  tag?: 'New' | 'Best seller' | 'Few left'
  featured?: boolean
}
