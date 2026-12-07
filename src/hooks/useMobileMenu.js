import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router'

// Same width as the `nav` breakpoint in index.css: from here the header shows the full menu
const DESKTOP_QUERY = '(min-width: 900px)'

/**
 * Open/closed state of the mobile menu, plus the behaviour around it:
 * closes on page change, on Escape and when the window grows to desktop size,
 * and stops the page underneath from scrolling while the menu is open.
 */
export default function useMobileMenu() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [lastPathname, setLastPathname] = useState(pathname)

  // Close the menu whenever the page changes (including browser back/forward).
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setIsOpen(false)
  }

  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((open) => !open), [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const handleResize = (event) => {
      if (event.matches) close()
    }
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleResize)
    }
  }, [isOpen, close])

  return { isOpen, close, toggle }
}
