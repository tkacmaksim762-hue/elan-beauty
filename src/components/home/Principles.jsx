import { motion } from 'framer-motion'
import candles640 from '@/assets/images/principles/candles-640.webp'
import candles960 from '@/assets/images/principles/candles-960.webp'
import candles1400 from '@/assets/images/principles/candles-1400.webp'
import RevealImage from '@/components/ui/RevealImage'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'

// Each title is split like the section headings: a capital word and an italic continuation.
const PRINCIPLES = [
  {
    lead: 'Догляд',
    accent: 'створений для вас',
    text: 'Ми враховуємо ваші побажання, особливості та звички, щоб кожна процедура відповідала саме вам.',
  },
  {
    lead: 'Майстерність',
    accent: 'у кожній деталі',
    text: 'Уважність, професійний підхід і прагнення до постійного вдосконалення.',
  },
  {
    lead: 'Безпека',
    accent: 'понад усе',
    text: 'Чистота робочого простору, належна обробка та стерилізація інструментів.',
  },
  {
    lead: 'Якість',
    accent: 'якій довіряємо',
    text: 'Професійні засоби й матеріали, ретельно підібрані для процедур.',
  },
  {
    lead: 'Час',
    accent: 'для себе',
    text: 'Спокійна атмосфера, уважний сервіс і жодного зайвого поспіху.',
  },
]

const CARE_PHOTO = {
  src: candles960,
  srcSet: `${candles640} 640w, ${candles960} 960w, ${candles1400} 1400w`,
  sizes: '(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 70vw',
  width: 960,
  height: 1200,
  alt: 'Запалені воскові свічки на дерев’яному столі в м’якому вечірньому світлі',
}

/**
 * Home page section «Чому обирають ÉLAN»: the title and five principles on the right,
 * a warm candle-lit detail photo on the left.
 *
 * The warm, dark section of the home page: solid Warm Brown with clean edges above and below
 * (the gallery preview below is Beige).
 * The BrandIntro photo above overlaps the top-left of this section by 64px (phone) /
 * 120px (tablet+), so the title sits on the right and the top padding is larger than that overlap.
 */
export default function Principles() {
  return (
    <section aria-labelledby="principles-title" className="bg-brown pt-24 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-40">
      <div className="page-container">
        <div className="flex flex-col md:grid md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            <MixHeading
              id="principles-title"
              lead="Деталі, з яких складається"
              accent="довіра"
              tone="dark"
              className="max-w-[14ch]"
            />
          </div>

          {/* On tablets and computers the photo stays in view while the list scrolls past */}
          <div className="mt-12 w-[70%] md:col-span-5 md:row-start-2 md:mt-20 md:w-auto lg:col-span-4 lg:mt-24">
            <RevealImage {...CARE_PHOTO} reveal="fade" className="aspect-[4/5] md:sticky md:top-32" />
          </div>

          {/* Rows between hairlines. With a mouse, a row softly lightens from the left
              and the little rose line beside its title grows to the left. */}
          <ul className="mt-14 md:col-span-6 md:col-start-7 md:row-start-2 md:mt-20 lg:col-span-7 lg:col-start-6 lg:mt-24">
            {PRINCIPLES.map(({ lead, accent, text }, index) => (
              <motion.li
                key={lead}
                {...fadeUpOnView(index * 0.08)}
                className="group relative isolate border-b border-ivory/15 py-8 first:border-t md:py-10 lg:-mx-4 lg:px-4 xl:grid xl:grid-cols-7 xl:gap-x-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ivory/[0.07] transition-transform duration-700 ease-elegant group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <h3 className="xl:col-span-3">
                  <span className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="h-px w-6 shrink-0 origin-right bg-rose transition-transform duration-700 ease-elegant group-hover:scale-x-[1.6] motion-reduce:transition-none"
                    />
                    <span className="font-sans text-[1.25rem] leading-none font-semibold tracking-[-0.01em] text-ivory uppercase md:text-[1.375rem]">
                      {lead}
                    </span>
                  </span>
                  <span className="sr-only"> </span>
                  <span className="mt-1 block pl-10 font-serif text-[1.625rem] leading-[1.15] text-beige italic md:text-[1.875rem]">
                    {accent}
                  </span>
                </h3>
                <p className="mt-4 pl-10 text-[15px] leading-[1.75] text-pretty text-beige/85 md:text-base xl:col-span-4 xl:mt-0 xl:pt-1 xl:pl-0">
                  {text}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
