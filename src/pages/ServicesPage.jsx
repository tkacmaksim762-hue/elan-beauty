import { BACKGROUNDS } from '@/components/services/backgrounds'
import FacialChapter from '@/components/services/FacialChapter'
import PairedChapters from '@/components/services/PairedChapters'
import ServiceChapter from '@/components/services/ServiceChapter'
import ServicesClosing from '@/components/services/ServicesClosing'
import ServicesHero from '@/components/services/ServicesHero'
import CategoryNav from '@/components/ui/CategoryNav'
import { SERVICES } from '@/data/services'

const byId = Object.fromEntries(SERVICES.map((service) => [service.id, service]))

/**
 * «Послуги» page, concept "Розділи журналу":
 * first screen → sticky category bar → manicure (Ivory) → pedicure (Beige) →
 * facial care (taupe: Warm Brown softened with Dusty Rose) → brows + lashes (Ivory) → closing invitation (Beige).
 * Each section has one solid colour (see backgrounds.js); neighbours meet at a clean edge.
 */
export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <CategoryNav categories={SERVICES} />

      <ServiceChapter service={byId.manicure} layout="photo-left" background={BACKGROUNDS.ivory} />
      <ServiceChapter service={byId.pedicure} layout="photo-right" background={BACKGROUNDS.beige} />
      <FacialChapter service={byId.facial} background={BACKGROUNDS.taupe} />
      <PairedChapters first={byId.brows} second={byId.lashes} background={BACKGROUNDS.ivory} />
      <ServicesClosing background={BACKGROUNDS.beige} />
    </>
  )
}
