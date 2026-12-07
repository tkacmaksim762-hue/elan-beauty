import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import spaMobile640 from '@/assets/images/hero/spa-hero-mobile-640.webp'
import spaMobile960 from '@/assets/images/hero/spa-hero-mobile-960.webp'
import spaMobile1280 from '@/assets/images/hero/spa-hero-mobile-1280.webp'
import spaWide1280 from '@/assets/images/hero/spa-hero-wide-1280.webp'
import spaWide1920 from '@/assets/images/hero/spa-hero-wide-1920.webp'
import spaWide2560 from '@/assets/images/hero/spa-hero-wide-2560.webp'
import { EASE_ELEGANT } from '@/constants/motion'

// Two crops of the same photo: the full 3:2 frame for tablets and computers,
// and a tall 3:5 crop for phones, so the aroma lamp stays large in the middle.
// The browser picks the smallest file that still looks sharp on the current screen.
const WIDE_SRCSET = `${spaWide1280} 1280w, ${spaWide1920} 1920w, ${spaWide2560} 2560w`
const MOBILE_SRCSET = `${spaMobile640} 640w, ${spaMobile960} 960w, ${spaMobile1280} 1280w`

/**
 * Full-width hero background photo with a warm dark shade on top.
 * - Fades in and settles from a slight zoom.
 * - While scrolling, the photo moves a little slower than the page (subtle depth).
 * - People who prefer reduced motion get only the fade.
 */
export default function HeroImage() {
  const frameRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start start', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%'])

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden bg-charcoal">
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        <picture>
          <source media="(min-width: 768px)" srcSet={WIDE_SRCSET} sizes="100vw" />
          <motion.img
            src={spaMobile960}
            srcSet={MOBILE_SRCSET}
            sizes="100vw"
            width={960}
            height={1600}
            alt="Керамічна аромалампа зі свічкою та згорнуті рушники на дерев’яній стільниці в теплому світлі"
            fetchPriority="high"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 2.4, ease: EASE_ELEGANT } }}
            className="size-full object-cover"
          />
        </picture>
      </motion.div>

      {/* Warm evening shade: a light Dusty Rose tint ties the photo to the brand palette,
          and a dark gradient keeps the light title readable */}
      <div aria-hidden="true" className="absolute inset-0 bg-rose/40 mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/45" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-charcoal/20 via-transparent to-charcoal/50" />
    </div>
  )
}
