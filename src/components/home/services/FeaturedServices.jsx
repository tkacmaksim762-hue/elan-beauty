import { useState } from 'react'
import RevealWords from '@/components/ui/RevealWords'
import { SERVICES } from '@/data/services'
import ServiceAccordion from './ServiceAccordion'
import ServiceIndex from './ServiceIndex'
import ServicePhotoStack from './ServicePhotoStack'
import ServicesActions from './ServicesActions'

const TITLE = [{ text: 'Ритуали' }, { text: 'догляду', italic: true }]

/**
 * Home page section «Послуги», composition "Редакційний покажчик".
 * - Desktop (1024px+): title and ServiceIndex on the left, a large photo on the right
 *   that changes with the selected service and stays on screen while the list scrolls.
 * - Phone & tablet: ServiceAccordion — tap a service to open its photo and description.
 *
 * The BrandIntro photo above overlaps the top-left of this section by 64px (phone) /
 * 120px (tablet+). So the title starts below that overlap on phones and desktop,
 * and moves to the right half on tablets.
 */
export default function FeaturedServices() {
  // Which service the desktop index shows (the phone/tablet accordion keeps its own state).
  const [activeId, setActiveId] = useState(SERVICES[0].id)

  return (
    <section aria-labelledby="services-title" className="bg-beige pt-28 pb-24 md:pt-24 md:pb-32 lg:pt-28 lg:pb-40">
      <div className="page-container lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-8">
        <div className="lg:col-span-6 lg:pt-28 xl:col-span-5">
          <h2
            id="services-title"
            // On tablets the title starts at column 7 (half the width + half a column gap)
            className="text-[2.75rem] leading-[1.05] tracking-[-0.01em] text-charcoal md:ml-[calc(50%+1rem)] md:text-6xl lg:ml-0 lg:text-[4.5rem]"
          >
            <RevealWords parts={TITLE} />
          </h2>

          <div className="mt-16 hidden lg:block">
            <ServiceIndex activeId={activeId} onSelect={setActiveId} />
          </div>

          <div className="mt-10 md:mt-16 lg:hidden">
            <ServiceAccordion />
            <ServicesActions className="mt-6 md:mt-4" />
          </div>
        </div>

        <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:col-start-7 lg:block xl:col-span-5 xl:col-start-8">
          <ServicePhotoStack activeId={activeId} />
        </div>
      </div>
    </section>
  )
}
