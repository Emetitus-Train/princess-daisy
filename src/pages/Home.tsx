import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { clothing } from '../data/clothing'
import { wigs } from '../data/wigs'
import { testimonials } from '../data/content'
import { waLink } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { ProductCard } from '../components/ProductCard'
import { ProductImage } from '../components/ProductImage'
import { DeliveryBand } from '../components/DeliveryBand'
import { FAQ } from '../components/FAQ'
import { Crown } from '../components/Logo'
import { asset } from '../lib/format'
import { CheckIcon, ChatIcon, MailIcon, PhoneIcon, ShirtIcon, SparkIcon, StarIcon, TruckIcon, WhatsAppIcon } from '../components/Icons'
import type { ReactNode } from 'react'
import type { ArtKind, Tone } from '../data/types'

function Portal(props: {
  to: string
  title: string
  text: string
  cta: string
  className: string
  image?: string
  art?: { kind: ArtKind; tone?: Tone }
  big?: boolean
}) {
  return (
    <Link
      to={props.to}
      className={`group relative isolate flex overflow-hidden rounded-3xl border border-gold-400/30 ${props.className}`}
    >
      <div className="absolute inset-0 -z-10">
        <ProductImage src={props.image} art={props.art} alt="" eager className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night-950 via-night-950/60 to-transparent" />
      <div className="mt-auto p-6 sm:p-8">
        <h2 className={`font-extrabold leading-tight ${props.big ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>{props.title}</h2>
        <p className="mt-2 max-w-md text-white/80">{props.text}</p>
        <span className="btn btn-gold mt-5 px-5 py-2.5">{props.cta}</span>
      </div>
    </Link>
  )
}

function SectionHead({ title, to, link }: { title: string; to: string; link: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <Link to={to} className="btn btn-outline px-5 py-2.5">
        {link}
      </Link>
    </div>
  )
}

const promiseIcons: ReactNode[] = [
  <CheckIcon key="a" />,
  <ShirtIcon key="b" />,
  <SparkIcon key="c" />,
  <TruckIcon key="d" />,
  <ChatIcon key="e" />,
]

export default function Home() {
  usePageTitle()
  const featuredWears = clothing.filter((p) => p.featured).slice(0, 4)
  const featuredWigs = wigs.filter((p) => p.featured).slice(0, 4)

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 70% at 88% 8%, rgba(124,26,168,0.6), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(233,6,121,0.22), transparent 70%)',
          }}
        />
        <div className="container-x relative pb-16 pt-12 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-4xl">
            <Crown className="mb-2 h-14 w-14 sm:h-16 sm:w-16" />
            <h1 className="leading-none">
              <span className="gold-text block font-script text-[4.2rem] leading-[1.05] sm:text-[6rem] lg:text-[5rem] xl:text-[7rem]">Princess Daisy</span>
              <span className="mt-1 block font-display text-2xl font-extrabold sm:text-4xl">Hairline and Luxury Wears</span>
            </h1>
            <p className="ribbon gold-bg mt-6 inline-block px-10 py-2.5 font-script text-2xl text-night-950 sm:text-3xl">{site.tagline}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/wears" className="btn btn-gold">
                Shop luxury wears
              </Link>
              <Link to="/wigs" className="btn btn-outline">
                Browse wigs &amp; hair
              </Link>
              <Link to="/salon" className="btn btn-ghost">
                Book the salon
              </Link>
            </div>
          </div>

          <div className="hidden grid-cols-2 gap-4 lg:grid" aria-hidden="true">
            <div className="space-y-4">
              <img src={asset('images/wears/stars-stripes-varsity-shirt.jpg')} alt="" className="aspect-[4/5] w-full rounded-2xl border border-gold-400/40 object-cover" />
              <img src={asset('images/wears/plaid-cuff-joggers.jpg')} alt="" className="aspect-[4/5] w-full rounded-2xl border border-gold-400/40 object-cover" />
            </div>
            <div className="mt-14 space-y-4">
              <img src={asset('images/wears/slate-windbreaker-set.jpg')} alt="" className="aspect-[4/5] w-full rounded-2xl border border-gold-400/40 object-cover" />
              <img src={asset('images/wears/crimson-windbreaker-set.jpg')} alt="" className="aspect-[4/5] w-full rounded-2xl border border-gold-400/40 object-cover" />
            </div>
          </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-12 md:grid-rows-2">
            <Portal
              to="/wears"
              big
              className="min-h-[460px] md:col-span-7 md:row-span-2"
              image="images/wears/black-red-racing-set.jpg"
              title="Luxury Wears"
              text="Tracksuits, shirts, joggers and more for men and women. Pick your size and order on WhatsApp."
              cta="Shop wears"
            />
            <Portal
              to="/wigs"
              className="min-h-[260px] md:col-span-5"
              art={{ kind: 'wig', tone: 'burgundy' }}
              title="Wigs & Hair"
              text="Lace wigs, bundles and hair accessories in every length."
              cta="Shop hair"
            />
            <Portal
              to="/salon"
              className="min-h-[260px] md:col-span-5"
              art={{ kind: 'braids', tone: 'brown' }}
              title="Hair Salon"
              text="Installs, braids and styling. Book by text, WhatsApp or email."
              cta="Book now"
            />
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="border-y border-white/10 bg-night-800">
        <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {site.promises.map((p, i) => (
            <div key={p.title} className="flex gap-3">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-hotpink-500/20 text-hotpink-300">
                {promiseIcons[i]}
              </span>
              <div>
                <h3 className="text-base font-bold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WEARS */}
      <section className="section">
        <div className="container-x">
          <SectionHead title="Fresh luxury wears" to="/wears" link="See all wears" />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featuredWears.map((p) => (
              <ProductCard key={p.slug} product={p} to={`/wears?item=${p.slug}`} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WIGS */}
      <section className="section bg-night-800/60 !pt-16">
        <div className="container-x">
          <SectionHead title="Wigs & hair our customers love" to="/wigs" link="See all hair" />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featuredWigs.map((p) => (
              <ProductCard key={p.slug} product={p} to={`/wigs?item=${p.slug}`} />
            ))}
          </div>
        </div>
      </section>

      <DeliveryBand />

      {/* ABOUT */}
      <section className="section">
        <div className="container-x grid items-center gap-10 md:grid-cols-[minmax(0,420px)_1fr] md:gap-16">
          <img
            src={asset('images/flyer.jpg')}
            alt="Princess Daisy Hairline and Luxury Wears: premium hairline, trendy luxury wears, hair accessories and fashion accessories"
            loading="lazy"
            className="mx-auto w-full max-w-md rounded-3xl border-2 border-gold-400/60"
          />
          <div>
            <h2 className="text-3xl font-extrabold sm:text-5xl">Your trusted plug for hair and luxury wears.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{site.closing}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn btn-outline">
                About us
              </Link>
              <a href={waLink(site.whatsapp, 'Hello Princess Daisy, I have a question.')} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {site.showTestimonials && (
        <section className="section bg-night-800/60 !pt-16">
          <div className="container-x">
            <h2 className="mb-8 text-3xl font-extrabold sm:text-4xl">What customers say</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-2xl border border-white/10 bg-night-800 p-6">
                  <div className="flex gap-1 text-gold-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <StarIcon key={i} className="h-5 w-5" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-white/85">{t.text}</blockquote>
                  <figcaption className="mt-5 font-display font-semibold text-white">
                    {t.name} <span className="font-normal text-white/55">from {t.place}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Questions? We have answers.</h2>
            <p className="mt-4 max-w-sm text-white/70">Still not sure? Message us and we will reply on WhatsApp.</p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-white/10 bg-gradient-to-b from-night-900 to-plum-900/60">
        <div className="container-x py-16 text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">Look good. Feel great. Always.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">Order, ask a question or book your hair appointment today.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(site.whatsapp, 'Hello Princess Daisy, I have a question.')} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-outline">
              <PhoneIcon /> Call {site.phones[0].display}
            </a>
            <a href={`mailto:${site.emails[0]}`} className="btn btn-ghost">
              <MailIcon /> Email us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
