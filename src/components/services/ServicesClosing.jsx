import { motion } from 'framer-motion'
import candles640 from '@/assets/images/principles/candles-640.webp'
import candles960 from '@/assets/images/principles/candles-960.webp'
import candles1400 from '@/assets/images/principles/candles-1400.webp'
import ButtonLink from '@/components/ui/ButtonLink'
import RevealImage from '@/components/ui/RevealImage'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'

// The same candle photo as on the home page («Чому обирають ÉLAN»).
const PHOTO = {
  src: candles960,
  srcSet: `${candles640} 640w, ${candles960} 960w, ${candles1400} 1400w`,
  sizes: '(min-width: 768px) 38vw, 80vw',
  width: 960,
  height: 1200,
  alt: 'Запалені воскові свічки на дерев’яному столі в м’якому вечірньому світлі',
}

/**
 * Closing invitation of the «Послуги» page: book a visit, or ask for advice first.
 * The consultation button leads to the contacts page (it is not a separate service).
 */
export default function ServicesClosing({ background }) {
  return (
    <section
      aria-labelledby="services-closing-title"
      className={`pt-32 pb-24 md:pb-32 lg:pt-40 lg:pb-40 ${background}`}
    >
      <div className="page-container">
        <div className="flex flex-col md:grid md:grid-cols-12 md:items-center md:gap-x-8">
          <RevealImage
            {...PHOTO}
            reveal="none"
            className="aspect-[4/5] w-[80%] md:col-span-5 md:w-auto lg:col-span-4 lg:col-start-2"
          />

          <div className="mt-14 md:col-span-6 md:col-start-7 md:mt-0">
            <MixHeading id="services-closing-title" lead="Не знаєте, що" accent="обрати?" className="max-w-[12ch]" />
            <motion.p {...fadeUpOnView(0.1)} className="lead-note mt-8 max-w-[28rem] text-brown">
              Розкажіть про свої побажання — майстер допоможе підібрати догляд і підкаже, скільки часу він займе.
            </motion.p>
            <motion.div {...fadeUpOnView(0.2)} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink to={ROUTES.booking} variant="solid">
                Записатися
              </ButtonLink>
              <ButtonLink to={ROUTES.contact}>Консультація</ButtonLink>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
