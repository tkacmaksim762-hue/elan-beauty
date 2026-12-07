import { useEffect } from 'react'
import { useLocation } from 'react-router'

// When the user opens another page, start at the top of it.
// Exception: links to a part of a page (e.g. /services#facial) — that page scrolls to the part itself.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
