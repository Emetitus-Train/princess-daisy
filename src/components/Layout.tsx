import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { waLink } from '../lib/format'
import { Logo } from './Logo'
import { FacebookIcon, InstagramIcon, MailIcon, MenuIcon, CloseIcon, PhoneIcon, TikTokIcon, WhatsAppIcon } from './Icons'

const nav = [
  { to: '/wears', label: 'Luxury Wears' },
  { to: '/wigs', label: 'Wigs & Hair' },
  { to: '/salon', label: 'Salon' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 font-display text-[0.95rem] font-semibold transition-colors ${
    isActive ? 'bg-white/10 text-gold-300' : 'text-white/80 hover:text-white'
  }`

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night-900/90 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={waLink(site.whatsapp, 'Hello Princess Daisy, I have a question.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold hidden px-5 py-2.5 sm:inline-flex"
          >
            <WhatsAppIcon /> WhatsApp us
          </a>
          <button
            type="button"
            className="rounded-full border border-white/20 p-2.5 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-white/10 bg-night-900 lg:hidden" aria-label="Main">
          <div className="container-x flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `${linkCls({ isActive })} text-lg`}>
                {n.label}
              </NavLink>
            ))}
            <a
              href={waLink(site.whatsapp, 'Hello Princess Daisy, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mt-3"
            >
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night-950">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="space-y-4">
          <Logo />
          <p className="font-script text-2xl text-gold-300">{site.tagline}</p>
          <p className="max-w-sm text-white/65">{site.closing}</p>
        </div>
        <div>
          <h2 className="mb-3 text-lg">Explore</h2>
          <ul className="space-y-2 text-white/75">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold-300">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg">Talk to us</h2>
          <ul className="space-y-2 text-white/75">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-flex items-center gap-2 hover:text-gold-300">
                  <PhoneIcon className="h-4 w-4 text-gold-400" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.emails[0]}`} className="inline-flex items-center gap-2 break-all hover:text-gold-300">
                <MailIcon className="h-4 w-4 shrink-0 text-gold-400" /> {site.emails[0]}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-white/20 p-2.5 hover:border-gold-300 hover:text-gold-300">
              <InstagramIcon />
            </a>
            <a href={site.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="rounded-full border border-white/20 p-2.5 hover:border-gold-300 hover:text-gold-300">
              <TikTokIcon />
            </a>
            <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-white/20 p-2.5 hover:border-gold-300 hover:text-gold-300">
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {site.name}. {site.location}. {site.deliveryLine}.
      </div>
    </footer>
  )
}

export function Layout() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-night-950">
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <a
        href={waLink(site.whatsapp, 'Hello Princess Daisy, I have a question.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/40 transition-transform hover:scale-105 sm:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
