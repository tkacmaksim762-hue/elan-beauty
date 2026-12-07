import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { EASE_CURTAIN, EASE_ELEGANT } from '@/constants/motion'

const VIEWPORT = { once: true, amount: 0.25 }

const curtainVariants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease: EASE_CURTAIN } },
}

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
}

const zoomVariants = {
  hidden: { scale: 1.08 },
  visible: { scale: 1, transition: { duration: 1.6, ease: EASE_ELEGANT } },
}

// reveal="fade": the photo slowly emerges from transparency while gently settling back, with no hard edge
const softFadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.4, ease: EASE_ELEGANT } },
}

const softZoomVariants = {
  hidden: { scale: 1.06 },
  visible: { scale: 1, transition: { duration: 1.8, ease: EASE_ELEGANT } },
}

/**
 * Editorial photo for page sections (below the first screen).
 * - Opens like a curtain from the bottom when it scrolls into view.
 * - Moves slightly slower than the page while scrolling (subtle depth).
 * - Loads lazily, because it is not visible when the page first opens.
 *
 * The parent sets the frame size and position with `className` (e.g. an aspect ratio).
 * `zoom` (e.g. 1.2) makes the photo taller than the frame to crop out an unwanted edge;
 * `imageClassName` with an object-position decides which part of the photo stays visible.
 * `reveal`: "curtain" (default) opens the photo from the bottom; "fade" lets it emerge softly;
 * "none" shows it at once, with no entrance effect (the gentle scroll movement stays).
 * The outer frame is what the browser watches for "in view": the photo inside starts
 * fully hidden by the curtain, so it can't be watched itself.
 */
export default function RevealImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  zoom = 1,
  reveal = 'curtain',
  className = '',
  imageClassName = '',
}) {
  const frameRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isSoftFade = reveal === 'fade'
  const isStatic = reveal === 'none'

  let frameVariants = curtainVariants
  if (prefersReducedMotion) frameVariants = fadeVariants
  else if (isSoftFade) frameVariants = softFadeVariants

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ['0%', '0%'] : ['-4%', '4%'])

  return (
    <motion.div
      ref={frameRef}
      initial={isStatic ? false : 'hidden'}
      whileInView={isStatic ? undefined : 'visible'}
      viewport={VIEWPORT}
      className={`relative ${className}`}
    >
      <motion.figure
        variants={isStatic ? undefined : frameVariants}
        className="relative size-full overflow-hidden bg-beige"
      >
        {/* Slightly taller than the frame, so the parallax movement never shows an empty edge */}
        <motion.div style={{ y: parallaxY }} className="absolute inset-x-0 -top-[6%] h-[112%]">
          <motion.img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
            decoding="async"
            variants={isStatic ? undefined : isSoftFade ? softZoomVariants : zoomVariants}
            style={{ height: `${zoom * 100}%` }}
            className={`w-full object-cover ${imageClassName}`}
          />
        </motion.div>
      </motion.figure>
    </motion.div>
  )
}
