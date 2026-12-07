import { formatDuration } from '@/utils/format'
import { formatVisitDate, formatVisitPrice } from './visit'

const EMPTY = <span className="text-brown/50">—</span>

/**
 * «Ваш візит»: what has been chosen so far, with the total length and price.
 * Updates with every choice; screen readers hear only the new total (aria-live), not the whole list.
 */
export default function VisitSummary({ visit, choice, className = '' }) {
  const { procedure, addons, master, duration, price } = visit
  const rows = [
    {
      label: 'Процедура',
      value: procedure ? (
        <>
          {procedure.title}
          {addons.map((addon) => (
            <span key={addon.title} className="block text-sm text-brown">
              + {addon.title}
            </span>
          ))}
        </>
      ) : (
        EMPTY
      ),
    },
    { label: 'Майстриня', value: master ? master.name : EMPTY },
    {
      label: 'Дата і час',
      value: choice.date ? (
        <>
          <span className="first-letter:uppercase">{formatVisitDate(choice.date)}</span>
          {choice.time && <span className="whitespace-nowrap">, {choice.time}</span>}
        </>
      ) : (
        EMPTY
      ),
    },
  ]

  return (
    <div className={`border border-charcoal/15 bg-ivory/50 p-6 md:p-8 ${className}`}>
      <p className="text-[11px] font-semibold tracking-[0.24em] text-brown uppercase md:text-xs">Ваш візит</p>
      <dl className="mt-4">
        {rows.map(({ label, value }) => (
          <div key={label} className="border-b border-charcoal/10 py-4">
            <dt className="text-[13px] text-brown">{label}</dt>
            <dd className="mt-1 text-base leading-[1.5] text-charcoal">{value}</dd>
          </div>
        ))}
      </dl>
      <p aria-live="polite" className="mt-5 flex items-baseline justify-between gap-4">
        <span className="text-[13px] text-brown">
          Разом{duration ? <span className="whitespace-nowrap"> · {formatDuration(duration)}</span> : null}
        </span>
        <span className="font-serif text-[1.75rem] leading-none whitespace-nowrap text-charcoal lining-nums">
          {procedure ? formatVisitPrice(price) : '—'}
        </span>
      </p>
    </div>
  )
}
