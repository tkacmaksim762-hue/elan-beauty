import { motion } from 'framer-motion'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import ServicesHeroImage from './ServicesHeroImage'

// Soft fade-and-rise for the smaller text elements.
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_ELEGANT, delay },
})

/**
 * First screen of the «Послуги» page.
 * - Computers: text on the left, a wide photo on the right reaching the screen edge.
 *   The screen height leaves room for the category bar below, so it is visible straight away.
 * - Tablets and phones: text first, then the photo across the full width.
 */
export default function ServicesHero() {
  return (
    <section
      aria-labelledby="services-title"
      className="relative flex flex-col lg:block lg:h-[clamp(34rem,calc(100svh-6rem-4rem),48rem)]"
    >
      <div className="page-container pt-10 pb-12 md:pt-14 md:pb-16 lg:grid lg:h-full lg:grid-cols-12 lg:gap-x-8 lg:pt-8 lg:pb-14">
        {/* On computers the text sits at the bottom, level with the bottom edge of the photo */}
        <div className="flex flex-col lg:col-span-5 lg:h-full lg:justify-end">
          <MixHeading
            as="h1"
            id="services-title"
            lead="Ритуали"
            accent="догляду"
            size="display"
            trigger="mount"
            delay={0.35}
          />

          <motion.p {...fadeUp(0.7)} className="lead-note mt-6 max-w-[26rem] text-brown md:mt-8">
            П’ять напрямів, одна філософія: неспішний догляд, підібраний саме для вас. Для кожної процедури вказано
            вартість.
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mt-10">
            <ButtonLink to={ROUTES.booking} variant="solid" className="w-full md:w-auto">
              Записатися
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Computers: a 4:3 frame aligned with the bottom of the text, so the 3:2 photo is barely cropped */}
      <ServicesHeroImage className="aspect-[4/5] w-full md:aspect-[3/2] lg:absolute lg:right-0 lg:bottom-14 lg:aspect-[4/3] lg:max-h-[calc(100%-5.5rem)] lg:w-[54vw]" />
    </section>
  )
}
