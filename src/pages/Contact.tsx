import type { ReactNode } from 'react'
import { FAQ } from '../components/FAQ'
import { PageHeader } from '../components/PageHeader'
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TikTokIcon, WhatsAppIcon } from '../components/Icons'
import { site } from '../data/site'
import { waLink } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

function Card({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-night-800 p-6">
      <div className="flex items-center gap-3 text-gold-400">
        {icon}
        <h2 className="text-lg font-bold text-white">{title}</h2>
      </div>
      <div className="mt-3 space-y-1.5 text-white/80">{children}</div>
    </div>
  )
}

const linkCls = 'block break-all hover:text-gold-300 underline-offset-4 hover:underline'

export default function Contact() {
  usePageTitle('Contact')
  const hello = 'Hello Princess Daisy, I have a question.'
  return (
    <>
      <PageHeader title="Contact us">
        <p>Call, text, WhatsApp or email. We are happy to help with orders, sizes, delivery and appointments.</p>
      </PageHeader>

      <section className="section !pb-10">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Card icon={<WhatsAppIcon />} title="WhatsApp">
            {site.phones.map((p) => (
              <a key={p.wa} className={linkCls} href={waLink(p.wa, hello)} target="_blank" rel="noopener noreferrer">
                {p.display}
              </a>
            ))}
          </Card>
          <Card icon={<PhoneIcon />} title="Call or text">
            {site.phones.map((p) => (
              <a key={p.tel} className={linkCls} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            ))}
          </Card>
          <Card icon={<MailIcon />} title="Email">
            {site.emails.map((e) => (
              <a key={e} className={linkCls} href={`mailto:${e}`}>
                {e}
              </a>
            ))}
          </Card>
          <Card icon={<InstagramIcon />} title="Instagram">
            <a className={linkCls} href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              {site.instagram.handle}
            </a>
          </Card>
          <Card icon={<TikTokIcon />} title="TikTok">
            <a className={linkCls} href={site.tiktok.url} target="_blank" rel="noopener noreferrer">
              {site.tiktok.handle}
            </a>
          </Card>
          <Card icon={<FacebookIcon />} title="Facebook">
            <a className={linkCls} href={site.facebook.url} target="_blank" rel="noopener noreferrer">
              {site.facebook.handle}
            </a>
          </Card>
          <Card icon={<PinIcon />} title="Where we are">
            <p>{site.location}</p>
            <p className="text-white/60">{site.deliveryLine}.</p>
          </Card>
        </div>
      </section>

      <section className="section !pt-10">
        <div className="container-x">
          <h2 className="mb-6 text-3xl font-extrabold">Frequently asked questions</h2>
          <FAQ />
        </div>
      </section>
    </>
  )
}
