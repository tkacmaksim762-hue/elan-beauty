import { motion } from 'framer-motion'
import { EASE_ELEGANT } from '@/constants/motion'

// Sizes of the capital (lead) part; the italic accent is set a little larger than it.
const SIZES = {
  display: 'text-[2.6rem] md:text-[4.25rem] lg:text-[clamp(4.5rem,6.4vw,6rem)]',
  section: 'text-[2.1rem] md:text-[3.25rem] lg:text-[4rem]',
  chapter: 'text-[2.1rem] md:text-[3rem] lg:text-[3.5rem]',
}

const TONES = {
  light: { lead: 'text-charcoal', accent: 'text-brown' },
  dark: { lead: 'text-ivory', accent: 'text-beige' },
}

const ALIGN = {
  // The accent line starts a bit to the right, like a handwritten note under the title
  left: { wrap: '', accent: 'pl-[1.4em]' },
  center: { wrap: 'text-center', accent: 'pl-[1.6em]' },
}

const slideUp = {
  hidden: { y: '110%' },
  visible: (delay) => ({ y: '0%', transition: { duration: 1, ease: EASE_ELEGANT, delay } }),
}

/**
 * The site's heading style: bold capital letters (Manrope) with an italic accent
 * (Cormorant Garamond) on the next line, which slightly overlaps the capitals:
 *
 *   ДЕТАЛІ, З ЯКИХ СКЛАДАЄТЬСЯ
 *          довіра
 *
 * Both parts slide up from behind an invisible mask. `trigger="mount"` plays the animation right
 * away (first screen of a page), "view" when the heading scrolls into view.
 * Screen readers read it as one normal heading.
 */
export default function MixHeading({
  as: Tag = 'h2',
  lead,
  accent,
  size = 'section',
  tone = 'light',
  align = 'left',
  trigger = 'view',
  delay = 0,
  className = '',
  ...props
}) {
  const colors = TONES[tone]
  const layout = ALIGN[align]
  const play =
    trigger === 'mount' ? { animate: 'visible' } : { whileInView: 'visible', viewport: { once: true, amount: 0.4 } }

  return (
    <Tag
      className={`font-sans leading-[0.98] font-semibold tracking-[-0.02em] text-balance uppercase ${SIZES[size]} ${layout.wrap} ${className}`}
      {...props}
    >
      <motion.span className="block" initial="hidden" {...play}>
        {/* The mask hides the text only above and below; the small padding keeps letters from being clipped */}
        <span className="block overflow-x-visible overflow-y-clip pb-[0.06em]">
          <motion.span variants={slideUp} custom={delay} className={`block ${colors.lead}`}>
            {lead}
          </motion.span>
        </span>
        {accent && (
          <span
            className={`relative -mt-[0.42em] block overflow-x-visible overflow-y-clip pr-[0.15em] pb-[0.16em] font-serif text-[1.22em] leading-[1.05] font-normal tracking-normal normal-case italic ${layout.accent}`}
          >
            {/* A space so screen readers and copy-paste don't glue the two parts together */}
            <span className="sr-only"> </span>
            <motion.span variants={slideUp} custom={delay + 0.15} className={`block ${colors.accent}`}>
              {accent}
            </motion.span>
          </span>
        )}
      </motion.span>
    </Tag>
  )
}
