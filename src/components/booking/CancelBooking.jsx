import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import ButtonLink from '@/components/ui/ButtonLink'
import FormField from '@/components/ui/FormField'
import StudioPhone from '@/components/ui/StudioPhone'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { TEAM } from '@/data/team'
import { CANCEL_NOTICE_HOURS, LIVE_BOOKING, cancelBooking, findBooking } from '@/utils/bookingApi'
import { studioDayAndTime } from '@/utils/schedule'
import { CAN_SEND_FROM_SITE, sendStudioEmail } from '@/utils/studioEmail'
import { formatBookingCode, formatVisitDate } from './visit'
import VisitSummary from './VisitSummary'

const FADE = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.35, ease: EASE_ELEGANT },
}

const NOTE = 'max-w-[34rem] text-[15px] leading-[1.75] text-pretty text-brown md:text-base'

const phoneLink = <StudioPhone className="text-charcoal" />

/** A found visit in the shape VisitSummary understands. */
function toSummary(booking) {
  const { date, time } = studioDayAndTime(booking.start)
  return {
    visit: {
      procedure: { title: booking.procedure },
      addons: booking.addons.map((title) => ({ title })),
      master: TEAM.find((member) => member.id === booking.specialistId) ?? null,
      duration: Math.round((booking.end - booking.start) / 60000),
      price: booking.price,
    },
    choice: { date, time },
  }
}

function validate({ code, phone }) {
  const errors = {}
  if (code.replace(/[^a-z0-9]/gi, '').length < 6) errors.code = 'Вкажіть код запису, наприклад ELAN-7K3M9Q.'
  if (phone.replace(/\D/g, '').length < 10) errors.phone = 'Вкажіть номер телефону, який ви залишали під час запису.'
  return errors
}

/**
 * «Скасувати запис»: the client enters the visit's code and her phone number, sees the visit and cancels it.
 * Steps: search → found (cancel / keep) → cancelled. Visits less than 3 hours away can be cancelled only by phone.
 * The studio gets an e-mail about every cancellation. Without the appointment book (demo mode) it explains
 * that cancelling works by phone.
 */
export default function CancelBooking() {
  const [values, setValues] = useState({ code: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [booking, setBooking] = useState(null)
  const [stage, setStage] = useState('search') // search | found | cancelled
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState('')

  if (!LIVE_BOOKING) {
    return (
      <p className={NOTE}>
        Онлайн-скасування стане доступним, коли сайт буде підключено до журналу записів. Зараз, щоб скасувати чи
        перенести візит, зателефонуйте нам: {phoneLink}.
      </p>
    )
  }

  const change = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setMessage('')
  }

  const search = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }
    setIsBusy(true)
    setMessage('')
    try {
      const result = await findBooking(values.code, values.phone)
      if (result) {
        setBooking(result)
        setStage('found')
      } else {
        setMessage('Не знайшли запис із таким кодом і номером телефону. Перевірте, будь ласка, дані.')
      }
    } catch {
      setMessage('Не вдалося перевірити запис. Спробуйте ще раз або зателефонуйте нам.')
    } finally {
      setIsBusy(false)
    }
  }

  const cancel = async () => {
    setIsBusy(true)
    setMessage('')
    try {
      await cancelBooking(values.code, values.phone)
      setStage('cancelled')
      if (CAN_SEND_FROM_SITE) {
        const { visit, choice } = toSummary(booking)
        const when = `${formatVisitDate(choice.date)}, ${choice.time}`
        sendStudioEmail(`Скасовано запис: ${booking.procedure}, ${when}`, {
          'Код запису': formatBookingCode(booking.code),
          Коли: when,
          Майстриня: visit.master?.name ?? booking.specialistId,
          Процедура: booking.procedure,
          'Телефон клієнтки': values.phone.trim(),
        }).catch(() => {})
      }
    } catch (error) {
      if (error.kind === 'tooLate') {
        setBooking((current) => ({ ...current, canCancel: false }))
      } else {
        setMessage('Не вдалося скасувати запис. Спробуйте ще раз або зателефонуйте нам.')
      }
    } finally {
      setIsBusy(false)
    }
  }

  const startOver = () => {
    setBooking(null)
    setStage('search')
    setMessage('')
  }

  const summary = booking ? toSummary(booking) : null

  return (
    <AnimatePresence mode="wait" initial={false}>
      {stage === 'search' && (
        <motion.form
          key="search"
          {...FADE}
          noValidate
          onSubmit={search}
          aria-label="Пошук запису"
          className="max-w-[40rem]"
        >
          <div className="flex flex-col gap-9 sm:grid sm:grid-cols-2 sm:gap-x-8">
            <FormField
              id="code"
              label="Код запису"
              placeholder="ELAN-7K3M9Q"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={values.code}
              onChange={change}
              error={errors.code}
            />
            <FormField
              id="phone"
              label="Телефон"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+380"
              value={values.phone}
              onChange={change}
              error={errors.phone}
            />
          </div>
          <p aria-live="polite" className="mt-8 min-h-6 text-sm text-brown">
            {message && (
              <>
                <span aria-hidden="true">— </span>
                {message}
              </>
            )}
          </p>
          <Button
            type="submit"
            disabled={isBusy}
            className="mt-4 w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto"
          >
            {isBusy ? 'Шукаємо…' : 'Знайти запис'}
          </Button>
        </motion.form>
      )}

      {stage === 'found' && summary && (
        <motion.div key="found" {...FADE} className="max-w-[40rem]">
          <VisitSummary visit={summary.visit} choice={summary.choice} />

          {booking.status === 'cancelled' ? (
            <p className={`mt-8 ${NOTE}`}>Цей запис уже скасовано — час вільний для інших гостей.</p>
          ) : booking.canCancel ? (
            <p className={`mt-8 ${NOTE}`}>
              Скасувати цей візит? Час звільниться, і на нього зможе записатися хтось інший.
            </p>
          ) : (
            <p className={`mt-8 ${NOTE}`}>
              До візиту менше {CANCEL_NOTICE_HOURS} годин, тому скасувати його онлайн уже не можна. Будь ласка,
              зателефонуйте нам: {phoneLink}.
            </p>
          )}

          <p aria-live="polite" className="mt-4 min-h-6 text-sm text-brown">
            {message && (
              <>
                <span aria-hidden="true">— </span>
                {message}
              </>
            )}
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            {booking.status !== 'cancelled' && booking.canCancel && (
              <Button onClick={cancel} disabled={isBusy} className="disabled:cursor-wait disabled:opacity-60">
                {isBusy ? 'Скасовуємо…' : 'Скасувати візит'}
              </Button>
            )}
            <Button variant="outline" onClick={startOver}>
              {booking.status !== 'cancelled' && booking.canCancel ? 'Ні, залишити запис' : 'Інший запис'}
            </Button>
          </div>
        </motion.div>
      )}

      {stage === 'cancelled' && (
        <motion.div key="cancelled" {...FADE} role="status" className="max-w-[40rem]">
          <p className="font-serif text-[2rem] leading-[1.15] text-charcoal md:text-[2.5rem]">Запис скасовано</p>
          <p className={`mt-6 ${NOTE}`}>
            Час звільнено. Будемо раді бачити вас іншим разом — оберіть новий зручний день, коли забажаєте.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink to={ROUTES.booking} variant="solid">
              Записатися знову
            </ButtonLink>
            <ButtonLink to={ROUTES.home}>На головну</ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
