import RevealImage from '@/components/ui/RevealImage'
import { ChapterFooter, ChapterHeading } from './ChapterParts'
import PriceList from './PriceList'

/** One column: photo, heading, price list and booking button. */
function PairedColumn({ service, photoClassName, className = '' }) {
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className={className}>
      <RevealImage
        {...service.image}
        sizes="(min-width: 768px) 34vw, 80vw"
        className={`aspect-[4/5] ${photoClassName}`}
      />
      <ChapterHeading service={service} className="mt-12 md:mt-14" />
      <div className="mt-12">
        <PriceList procedures={service.procedures} />
      </div>
      <ChapterFooter service={service} />
    </section>
  )
}

/**
 * Two related categories side by side (brows and lashes).
 * - Tablets and computers: two columns; the second starts lower, like a magazine spread.
 * - Phones: one under the other, photos reaching opposite screen edges.
 * Each column keeps its own id, so the category bar can link to it.
 */
export default function PairedChapters({ first, second, background }) {
  return (
    <div className={`py-24 md:py-32 lg:py-40 ${background}`}>
      <div className="page-container">
        <div className="flex flex-col md:grid md:grid-cols-2 md:items-start md:gap-x-10 lg:gap-x-20">
          <PairedColumn service={first} photoClassName="-ml-5 w-[80%] md:ml-0 md:w-[78%]" />
          <PairedColumn
            service={second}
            photoClassName="-mr-5 w-[80%] self-end md:mr-0 md:ml-auto md:w-[78%]"
            className="mt-28 flex flex-col md:mt-32"
          />
        </div>
      </div>
    </div>
  )
}
