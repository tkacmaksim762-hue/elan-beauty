// Days and free hours for the booking form.
//
// All times are the studio's own time (Kyiv), even if the visitor's computer is set to another time zone.
// Which hours are taken comes from the appointment book (utils/bookingApi.js). Without it (demo mode),
// a small formula marks about a third of the hours as taken, always the same ones, and nothing is reserved.

import { OPENING_HOURS } from '@/data/booking'

export const STUDIO_TIME_ZONE = 'Europe/Kyiv'
const SLOT_STEP = 30 // minutes between possible start times
const MIN_NOTICE = 60 // minutes: today's visits can start no sooner than an hour from now
const DEMO_BUSY_SHARE = 35 // demo mode: roughly this percentage of slots looks already booked

const STUDIO_CLOCK = new Intl.DateTimeFormat('en-GB', {
  timeZone: STUDIO_TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

/** What the clock in the studio shows at this moment: { year, month, day, hour, minute }. */
function studioClock(moment) {
  const parts = Object.fromEntries(STUDIO_CLOCK.formatToParts(moment).map(({ type, value }) => [type, Number(value)]))
  return { year: parts.year, month: parts.month, day: parts.day, hour: parts.hour, minute: parts.minute }
}

/** A date as 'YYYY-MM-DD', to keep it in state and compare it. */
export function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

/** 'YYYY-MM-DD' back to a calendar date (used for the weekday, the day number and the month name). */
export function fromDayKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Today in the studio and the next days: `count` calendar dates in a row. */
export function upcomingDays(count, now = new Date()) {
  const { year, month, day } = studioClock(now)
  return Array.from({ length: count }, (_, index) => new Date(year, month - 1, day + index))
}

/** The real moment when the studio's clock shows this day and time ('2026-12-11', '14:30'). */
export function studioMoment(key, time) {
  const [year, month, day] = key.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  // First pretend the studio is on UTC, then shift by the studio's real offset from UTC on that date
  const asIfUtc = Date.UTC(year, month - 1, day, hour, minute)
  const shown = studioClock(new Date(asIfUtc))
  const offset = Date.UTC(shown.year, shown.month - 1, shown.day, shown.hour, shown.minute) - asIfUtc
  return new Date(asIfUtc - offset)
}

/** The other way round: a real moment → the studio's day and time, { date: '2026-12-11', time: '14:30' }. */
export function studioDayAndTime(moment) {
  const { year, month, day, hour, minute } = studioClock(moment)
  return {
    date: dayKey(new Date(year, month - 1, day)),
    time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  }
}

const toTime = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

// Demo mode: the same text always gives the same number from 0 to 99
function stableNumber(text) {
  let hash = 0
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 100003
  return hash % 100
}

/** True when a visit of `duration` minutes from `start` would overlap one of this master's appointments. */
function overlapsBusy(start, duration, specialistId, busyTimes) {
  const end = start.getTime() + duration * 60_000
  return busyTimes.some(
    (busy) => busy.specialistId === specialistId && busy.start.getTime() < end && busy.end.getTime() > start.getTime(),
  )
}

/**
 * Possible start times on that day for a visit of `duration` minutes with this master:
 * [{ time: '10:30', free: true }, …]. A visit must end before the studio closes,
 * and today's times that are too soon are left out.
 * `busyTimes` — taken times from the appointment book; `null` means demo mode.
 */
export function timeSlots(date, duration, specialistId, busyTimes = null, now = new Date()) {
  const { open, close } = OPENING_HOURS[date.getDay()]
  const key = dayKey(date)
  const clock = studioClock(now)
  const isToday = key === dayKey(new Date(clock.year, clock.month - 1, clock.day))
  const earliest = isToday ? clock.hour * 60 + clock.minute + MIN_NOTICE : 0

  const slots = []
  for (let start = open * 60; start + duration <= close * 60; start += SLOT_STEP) {
    if (start < earliest) continue
    const time = toTime(start)
    const free = busyTimes
      ? !overlapsBusy(studioMoment(key, time), duration, specialistId, busyTimes)
      : stableNumber(`${key}|${specialistId}|${time}`) >= DEMO_BUSY_SHARE
    slots.push({ time, free })
  }
  return slots
}

/** Is the chosen day and time still free? (False when someone has just taken it.) */
export function isChoiceFree({ date, time, specialistId }, duration, busyTimes) {
  if (!date || !time || !busyTimes) return true
  return !overlapsBusy(studioMoment(date, time), duration, specialistId, busyTimes)
}
