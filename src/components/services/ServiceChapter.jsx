import RevealImage from '@/components/ui/RevealImage'
import { ChapterFooter, ChapterHeading } from './ChapterParts'
import PriceList from './PriceList'

// Where the photo sits. The photo always reaches the screen edge on its side.
const LAYOUTS = {
  'photo-left': {
    photo:
      '-ml-5 w-[88%] md:col-span-5 md:col-start-1 md:-ml-10 md:w-auto xl:-ml-16 min-[1440px]:ml-[calc((1440px-100vw)/2-4rem)]',
    // Tablets: one column wider, so procedure names fit on one line
    text: 'md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7',
  },
  'photo-right': {
    photo:
      '-mr-5 w-[88%] self-end md:col-span-5 md:self-start md:col-start-8 md:-mr-10 md:w-auto xl:-mr-16 min-[1440px]:mr-[calc((1440px-100vw)/2-4rem)]',
    text: 'md:col-span-7 md:col-start-1 md:row-start-1 lg:col-span-6',
  },
}

/**
 * One category of the «Послуги» page with a photo on one side (manicure, pedicure).
 * - Computers and tablets: the photo stays in view (sticky) while the price list scrolls past it.
 * - Phones: the photo first, reaching one screen edge, then the text and the price list.
 */
export default function ServiceChapter({ service, layout = 'photo-left', background }) {
  const positions = LAYOUTS[layout]

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={`py-24 md:py-32 lg:py-40 ${background}`}
    >
      <div className="page-container">
        <div className="flex flex-col md:grid md:grid-cols-12 md:items-start md:gap-x-8">
          <RevealImage
            {...service.image}
            sizes="(min-width: 768px) 42vw, 88vw"
            // Sticky offset leaves room for the header and the category bar above the photo
            className={`aspect-[4/5] md:sticky md:top-32 lg:top-44 ${positions.photo}`}
          />

          <div className={`mt-14 md:mt-0 ${positions.text}`}>
            <ChapterHeading service={service} />
            <div className="mt-12 md:mt-14">
              <PriceList procedures={service.procedures} />
            </div>
            <ChapterFooter service={service} />
          </div>
        </div>
      </div>
    </section>
  )
}
