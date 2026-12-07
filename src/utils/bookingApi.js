// Talks to the studio's appointment book in Supabase (see supabase/schema.sql).
//
// The site never reads the appointments themselves (names, phones): it asks which times are taken (`busy_times`),
// adds new appointments (`create_booking`), and lets a client find and cancel her own visit by its code and her
// phone number (`find_booking`, `cancel_booking`). All of them are database functions that check everything.
//
// Settings come from `.env.local`: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. The publishable key is
// meant to be public. Without them the booking form works in demo mode (nothing is saved).

const API_URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '')
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** True when the real appointment book is connected. */
export const LIVE_BOOKING = Boolean(API_URL && KEY)

/** How many hours before a visit it can still be cancelled online (the same rule is in supabase/schema.sql). */
export const CANCEL_NOTICE_HOURS = 3

/**
 * Why a request failed: 'taken' (someone was faster), 'notFound' (no visit with this code and phone),
 * 'tooLate' (too close to the visit to cancel online), 'invalid' (the data was refused) or 'network'.
 */
export class BookingError extends Error {
  constructor(kind, message) {
    super(message)
    this.kind = kind
  }
}

// New keys (sb_publishable_…) go only in the `apikey` header; old "anon" keys are also sent as a Bearer token
const headers = () => ({
  apikey: KEY,
  ...(KEY?.startsWith('eyJ') ? { Authorization: `Bearer ${KEY}` } : {}),
  'Content-Type': 'application/json',
  Accept: 'application/json',
})

async function callFunction(name, args) {
  let response
  try {
    response = await fetch(`${API_URL}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(args),
    })
  } catch {
    throw new BookingError('network', 'No connection')
  }
  const result = await response.json().catch(() => null)
  if (response.ok) return result

  const message = result?.message ?? `HTTP ${response.status}`
  if (response.status === 409 || message.includes('slot_taken')) throw new BookingError('taken', message)
  if (message.includes('not_found')) throw new BookingError('notFound', message)
  if (message.includes('too_late')) throw new BookingError('tooLate', message)
  if (response.status === 400) throw new BookingError('invalid', message)
  throw new BookingError('network', message)
}

/** Taken times between two moments: [{ specialistId, start: Date, end: Date }]. */
export async function fetchBusyTimes(from, to) {
  const rows = await callFunction('busy_times', { from_time: from.toISOString(), to_time: to.toISOString() })
  return (rows ?? []).map((row) => ({
    specialistId: row.specialist_id,
    start: new Date(row.starts_at),
    end: new Date(row.ends_at),
  }))
}

/**
 * Saves the appointment; returns { id, code, sms }: the code is what the client keeps to cancel,
 * sms is true when the database has also sent it to her by SMS. Throws BookingError.
 */
export function createBooking({
  specialistId,
  start,
  duration,
  category,
  procedure,
  addons,
  price,
  name,
  phone,
  comment,
}) {
  return callFunction('create_booking', {
    p_specialist_id: specialistId,
    p_starts_at: start.toISOString(),
    p_duration: duration,
    p_category: category,
    p_procedure: procedure,
    p_addons: addons,
    p_price: price,
    p_client_name: name,
    p_client_phone: phone,
    p_comment: comment,
  })
}

/** The client's own visit, found by its code and her phone; null when nothing matches. */
export async function findBooking(code, phone) {
  const rows = await callFunction('find_booking', { p_code: code, p_phone: phone })
  const row = rows?.[0]
  if (!row) return null
  return {
    code: row.code,
    specialistId: row.specialist_id,
    start: new Date(row.starts_at),
    end: new Date(row.ends_at),
    category: row.category,
    procedure: row.procedure,
    addons: row.addons ?? [],
    price: row.price,
    status: row.status,
    canCancel: row.can_cancel,
  }
}

/** Cancels the client's own visit. Throws BookingError ('notFound', 'tooLate', 'network'). */
export function cancelBooking(code, phone) {
  return callFunction('cancel_booking', { p_code: code, p_phone: phone })
}
