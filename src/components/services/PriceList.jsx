import { motion } from 'framer-motion'
import { fadeUpOnView } from '@/constants/motion'
import { formatPrice } from '@/utils/format'

// Colours for light (Ivory / Beige) and dark (taupe) sections.
const TONES = {
  light: {
    list: 'divide-charcoal/[0.08] border-charcoal/[0.08]',
    title: 'text-charcoal',
    text: 'text-brown',
    addon: 'bg-charcoal/[0.035]',
    addonLabel: 'text-rose',
  },
  dark: {
    list: 'divide-ivory/20 border-ivory/20',
    title: 'text-ivory',
    text: 'text-ivory',
    addon: 'bg-ivory/[0.06]',
    addonLabel: 'text-ivory',
  },
}

/** Price in the heading font, with digits of equal width so prices line up in a column. */
function Price({ value, prefix = '', className }) {
  return (
    <span className={`font-serif leading-none whitespace-nowrap tabular-nums ${className}`}>
      <span className="sr-only">Ціна:</span>
      {prefix}
      {formatPrice(value)}
    </span>
  )
}

/** An extra that can only be added to the procedure above it (e.g. nail strengthening). */
function Addon({ addon, tone }) {
  return (
    <div className={`mt-5 px-4 py-4 md:px-5 ${tone.addon}`}>
      <p className={`text-xs font-medium tracking-[0.16em] uppercase ${tone.addonLabel}`}>Доповнення</p>
      <div className="mt-2 flex items-baseline justify-between gap-4 sm:gap-6">
        <p className={`font-serif text-xl leading-snug ${tone.title}`}>{addon.title}</p>
        <Price value={addon.price} prefix="+" className={`text-xl ${tone.title}`} />
      </div>
      <p className={`mt-2 text-[15px] leading-[1.65] ${tone.text}`}>{addon.description} Додається до цієї процедури.</p>
    </div>
  )
}

/**
 * Price list of one category: procedure, short description and price.
 * - Computers and tablets: description on the left, price in a right-hand column.
 * - Phones: title and description first, then the price.
 * Very fine lines separate the procedures; extras sit right under their procedure.
 */
export default function PriceList({ procedures, tone = 'light' }) {
  const colors = TONES[tone]

  return (
    <ul className={`divide-y border-y ${colors.list}`}>
      {procedures.map((procedure, index) => (
        <motion.li key={procedure.title} {...fadeUpOnView(index * 0.06)} className="py-6 md:py-7">
          <div className="flex flex-col gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10">
            <div>
              <h3 className={`text-[1.5rem] leading-[1.2] text-balance md:text-[1.625rem] ${colors.title}`}>
                {procedure.title}
              </h3>
              <p className={`mt-2 text-[15px] leading-[1.65] text-pretty md:text-base ${colors.text}`}>
                {procedure.description}
              </p>
            </div>
            <Price value={procedure.price} className={`text-2xl md:text-[1.625rem] ${colors.title}`} />
          </div>

          {procedure.addons?.map((addon) => (
            <Addon key={addon.title} addon={addon} tone={colors} />
          ))}
        </motion.li>
      ))}
    </ul>
  )
}
