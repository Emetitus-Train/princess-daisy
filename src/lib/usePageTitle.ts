import { useEffect } from 'react'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | Princess Daisy Hairline & Luxury Wears`
      : 'Princess Daisy Hairline & Luxury Wears | Wigs, Hair, Wears & Salon in Lagos'
  }, [title])
}
