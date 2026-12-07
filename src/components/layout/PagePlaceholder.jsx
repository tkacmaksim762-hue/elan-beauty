import { motion } from 'framer-motion'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT } from '@/constants/motion'

// TEMPORARY: a simple screen used until the real pages are designed.
export default function PagePlaceholder({
  title,
  accent,
  description = 'Дизайн цієї сторінки ще в роботі.',
  children,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_ELEGANT }}
      className="page-container flex min-h-[70svh] flex-col justify-center py-20"
    >
      <MixHeading as="h1" lead={title} accent={accent} size="display" trigger="mount" delay={0.15} />
      <p className="mt-6 max-w-md text-brown">{description}</p>
      {children}
    </motion.section>
  )
}
