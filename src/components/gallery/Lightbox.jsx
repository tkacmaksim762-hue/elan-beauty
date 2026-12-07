import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { EASE_ELEGANT } from '@/constants/motion'

const ICON = { strokeWidth: 1.25, 'aria-hidden': true }
const ARROW_BUTTON =
  'flex size-12 items-center justify-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-charcoal'

// The photo slides in from the side it is coming from.
const photoVariants = {
  enter: (direction) => ({ opacity: 0, x: direction * 40 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE_ELEGANT } },
  exit: (direction) => ({ opacity: 0, x: direction * -40, transition: { duration: 0.25, ease: EASE_ELEGANT } }),
}

/** One photo inside the viewer, with its own loading and error state. */
function LightboxPhoto({ item, direction, onSwipe }) {
  const [status, setStatus] = useState('loading')

  return (
    <motion.div
      custom={direction}
      variants={photoVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="relative flex size-full items-center justify-center"
    >
      {status === 'loading' && (
        <p className="absolute text-xs tracking-[0.16em] text-beige/70 uppercase">Завантаження…</p>
      )}
      {status === 'error' ? (
        <p className="text-center text-sm text-beige">Не вдалося завантажити фото. Спробуйте ще раз пізніше.</p>
      ) : (
        <motion.img
          src={item.src}
          srcSet={item.srcSet}
          sizes="(min-width: 1024px) 75vw, 100vw"
          alt={item.alt}
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          // Swipe sideways on a phone (or drag with the mouse) to change the photo
          drag="x"
          dragSnapToOrigin
          dragElastic={0.4}
          onDragEnd={(event, { offset, velocity }) => {
            if (offset.x < -60 || velocity.x < -500) onSwipe(1)
            else if (offset.x > 60 || velocity.x > 500) onSwipe(-1)
          }}
          className={`max-h-full max-w-full cursor-grab touch-pan-y object-contain transition-opacity duration-500 select-none active:cursor-grabbing ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </motion.div>
  )
}

/**
 * Full-screen photo viewer of the gallery.
 * - Arrows on screen, ← → keys or a swipe change the photo; Esc or the cross closes it.
 * - The counter and the category are written above the photo, never on it.
 * - While it is open, the page below doesn't scroll and the Tab key stays inside the viewer.
 * - The next and previous photos are loaded in advance, so they appear without waiting.
 */
export default function Lightbox({ items, index, categoryLabels, onClose, onIndexChange }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const [direction, setDirection] = useState(1)
  const isOpen = index !== null
  const item = isOpen ? items[index] : null
  const total = items.length

  const go = (step) => {
    setDirection(step)
    onIndexChange((index + step + total) % total)
  }

  // Keyboard: Esc, arrows, and Tab kept inside the viewer.
  // (useEffectEvent always sees the current photo, without re-adding the listener on every change.)
  const handleKeyDown = useEffectEvent((event) => {
    if (event.key === 'Escape') onClose()
    else if (event.key === 'ArrowRight') go(1)
    else if (event.key === 'ArrowLeft') go(-1)
    else if (event.key === 'Tab') {
      // Only the buttons that are visible on this screen size
      const focusable = [...dialogRef.current.querySelectorAll('button')].filter((button) => button.offsetParent)
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  })

  // While open: focus starts on the close button, keys work, the page below doesn't scroll.
  useEffect(() => {
    if (!isOpen) return undefined
    closeButtonRef.current?.focus()
    const onKeyDown = (event) => handleKeyDown(event)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  // Load the neighbours in advance
  useEffect(() => {
    if (!isOpen || total < 2) return
    ;[1, -1].forEach((step) => {
      const neighbour = items[(index + step + total) % total]
      const image = new Image()
      image.sizes = '(min-width: 1024px) 75vw, 100vw'
      image.srcset = neighbour.srcSet
      image.src = neighbour.src
    })
  }, [isOpen, index, items, total])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Перегляд фото"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_ELEGANT }}
          className="fixed inset-0 z-[60] flex flex-col bg-charcoal text-ivory"
        >
          {/* Top bar: position in the list and category; close button */}
          <div className="page-container flex h-16 shrink-0 items-center justify-between lg:h-24">
            <p aria-live="polite" className="text-[13px] tracking-[0.14em] uppercase">
              <span className="tabular-nums">
                {index + 1} / {total}
              </span>
              <span className="ml-5 text-beige/70">{categoryLabels[item.category]}</span>
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Закрити перегляд"
              className="-mr-2.5 flex size-11 items-center justify-center text-ivory transition-colors duration-300 hover:text-rose"
            >
              <X {...ICON} className="size-7" />
            </button>
          </div>

          {/* The photo, with arrows at the sides on computers */}
          <div className="relative min-h-0 flex-1 px-5 md:px-10 lg:px-28">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <LightboxPhoto key={item.id} item={item} direction={direction} onSwipe={go} />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Попереднє фото"
              className={`${ARROW_BUTTON} absolute top-1/2 left-8 hidden -translate-y-1/2 lg:flex`}
            >
              <ArrowLeft {...ICON} className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Наступне фото"
              className={`${ARROW_BUTTON} absolute top-1/2 right-8 hidden -translate-y-1/2 lg:flex`}
            >
              <ArrowRight {...ICON} className="size-5" />
            </button>
          </div>

          {/* Phones and tablets: arrows below the photo, within thumb reach */}
          <div className="page-container flex h-24 shrink-0 items-center justify-center lg:h-16">
            <div className="flex gap-3 lg:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Попереднє фото" className={ARROW_BUTTON}>
                <ArrowLeft {...ICON} className="size-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Наступне фото" className={ARROW_BUTTON}>
                <ArrowRight {...ICON} className="size-5" />
              </button>
            </div>
            <p className="hidden text-xs tracking-[0.04em] text-beige/60 lg:block">
              Клавіші ← → гортають фото, Esc закриває перегляд
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
