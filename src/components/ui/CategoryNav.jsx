import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import useActiveSection from '@/hooks/useActiveSection'
import useHeaderScroll from '@/hooks/useHeaderScroll'

/**
 * Sticky category bar of the «Послуги» and «Галерея» pages.
 *
 * - Sticks to the top of the screen while scrolling. When the site header is visible it sits
 *   right below it; when the header slides away, the bar moves up into its place with the same
 *   speed and curve, so the two never overlap.
 * - Highlights the category that is currently on screen (a small dot, like the header menu);
 *   two categories shown side by side are highlighted together.
 * - A click scrolls smoothly to the category and puts the keyboard focus on its title.
 *   The address changes to e.g. /services#facial, so the link can be shared.
 * - Opening such a link jumps straight to the category.
 * - On phones the bar scrolls sideways and keeps the active category in its centre.
 *
 * Each category section must have the category id as its HTML id, and an <h2> inside.
 * `categories`: [{ id, title }]; `label` names the bar for screen readers.
 */
export default function CategoryNav({ categories, label = 'Категорії послуг' }) {
  const navRef = useRef(null)
  const stripRef = useRef(null)
  const { hash } = useLocation()
  const { isHidden: isHeaderHidden } = useHeaderScroll()
  const prefersReducedMotion = useReducedMotion()
  const activeIds = useActiveSection(categories.map((category) => category.id))
  // The category to keep centred in the phone bar: the last one on screen (e.g. «Вії» after «Брови»)
  const focusId = activeIds.at(-1)

  // Scrolls so that the section starts right below the bar (and below the header, if it will be visible).
  const scrollToSection = useCallback((id, behavior) => {
    const section = document.getElementById(id)
    if (!section || !navRef.current) return false

    const header = document.querySelector('header')
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    // The header hides while scrolling down and comes back while scrolling up
    // (with reduced motion it never hides)
    const headerWillShow = prefersReducedMotion || sectionTop < window.scrollY
    const offset = navRef.current.offsetHeight + (headerWillShow && header ? header.offsetHeight : 0)

    window.scrollTo({ top: sectionTop - offset, behavior })
    return true
  }, [prefersReducedMotion])

  const handleClick = (event, id) => {
    event.preventDefault()
    if (!scrollToSection(id, prefersReducedMotion ? 'auto' : 'smooth')) return
    window.history.replaceState(window.history.state, '', `#${id}`)
    // Keyboard and screen reader users continue reading from the chosen category
    document.getElementById(id)?.querySelector('h2')?.focus({ preventScroll: true })
  }

  // Direct links like /services#facial: wait for the fonts, so the page has its final height, then jump.
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (!id || !categories.some((category) => category.id === id)) return undefined

    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled) requestAnimationFrame(() => scrollToSection(id, 'auto'))
    })
    return () => {
      cancelled = true
    }
  }, [hash, categories, scrollToSection])

  // Phones: keep the active category in the middle of the sideways-scrolling bar.
  useEffect(() => {
    const strip = stripRef.current
    if (!focusId || !strip || strip.scrollWidth <= strip.clientWidth) return
    const item = strip.querySelector(`[data-category="${focusId}"]`)
    if (!item) return
    strip.scrollTo({
      left: item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [focusId, prefersReducedMotion])

  return (
    <nav
      ref={navRef}
      aria-label={label}
      // Same 0.6s and curve as the header's slide, so they move together
      className={`sticky z-40 border-b border-beige bg-ivory transition-[top] duration-[600ms] ease-elegant motion-reduce:transition-none ${
        isHeaderHidden ? 'top-0' : 'top-16 lg:top-24'
      }`}
    >
      <ul
        ref={stripRef}
        // Sideways scrolling on narrow screens, without a visible scrollbar; the soft fade at the
        // edges hints that there is more to scroll
        className="relative flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)] md:justify-center md:gap-10 md:px-10 md:[mask-image:none] lg:gap-14 [&::-webkit-scrollbar]:hidden"
      >
        {categories.map(({ id, title }) => {
          const isActive = activeIds.includes(id)
          return (
            <li key={id} data-category={id} className="shrink-0">
              <a
                href={`#${id}`}
                onClick={(event) => handleClick(event, id)}
                aria-current={isActive ? 'true' : undefined}
                className={`link-underline relative block py-4 text-[13px] font-medium tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-300 [--underline-offset:12px] hover:text-charcoal lg:py-5 ${
                  isActive ? 'text-charcoal' : 'text-brown'
                }`}
              >
                {title}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-rose transition-opacity duration-300 lg:bottom-2 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
