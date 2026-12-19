import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="container-x py-28 text-center">
      <h1 className="gold-text font-script text-7xl">Oops</h1>
      <p className="mt-4 text-xl text-white/80">We could not find that page.</p>
      <Link to="/" className="btn btn-gold mt-8">
        Back to home
      </Link>
    </section>
  )
}
