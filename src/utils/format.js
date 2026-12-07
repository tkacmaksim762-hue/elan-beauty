// Small helpers that turn raw numbers from the data files into readable Ukrainian text.
// Non-breaking spaces (\u00A0) keep "1 100 ₴" or "2 год 30 хв" from splitting across two lines.

const NBSP = '\u00A0'

/** 1100 → «1 100 ₴» (Ukrainian number format). */
export const formatPrice = (price) => `${price.toLocaleString('uk-UA')}${NBSP}₴`

/** 1100 → «від 1 100 ₴». */
export const formatPriceFrom = (price) => `від${NBSP}${formatPrice(price)}`

/** Minutes → «45 хв», «1 год», «2 год 30 хв». */
export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  const parts = []
  if (hours) parts.push(`${hours}${NBSP}год`)
  if (rest) parts.push(`${rest}${NBSP}хв`)
  return parts.join(NBSP)
}
