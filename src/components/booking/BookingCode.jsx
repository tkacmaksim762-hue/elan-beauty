import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { CANCEL_NOTICE_HOURS } from '@/utils/bookingApi'
import { formatBookingCode } from './visit'

/**
 * The visit's code on the confirmation screen («ELAN-7K3M9Q»), with a copy button and a note:
 * the code and the phone number are what the client needs to cancel the visit online.
 * `smsSent`: the code has also been sent to her phone, so the note says so.
 */
export default function BookingCode({ code, smsSent = false, className = '' }) {
  const [copied, setCopied] = useState(false)
  const shown = formatBookingCode(code)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shown)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Copying can be blocked by the browser; the code stays on screen to write down
    }
  }

  return (
    <div className={`border border-charcoal/15 bg-ivory/50 p-6 text-left md:p-8 ${className}`}>
      <p className="text-[11px] font-semibold tracking-[0.24em] text-brown uppercase md:text-xs">Код вашого запису</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="font-serif text-[2rem] leading-none tracking-[0.06em] text-charcoal lining-nums md:text-[2.5rem]">
          {shown}
        </p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-2 py-2 text-xs font-medium tracking-[0.16em] text-brown uppercase transition-colors duration-300 hover:text-charcoal"
        >
          {copied ? (
            <Check aria-hidden="true" strokeWidth={1.25} className="size-4" />
          ) : (
            <Copy aria-hidden="true" strokeWidth={1.25} className="size-4" />
          )}
          <span aria-live="polite">{copied ? 'Скопійовано' : 'Копіювати'}</span>
        </button>
      </div>
      <p className="mt-5 text-sm leading-[1.6] text-pretty text-brown">
        {smsSent ? 'Ми також надіслали його вам в SMS.' : 'Збережіть його.'} Щоб скасувати візит, відкрийте{' '}
        <Link to={ROUTES.cancelBooking} className="link-underline text-charcoal">
          «Скасувати запис»
        </Link>{' '}
        і введіть код та свій номер телефону — не пізніше ніж за {CANCEL_NOTICE_HOURS} години до візиту.
      </p>
    </div>
  )
}
