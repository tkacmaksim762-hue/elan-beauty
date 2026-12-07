import { motion } from 'framer-motion'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'

/** Opening of the «Галерея» page: a large title on the left, a short note set lower on the right. */
export default function GalleryHero() {
  return (
    <section aria-labelledby="gallery-title" className="page-container pt-16 md:pt-24 lg:pt-32">
      <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:items-end md:gap-x-8">
        <div className="md:col-span-7">
          <MixHeading
            as="h1"
            id="gallery-title"
            lead="Моменти"
            accent="догляду"
            size="display"
            trigger="mount"
            delay={0.35}
          />
        </div>
        <motion.p
          {...fadeUpOnView(0.2)}
          className="lead-note max-w-[26rem] text-brown md:col-span-4 md:col-start-9 md:pb-2"
        >
          Настрій, з яким ми працюємо: м’яке світло, натуральні текстури й увага до кожної деталі.
        </motion.p>
      </div>
    </section>
  )
}
