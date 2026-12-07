import { motion, useReducedMotion } from 'framer-motion'
import { EASE_CURTAIN } from '@/constants/motion'
import { SERVICES } from '@/data/services'

// The photo column is about 5–6 of 12 columns wide on desktop, never wider than ~640px.
const SIZES = '(min-width: 1440px) 640px, 45vw'

const curtainVariants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease: EASE_CURTAIN } },
}

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
}

/**
 * Desktop photo for the services index.
 * All five photos are stacked in one frame; only the selected one is visible,
 * so switching between services is an instant, smooth cross-fade (no waiting for a download).
 * The frame itself opens like a curtain when it first scrolls into view.
 */
export default function ServicePhotoStack({ activeId, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`relative aspect-[4/5] ${className}`}
    >
      <motion.div
        variants={prefersReducedMotion ? fadeVariants : curtainVariants}
        className="relative size-full overflow-hidden bg-ivory/40"
      >
        {SERVICES.map(({ id, image }) => {
          const isActive = id === activeId

          return (
            <img
              key={id}
              src={image.src}
              srcSet={image.srcSet}
              sizes={SIZES}
              width={image.width}
              height={image.height}
              // Hidden photos are decorative duplicates, so only the visible one is described.
              alt={isActive ? image.alt : ''}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 size-full object-cover transition duration-700 ease-elegant motion-reduce:transition-none ${
                isActive ? 'visible scale-100 opacity-100' : 'invisible scale-[1.04] opacity-0'
              }`}
            />
          )
        })}
      </motion.div>
    </motion.div>
  )
}
