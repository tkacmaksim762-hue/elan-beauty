import Button from '@/components/ui/Button'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import StudioPhone from '@/components/ui/StudioPhone'
import { ROUTES } from '@/constants/routes'
import useFocusOnMount from '@/hooks/useFocusOnMount'
import BookingCode from './BookingCode'
import { formatVisitDate } from './visit'
import VisitSummary from './VisitSummary'

/**
 * The screen after «Записатися».
 * - `isSaved`: the visit is in the studio's appointment book; the text says when to come, and `savedBooking.code`
 *   (with the phone number) lets the client cancel it online.
 * - Demo mode (no appointment book connected): it says honestly that nothing was sent,
 *   and gives the phone number for a real booking.
 */
export default function BookingConfirmation({ visit, choice, name, isSaved, savedBooking, onRestart, focusOnMount }) {
  useFocusOnMount('booking-step-title', focusOnMount)
  // Only the first name, so a long full name doesn't overflow the heading
  const firstName = name.trim().split(/\s+/)[0]

  return (
    <div className="mx-auto flex max-w-[42rem] flex-col items-center text-center">
      <MixHeading
        id="booking-step-title"
        tabIndex={-1}
        lead="Дякуємо,"
        accent={`${firstName}!`}
        align="center"
        size="section"
        trigger="mount"
        className="outline-none"
      />

      <VisitSummary visit={visit} choice={choice} className="mt-12 w-full text-left" />
      {isSaved && savedBooking?.code && (
        <BookingCode code={savedBooking.code} smsSent={savedBooking.smsSent} className="mt-4 w-full" />
      )}

      <p className="mt-8 max-w-[34rem] text-[15px] leading-[1.75] text-pretty text-brown md:text-base">
        {isSaved ? (
          <>
            Ваш запис збережено: чекаємо на вас {formatVisitDate(choice.date)} о {choice.time}. Якщо плани зміняться,
            скасуйте візит онлайн за кодом або зателефонуйте нам: <StudioPhone className="text-charcoal" />.
          </>
        ) : (
          'Це демонстраційний сайт для портфоліо: вашу заявку не надіслано й ніде не збережено.'
        )}
      </p>

      <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
        <ButtonLink to={ROUTES.home} variant="solid">
          На головну
        </ButtonLink>
        <Button variant="outline" onClick={onRestart}>
          Новий запис
        </Button>
      </div>
    </div>
  )
}
