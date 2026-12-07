import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import studioMobile640 from '@/assets/images/services-page/studio-mobile-640.webp'
import studioMobile960 from '@/assets/images/services-page/studio-mobile-960.webp'
import studioMobile1280 from '@/assets/images/services-page/studio-mobile-1280.webp'
import studioWide1200 from '@/assets/images/services-page/studio-wide-1200.webp'
import studioWide1800 from '@/assets/images/services-page/studio-wide-1800.webp'
import studioWide2400 from '@/assets/images/services-page/studio-wide-2400.webp'
import { EASE_CURTAIN, EASE_ELEGANT } from '@/constants/motion'

// Two crops of the same photo: a 3:2 frame for tablets and computers, a 4:5 frame for phones.
const WIDE_SRCSET = `${studioWide1200} 1200w, ${studioWide1800} 1800w, ${studioWide2400} 2400w`
const MOBILE_SRCSET = `${studioMobile640} 640w, ${studioMobile960} 960w, ${studioMobile1280} 1280w`

/**
 * Photo for the first screen of the «Послуги» page.
 * - Opens like a curtain from the bottom and settles from a slight zoom.
 * - While scrolling, it moves a little slower than the page (subtle depth).
 * - People who prefer reduced motion get a simple fade instead.
 * The parent sets the frame size and position with `className`.
 */
export default function ServicesHeroImage({ className = '' }) {
  const figureRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: figureRef, offset: ['start start', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '6%'])

  return (
    <motion.figure
      ref={figureRef}
      initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 1.2, ease: EASE_CURTAIN, delay: 0.1 }}
      className={`relative overflow-hidden bg-beige ${className}`}
    >
      {/* Slightly taller than the frame, so the parallax movement never shows an empty edge */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-x-0 -top-[8%] h-[116%]">
        <picture>
          <source media="(min-width: 768px)" srcSet={WIDE_SRCSET} sizes="(min-width: 1024px) 56vw, 100vw" />
          <motion.img
            src={studioMobile960}
            srcSet={MOBILE_SRCSET}
            sizes="100vw"
            width={960}
            height={1200}
            alt="Кабінет студії: кушетка з бежевим простирадлом і складеним рушником на теплій дерев’яній підлозі"
            fetchPriority="high"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: EASE_ELEGANT }}
            className="size-full object-cover"
          />
        </picture>
      </motion.div>
    </motion.figure>
  )
}
