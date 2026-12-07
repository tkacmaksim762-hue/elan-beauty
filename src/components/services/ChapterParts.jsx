import { motion } from 'framer-motion'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { formatPriceFrom } from '@/utils/format'

// Shared pieces of every category section, so all five look and read the same way.

const HEADING_TONES = {
  light: { text: 'text-brown' },
  dark: { text: 'text-ivory' },
}

/**
 * Category title in capitals with its «від …» price as the italic accent, then the short description.
 * The <h2> can receive keyboard focus, so the category bar can move the focus here.
 */
export function ChapterHeading({ service, tone = 'light', align = 'left', className = '' }) {
  const colors = HEADING_TONES[tone]
  const centred = align === 'center'

  return (
    <div className={`${centred ? 'mx-auto text-center' : ''} ${className}`}>
      <MixHeading
        id={`${service.id}-title`}
        tabIndex={-1}
        lead={service.title}
        accent={formatPriceFrom(service.priceFrom)}
        size="chapter"
        tone={tone}
        align={align}
        className="outline-none"
      />
      <motion.p
        {...fadeUpOnView(0.15)}
        className={`lead-note mt-6 max-w-[32rem] ${centred ? 'mx-auto' : ''} ${colors.text}`}
      >
        {service.description}
      </motion.p>
    </div>
  )
}

const FOOTER_TONES = {
  light: { note: 'text-brown/80', button: 'solid' },
  dark: { note: 'text-ivory', button: 'light' },
}

/** The note about approximate prices and the booking button (it passes the category to the booking page). */
export function ChapterFooter({ service, tone = 'light' }) {
  const colors = FOOTER_TONES[tone]

  return (
    <>
      <p className={`mt-6 text-sm leading-[1.6] ${colors.note}`}>
        Вартість орієнтовна, остаточну ціну майстер узгодить із вами до початку процедури.
      </p>
      <motion.div {...fadeUpOnView(0)} className="mt-10">
        <ButtonLink to={`${ROUTES.booking}?service=${service.id}`} variant={colors.button} className="w-full sm:w-auto">
          {service.bookingLabel}
        </ButtonLink>
      </motion.div>
    </>
  )
}
