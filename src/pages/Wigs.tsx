import { Catalogue } from '../components/Catalogue'
import { DeliveryBand } from '../components/DeliveryBand'
import { PageHeader } from '../components/PageHeader'
import { wigs, wigCategories } from '../data/wigs'
import { site } from '../data/site'
import { waLink } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'
import { WhatsAppIcon } from '../components/Icons'

export default function Wigs() {
  usePageTitle('Wigs & Hair')
  return (
    <>
      <PageHeader title="Wigs & Hair">
        <p>Premium hairline: human and quality hair, in wigs, bundles and accessories. Choose your length, then order on WhatsApp.</p>
      </PageHeader>
      <section className="section !pt-10">
        <div className="container-x">
          <Catalogue path="/wigs" products={wigs} categories={wigCategories} />
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-night-800 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-2xl font-bold">Looking for a specific texture, color or length?</h2>
              <p className="mt-1 text-white/70">Tell us what you have in mind and we will tell you what we have.</p>
            </div>
            <a
              href={waLink(site.whatsapp, 'Hello Princess Daisy, I am looking for a wig. Texture / color / length I want: ')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold shrink-0"
            >
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <DeliveryBand />
    </>
  )
}
