import { motion } from 'framer-motion'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'

/** Opening of the «Команда» page: the title on the left, a short note set lower on the right. */
export default function TeamHero() {
  return (
    <section aria-labelledby="team-title" className="page-container pt-16 md:pt-24 lg:pt-32">
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8">
        <div className="lg:col-span-7">
          <MixHeading
            as="h1"
            id="team-title"
            lead="Наші"
            accent="майстрині"
            size="display"
            trigger="mount"
            delay={0.35}
          />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_ELEGANT, delay: 0.7 }}
          className="lead-note max-w-[26rem] text-brown lg:col-span-4 lg:col-start-9 lg:pb-2"
        >
          Шість майстринь, кожна у своїй справі. Нас об’єднує неспішний підхід і увага до деталей.
        </motion.p>
      </div>
    </section>
  )
}
