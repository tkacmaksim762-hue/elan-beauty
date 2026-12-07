import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import GalleryTile from './GalleryTile'

const ARROW =
  'flex size-12 items-center justify-center border transition-colors duration-300 disabled:pointer-events-none disabled:opacity-30'

// Colours for a light section (Ivory / Beige) and for the dark, warm one (Warm Brown)
const TONES = {
  light: {
    text: 'text-brown',
    arrow: 'border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory',
  },
  dark: {
    text: 'text-beige/85',
    arrow: 'border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal',
  },
}

// Photo count in Ukrainian: 1 фото, 2 фото… (the word doesn't change, so this is simple)

/**
 * One gallery section, e.g. «МАНІКЮР / чисті лінії»: heading and a short line on top,
 * then a horizontal strip of photos that runs off the right edge of the screen.
 * - Scroll it with a finger, a trackpad, the arrow buttons or the keyboard (Tab through photos).
 * - The arrows fade out at the start / end of the strip and hide when everything fits.
 * - A click on a photo opens it full screen (`onOpen(index)`).
 * - `tone="dark"` switches the text and arrows to light colours for a dark background.
 */
export default function GalleryStrip({ category, items, background, tone = 'light', onOpen }) {
  const colors = TONES[tone]
  const stripRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [edges, setEdges] = useState({ atStart: true, atEnd: false, fits: false })

  // Remembers whether the strip is at its start or end, so the arrows can be switched off there
  const updateEdges = useCallback(() => {
    const strip = stripRef.current
    if (!strip) return
    const maxScroll = strip.scrollWidth - strip.clientWidth
    setEdges({ atStart: strip.scrollLeft <= 4, atEnd: strip.scrollLeft >= maxScroll - 4, fits: maxScroll <= 4 })
  }, [])

  useEffect(() => {
    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(stripRef.current)
    return () => observer.disconnect()
  }, [updateEdges])

  const scrollBy = (direction) => {
    const strip = stripRef.current
    strip.scrollBy({ left: direction * strip.clientWidth * 0.75, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  const titleId = `${category.id}-title`

  return (
    <section id={category.id} aria-labelledby={titleId} className={`py-14 md:py-20 ${background}`}>
      {/* Heading, note and arrows share one bottom line: heading on the left, the note set beside it
          (left-aligned, so it reads easily), arrows at the right edge */}
      <div className="page-container flex flex-col gap-5 md:grid md:grid-cols-12 md:items-end md:gap-x-8 md:gap-y-6">
        <div className="md:col-span-12 lg:col-span-6">
          <MixHeading
            id={titleId}
            tabIndex={-1}
            lead={category.title}
            accent={category.accent}
            size="chapter"
            tone={tone}
            className="outline-none"
          />
        </div>
        <motion.p
          {...fadeUpOnView(0.1)}
          className={`lead-note max-w-[22rem] ${colors.text} md:col-span-8 lg:col-span-4 lg:col-start-7 md:pb-2`}
        >
          {category.text}
        </motion.p>
        <div className="hidden md:col-span-4 md:flex md:justify-end md:pb-2 lg:col-span-2 lg:col-start-11">
          {!edges.fits && (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={edges.atStart}
                aria-label={`Попередні фото: ${category.title}`}
                className={`${ARROW} ${colors.arrow}`}
              >
                <ArrowLeft aria-hidden="true" strokeWidth={1.25} className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={edges.atEnd}
                aria-label={`Наступні фото: ${category.title}`}
                className={`${ARROW} ${colors.arrow}`}
              >
                <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* The strip starts at the page margin and runs to the screen edge; it snaps to whole photos */}
      <ul
        ref={stripRef}
        onScroll={updateEdges}
        className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mt-12 md:gap-6 md:scroll-px-10 md:px-10 xl:scroll-px-16 xl:px-16 min-[1440px]:scroll-px-[calc((100%-1440px)/2+4rem)] min-[1440px]:px-[calc((100%-1440px)/2+4rem)] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <li key={item.id} className="h-[20rem] shrink-0 snap-start sm:h-[22rem] lg:h-[24rem] xl:h-[26rem]">
            <GalleryTile
              item={item}
              sizes="(min-width: 1024px) 640px, (min-width: 640px) 520px, 80vw"
              onOpen={() => onOpen(index)}
              className="h-full w-auto"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
