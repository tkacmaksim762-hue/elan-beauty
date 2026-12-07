import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useState } from 'react'

const SCROLLED_OFFSET = 8 // px: after this the header shows its hairline border
const HIDE_AFTER = 120 // px: near the very top the header always stays visible
const TOLERANCE = 6 // px: tiny scroll movements (e.g. a touchpad) don't make the header flicker

/**
 * Tracks page scrolling for the header.
 * - isScrolled: the page has moved away from the very top
 * - isHidden:   the user is scrolling down (header slides away); scrolling up shows it again
 */
export default function useHeaderScroll() {
  const { scrollY } = useScroll()
  const prefersReducedMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > SCROLLED_OFFSET)
  const [isHidden, setIsHidden] = useState(false)

  useMotionValueEvent(scrollY, 'change', (current) => {
    const delta = current - (scrollY.getPrevious() ?? 0)
    setIsScrolled(current > SCROLLED_OFFSET)

    if (current < HIDE_AFTER) setIsHidden(false)
    else if (delta > TOLERANCE) setIsHidden(true)
    else if (delta < -TOLERANCE) setIsHidden(false)
  })

  // People who ask their device for less motion get a header that never slides away.
  return { isScrolled, isHidden: isHidden && !prefersReducedMotion }
}
