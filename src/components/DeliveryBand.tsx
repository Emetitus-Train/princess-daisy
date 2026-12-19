import { site } from '../data/site'
import { waLink } from '../lib/format'
import { TruckIcon, WhatsAppIcon } from './Icons'

export function DeliveryBand() {
  return (
    <section className="gold-bg text-night-950">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <TruckIcon className="mt-1 h-9 w-9 shrink-0" />
          <div>
            <h2 className="!text-night-950 text-2xl font-extrabold sm:text-3xl">We deliver nationwide and worldwide.</h2>
            <p className="mt-1 max-w-xl font-medium text-night-950/80">
              Tell us where you are. We confirm the delivery cost and time on WhatsApp before you pay.
            </p>
          </div>
        </div>
        <a
          href={waLink(site.whatsapp, 'Hello Princess Daisy, can you deliver to my location?')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn shrink-0 bg-night-950 text-gold-300 hover:bg-night-800"
        >
          <WhatsAppIcon /> Ask about delivery
        </a>
      </div>
    </section>
  )
}
