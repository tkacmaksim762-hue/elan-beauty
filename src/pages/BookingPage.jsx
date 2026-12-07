import BookingHero from '@/components/booking/BookingHero'
import BookingWizard from '@/components/booking/BookingWizard'

/** «Запис» page: a short title, then the step-by-step booking form. */
export default function BookingPage() {
  return (
    <>
      <BookingHero />
      <BookingWizard />
    </>
  )
}
