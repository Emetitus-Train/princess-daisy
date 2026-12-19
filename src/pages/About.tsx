import { Link } from 'react-router-dom'
import { DeliveryBand } from '../components/DeliveryBand'
import { PageHeader } from '../components/PageHeader'
import { CheckIcon } from '../components/Icons'
import { site } from '../data/site'
import { asset } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHeader title="About Princess Daisy">
        <p>{site.intro}</p>
      </PageHeader>

      <section className="section">
        <div className="container-x grid items-start gap-12 md:grid-cols-[minmax(0,420px)_1fr] md:gap-16">
          <img
            src={asset('images/flyer.jpg')}
            alt="Princess Daisy Hairline and Luxury Wears flyer"
            className="mx-auto w-full max-w-md rounded-3xl border-2 border-gold-400/60"
          />
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Hair, wears and styling in one trusted place.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              Princess Daisy Hairline and Luxury Wears brings you premium hairline, trendy luxury wears for all occasions, hair accessories and
              fashion accessories, with a hair salon for the finishing touch. We serve men and women.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">{site.closing}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.promises.map((p) => (
                <li key={p.title} className="flex gap-3 rounded-2xl border border-white/10 bg-night-800 p-4">
                  <CheckIcon className="mt-0.5 shrink-0 text-hotpink-400" />
                  <div>
                    <h3 className="text-base font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/wears" className="btn btn-gold">
                Shop luxury wears
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <DeliveryBand />
    </>
  )
}
