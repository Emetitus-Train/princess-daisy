import { Catalogue } from '../components/Catalogue'
import { DeliveryBand } from '../components/DeliveryBand'
import { PageHeader } from '../components/PageHeader'
import { clothing, clothingCategories } from '../data/clothing'
import { usePageTitle } from '../lib/usePageTitle'

export default function Wears() {
  usePageTitle('Luxury Wears')
  return (
    <>
      <PageHeader title="Luxury Wears">
        <p>Trendy wears for men and women, for every occasion. Open an item, choose your size, then order on WhatsApp.</p>
      </PageHeader>
      <section className="section !pt-10">
        <div className="container-x">
          <Catalogue path="/wears" products={clothing} categories={clothingCategories} showGender />
        </div>
      </section>
      <DeliveryBand />
    </>
  )
}
