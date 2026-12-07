import { motion } from 'framer-motion'
import ArrowLink from '@/components/ui/ArrowLink'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { LIVE_BOOKING } from '@/utils/bookingApi'

/**
 * Title of the «Запис» page: short, so the form starts close to the top of the screen.
 * With the appointment book connected, a small link leads to «Скасувати запис» for those already booked.
 */
export default function BookingHero() {
  return (
    <section aria-labelledby="booking-title" className="page-container pt-16 pb-4 md:pt-24 md:pb-6 lg:pt-32">
      <MixHeading
        as="h1"
        id="booking-title"
        lead="Ваш час"
        accent="для себе"
        size="display"
        trigger="mount"
        delay={0.35}
      />
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_ELEGANT, delay: 0.7 }}
        className="lead-note mt-8 max-w-[28rem] text-brown md:mt-10"
      >
        Оберіть процедуру, майстриню й зручний час — це займе кілька хвилин.
      </motion.p>
      {LIVE_BOOKING && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_ELEGANT, delay: 0.9 }}
          className="mt-6 flex flex-wrap items-center gap-x-4 text-sm text-brown"
        >
          Вже записані?
          <ArrowLink to={ROUTES.cancelBooking}>Скасувати запис</ArrowLink>
        </motion.p>
      )}
    </section>
  )
}
