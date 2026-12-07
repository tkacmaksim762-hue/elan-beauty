import { motion } from 'framer-motion'
import CancelBooking from '@/components/booking/CancelBooking'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'

/** «Скасувати запис» page (/booking/cancel): a short title, then the search-and-cancel form on beige. */
export default function CancelBookingPage() {
  return (
    <>
      <section aria-labelledby="cancel-title" className="page-container pt-16 pb-4 md:pt-24 md:pb-6 lg:pt-32">
        <MixHeading
          as="h1"
          id="cancel-title"
          lead="Скасувати"
          accent="запис"
          size="display"
          trigger="mount"
          delay={0.2}
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_ELEGANT, delay: 0.55 }}
          className="lead-note mt-8 max-w-[28rem] text-brown md:mt-10"
        >
          Введіть код запису та номер телефону, який ви залишали, — ми знайдемо ваш візит.
        </motion.p>
      </section>

      <section aria-label="Пошук і скасування запису" className="bg-beige pt-16 pb-24 md:pt-20 md:pb-32 lg:pb-40">
        <div className="page-container">
          <CancelBooking />
        </div>
      </section>
    </>
  )
}
