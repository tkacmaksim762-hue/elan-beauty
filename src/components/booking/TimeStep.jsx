import { useMemo } from 'react'
import StudioPhone from '@/components/ui/StudioPhone'
import { BOOKING_DAYS_AHEAD } from '@/data/booking'
import { dayKey, timeSlots, upcomingDays } from '@/utils/schedule'
import { formatVisitDate } from './visit'

const WEEKDAY = new Intl.DateTimeFormat('uk-UA', { weekday: 'short' })
const MONTH = new Intl.DateTimeFormat('uk-UA', { month: 'short' })

const SELECTED = 'border-charcoal bg-charcoal text-ivory'
const IDLE = 'border-charcoal/15 text-charcoal hover:border-charcoal'
const UNAVAILABLE = 'cursor-not-allowed border-charcoal/10 text-brown/40'

/**
 * Step «Дата і час».
 * - Days: the next two weeks. Phones scroll them sideways; larger screens show two rows of seven.
 *   A day without any free time can't be chosen.
 * - Times: every half hour while the studio is open; the visit must end before closing.
 *   Busy times stay visible but crossed out, so the day's rhythm is clear.
 * - Live mode: taken times come from the appointment book and refresh on their own (`busyTimes`);
 *   while they load, or if they can't be loaded, a short note is shown instead (`busyStatus`).
 */
export default function TimeStep({ choice, duration, busyTimes, busyStatus, onRetry, takenMeanwhile, onDate, onTime }) {
  // Each day with its slots, worked out again when the procedure, the master or the taken times change
  const days = useMemo(
    () =>
      upcomingDays(BOOKING_DAYS_AHEAD).map((date) => {
        const slots = timeSlots(date, duration, choice.specialistId, busyTimes)
        return { date, key: dayKey(date), slots, hasFree: slots.some((slot) => slot.free) }
      }),
    [duration, choice.specialistId, busyTimes],
  )
  const selectedDay = days.find((day) => day.key === choice.date)

  if (busyStatus === 'loading') {
    return (
      <p role="status" className="text-[15px] leading-[1.7] text-brown md:text-base">
        Перевіряємо вільний час…
      </p>
    )
  }

  if (busyStatus === 'error') {
    return (
      <div role="alert" className="max-w-[34rem] text-[15px] leading-[1.7] text-brown md:text-base">
        <p>
          Не вдалося завантажити розклад. Перевірте з’єднання з інтернетом і спробуйте ще раз — або зателефонуйте нам:{' '}
          <StudioPhone className="text-charcoal" />.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 cursor-pointer text-xs font-medium tracking-[0.16em] text-charcoal uppercase underline-offset-4 hover:underline"
        >
          Спробувати ще раз
        </button>
      </div>
    )
  }

  return (
    <div>
      <div role="group" aria-label="День візиту">
        <ul className="-mx-5 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {days.map(({ date, key, hasFree }) => {
            const isSelected = key === choice.date
            return (
              <li key={key} className="w-[4.5rem] shrink-0 snap-start sm:w-auto">
                <button
                  type="button"
                  onClick={() => onDate(key)}
                  disabled={!hasFree}
                  aria-pressed={isSelected}
                  aria-label={`${formatVisitDate(key)}${hasFree ? '' : ' — немає вільного часу'}`}
                  className={`flex w-full cursor-pointer flex-col items-center border py-3 transition-colors duration-300 ${
                    isSelected ? SELECTED : hasFree ? IDLE : UNAVAILABLE
                  }`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">{WEEKDAY.format(date)}</span>
                  <span className="mt-1 font-serif text-[1.75rem] leading-none lining-nums">{date.getDate()}</span>
                  <span className="mt-1 text-[11px] tracking-[0.08em]">{MONTH.format(date)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-10 md:mt-12">
        {selectedDay ? (
          <div role="group" aria-labelledby="slots-title">
            <p id="slots-title" className="text-[11px] font-semibold tracking-[0.2em] text-brown uppercase md:text-xs">
              Вільний час · {formatVisitDate(selectedDay.key)}
            </p>
            <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {selectedDay.slots.map(({ time, free }) => {
                const isSelected = time === choice.time && free
                return (
                  <li key={time}>
                    <button
                      type="button"
                      onClick={() => onTime(time)}
                      disabled={!free}
                      aria-pressed={isSelected}
                      aria-label={free ? time : `${time} — зайнято`}
                      className={`w-full cursor-pointer border py-3 text-[15px] tabular-nums transition-colors duration-300 ${
                        isSelected ? SELECTED : free ? IDLE : `${UNAVAILABLE} line-through`
                      }`}
                    >
                      {time}
                    </button>
                  </li>
                )
              })}
            </ul>
            {takenMeanwhile && (
              <p role="alert" className="mt-5 text-sm text-brown">
                <span aria-hidden="true">— </span>
                Час {choice.time} щойно зайняли. Оберіть, будь ласка, інший.
              </p>
            )}
          </div>
        ) : (
          <p className="text-[15px] leading-[1.7] text-brown md:text-base">Оберіть день, щоб побачити вільний час.</p>
        )}
      </div>
    </div>
  )
}
