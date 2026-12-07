import RevealImage from '@/components/ui/RevealImage'
import { ChapterFooter, ChapterHeading } from './ChapterParts'
import PriceList from './PriceList'

/**
 * «Догляд за обличчям»: the dark, "evening" section in the middle of the page.
 * - Title and description centred, then a wide photo of the treatment.
 * - Tablets and computers: a smaller portrait photo rises onto the bottom edge of the wide one,
 *   with the price list beside it. Phones: the wide photo, then the list (the second photo is hidden).
 */
export default function FacialChapter({ service, background }) {
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={`py-24 text-ivory md:py-32 lg:py-40 ${background}`}
    >
      <div className="page-container">
        <ChapterHeading service={service} tone="dark" align="center" className="max-w-3xl" />

        <RevealImage
          {...service.wideImage}
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="-mx-5 mt-14 aspect-[3/2] md:mx-0 md:mt-20 md:aspect-[16/9] lg:aspect-[2/1]"
          imageClassName="object-[50%_60%]"
        />

        <div className="md:grid md:grid-cols-12 md:items-start md:gap-x-8">
          {/* Hidden on phones; on larger screens it overlaps the wide photo above */}
          <div className="hidden md:col-span-4 md:-mt-24 md:block lg:-mt-32">
            <RevealImage
              {...service.image}
              sizes="(min-width: 1024px) 30vw, 34vw"
              className="relative z-10 aspect-[4/5] w-[88%]"
            />
          </div>

          <div className="mt-12 md:col-span-7 md:col-start-6 md:mt-16 lg:mt-20">
            <PriceList procedures={service.procedures} tone="dark" />
            <ChapterFooter service={service} tone="dark" />
          </div>
        </div>
      </div>
    </section>
  )
}
