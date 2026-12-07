// Data of the «Запис» page.
//
// Taken hours come from the appointment book in Supabase (utils/bookingApi.js, supabase/schema.sql).
// Without it (demo mode) they are made up in src/utils/schedule.js, and a booking is never saved.

import { SERVICES } from './services'
import { TEAM } from './team'

/** The free consultation: offered only in the booking form, not on the «Послуги» page. */
const CONSULTATION = {
  id: 'consultation',
  title: 'Консультація',
  procedures: [
    {
      title: 'Консультація з догляду',
      description: 'Розповімо, які процедури підійдуть саме вам, і складемо план догляду.',
      duration: 30,
      price: 0,
    },
  ],
}

/** What can be booked: every service category from the price list, plus the consultation. */
export const BOOKING_CATEGORIES = [
  ...SERVICES.map(({ id, title, procedures }) => ({ id, title, procedures })),
  CONSULTATION,
]

/** Team members who do procedures of this category. */
export const mastersFor = (categoryId) => TEAM.filter((member) => member.services.includes(categoryId))

/**
 * Opening hours by day of the week (0 = Sunday … 6 = Saturday), in whole hours.
 * Must match the hours shown in src/data/studio.js (Пн – Пт 09:00 – 21:00, Сб – Нд 10:00 – 19:00).
 */
export const OPENING_HOURS = {
  0: { open: 10, close: 19 },
  1: { open: 9, close: 21 },
  2: { open: 9, close: 21 },
  3: { open: 9, close: 21 },
  4: { open: 9, close: 21 },
  5: { open: 9, close: 21 },
  6: { open: 10, close: 19 },
}

/** How many days ahead a visit can be booked. */
export const BOOKING_DAYS_AHEAD = 14
