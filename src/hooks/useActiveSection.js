import { useEffect, useState } from 'react'

/**
 * Tells which page sections are currently being read.
 *
 * The browser watches a thin imaginary band a little above the middle of the screen;
 * every section that crosses this band is active. Usually that is one section, but two
 * sections placed side by side (e.g. brows and lashes on a computer) are active together.
 * Above the first section or below the last one, nothing is active (empty list).
 *
 * `ids` are the HTML ids of the sections, in page order. Returns the active ids in page order.
 */
export default function useActiveSection(ids) {
  const [activeIds, setActiveIds] = useState([])
  const idsKey = ids.join(',')

  useEffect(() => {
    const sections = idsKey
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!sections.length) return undefined

    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        })
        setActiveIds(sections.filter((section) => visible.has(section.id)).map((section) => section.id))
      },
      // Shrinks the "viewport" to a 5%-tall band between 40% and 45% of the screen height
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [idsKey])

  return activeIds
}
