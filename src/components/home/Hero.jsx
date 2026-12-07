import { motion } from 'framer-motion'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import HeroImage from './HeroImage'

// Soft fade-and-rise used for the smaller text elements.
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_ELEGANT, delay },
})

/**
 * Home page hero: a full-width, candle-lit spa photo under a warm dark shade,
 * with a large light title, a short line of text and two buttons in the centre.
 * It fills the screen below the header (with a sensible minimum height).
 */
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-[calc(100svh-4rem)] min-h-[34rem] items-center justify-center lg:h-[calc(100svh-6rem)] lg:min-h-[38rem]"
    >
      <HeroImage />

      <div className="relative page-container flex flex-col items-center py-16 text-center">
        <MixHeading
          as="h1"
          id="hero-title"
          lead="Мистецтво бути"
          accent="собою"
          size="display"
          tone="dark"
          align="center"
          trigger="mount"
          delay={0.45}
        />

        <motion.p {...fadeUp(0.85)} className="lead-note mt-6 max-w-[28rem] text-beige md:mt-8">
          Догляд, що підкреслює вашу природну красу: без поспіху, без зайвого, з увагою до кожної деталі.
        </motion.p>

        <motion.div {...fadeUp(1)} className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row md:mt-12">
          <ButtonLink to={ROUTES.booking} variant="light">
            Записатися
          </ButtonLink>
          <ButtonLink to={ROUTES.services} variant="outlineLight">
            Наші послуги
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  )
}
