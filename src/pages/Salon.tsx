import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { PageHeader } from '../components/PageHeader'
import { ProductImage } from '../components/ProductImage'
import { MailIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons'
import { gallery, serviceGroups } from '../data/salon'
import { site } from '../data/site'
import { naira, waLink } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

const allServices = serviceGroups.flatMap((g) => g.services.map((s) => s.name))

export default function Salon() {
  usePageTitle('Hair Salon')
  const formRef = useRef<HTMLFormElement>(null)
  const [f, setF] = useState({ name: '', phone: '', service: '', date: '', time: '', notes: '' })
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }))
  const today = new Date().toISOString().slice(0, 10)

  const message = () =>
    [
      `Hello Princess Daisy, I'd like to book an appointment.`,
      '',
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Service: ${f.service}`,
      f.date ? `Preferred date: ${f.date}` : '',
      f.time ? `Preferred time: ${f.time}` : '',
      f.notes ? `Notes: ${f.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')

  const valid = () => formRef.current?.reportValidity() ?? false

  const whatsapp = (e: FormEvent) => {
    e.preventDefault()
    window.open(waLink(site.whatsapp, message()), '_blank', 'noopener')
  }
  const sms = () => {
    if (valid()) window.location.href = `sms:${site.phones[0].tel}?&body=${encodeURIComponent(message())}`
  }
  const email = () => {
    if (valid())
      window.location.href = `mailto:${site.bookingEmail}?subject=${encodeURIComponent('Appointment request: ' + f.service)}&body=${encodeURIComponent(message())}`
  }

  return (
    <>
      <PageHeader title="Hair Salon">
        <p>Wig installs, braids, styling and hair care. Book by text message, WhatsApp or email.</p>
      </PageHeader>

      {/* SERVICES */}
      <section className="section !pb-10">
        <div className="container-x space-y-12">
          {serviceGroups.map((g) => (
            <div key={g.title}>
              <h2 className="mb-5 text-2xl font-bold sm:text-3xl">{g.title}</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {g.services.map((s) => (
                  <article key={s.name} className="flex flex-col rounded-2xl border border-white/10 bg-night-800 p-6">
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-white/70">{s.description}</p>
                    <p className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
                      <span className="font-display text-lg font-bold text-gold-300">From {naira(s.from)}</span>
                      <span className="text-sm text-white/55">{s.time}</span>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p className="text-sm text-white/55">Final price depends on hair length, size and style. We confirm it with you when you book.</p>
        </div>
      </section>

      {/* BOOKING */}
      <section id="book" className="section bg-night-800/60 !pt-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-5xl">Book your appointment</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/75">
              Fill in the form and send it the way you prefer. We will reply to confirm your date and time.
            </p>
            <ul className="mt-8 space-y-4 text-white/80">
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="text-gold-400" /> WhatsApp: {site.phones[0].display}
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="text-gold-400" /> Call or text: {site.phones[0].display}, {site.phones[1].display}
              </li>
              <li className="flex items-center gap-3 break-all">
                <MailIcon className="shrink-0 text-gold-400" /> {site.bookingEmail}
              </li>
            </ul>
          </div>

          <form ref={formRef} onSubmit={whatsapp} className="space-y-4 rounded-3xl border border-gold-400/30 bg-night-900 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-white">
                Your name
                <input required className="field mt-1.5 font-normal" value={f.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label className="block text-sm font-semibold text-white">
                Phone number
                <input required type="tel" className="field mt-1.5 font-normal" value={f.phone} onChange={set('phone')} autoComplete="tel" />
              </label>
            </div>
            <label className="block text-sm font-semibold text-white">
              Service
              <select required className="field mt-1.5 font-normal" value={f.service} onChange={set('service')}>
                <option value="">Choose a service</option>
                {allServices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-white">
                Preferred date
                <input type="date" min={today} className="field mt-1.5 font-normal" value={f.date} onChange={set('date')} />
              </label>
              <label className="block text-sm font-semibold text-white">
                Preferred time
                <input type="time" className="field mt-1.5 font-normal" value={f.time} onChange={set('time')} />
              </label>
            </div>
            <label className="block text-sm font-semibold text-white">
              Notes (style, length, color)
              <textarea rows={3} className="field mt-1.5 font-normal" value={f.notes} onChange={set('notes')} />
            </label>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <button type="submit" className="btn btn-gold">
                <WhatsAppIcon /> WhatsApp
              </button>
              <button type="button" onClick={sms} className="btn btn-outline">
                <PhoneIcon /> Text message
              </button>
              <button type="button" onClick={email} className="btn btn-outline">
                <MailIcon /> Email
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section">
        <div className="container-x">
          <h2 className="mb-8 text-3xl font-extrabold sm:text-4xl">Our work</h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {gallery.map((g) => (
              <li key={g.title} className="overflow-hidden rounded-2xl border border-white/10 bg-night-800">
                <div className="aspect-[4/5]">
                  <ProductImage src={g.image} art={g.art} alt={g.title} />
                </div>
                <p className="p-4 font-display font-semibold text-white">{g.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
