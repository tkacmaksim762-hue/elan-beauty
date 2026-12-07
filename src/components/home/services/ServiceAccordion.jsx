import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { EASE_ELEGANT } from '@/constants/motion'
import { SERVICES, formatPriceFrom } from '@/data/services'

// Height of the fixed header on phones and tablets (h-16).
const HEADER_HEIGHT = 64

/**
 * Phone & tablet version (below 1024px): tap a service to open it.
 * One service is open at a time; the first one is open from the start.
 * Inside: the photo and the description (side by side on tablets, stacked on phones).
 */
export default function ServiceAccordion() {
  const [openId, setOpenId] = useState(SERVICES[0].id)
  const itemRefs = useRef({})
  const prefersReducedMotion = useReducedMotion()

  const toggle = (id) => setOpenId((currentId) => (currentId === id ? null : id))

  // When a long open item above collapses, the newly opened item moves up and can slide
  // off the top of the screen. If that happens, gently scroll it back into view.
  const keepInView = (id) => {
    const item = itemRefs.current[id]
    if (item && item.getBoundingClientRect().top < HEADER_HEIGHT) {
      item.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <ul>
      {SERVICES.map((service) => {
        const isOpen = service.id === openId
        const buttonId = `service-${service.id}-button`
        const panelId = `service-${service.id}-panel`

        return (
          <li
            key={service.id}
            ref={(element) => {
              itemRefs.current[service.id] = element
            }}
            className="scroll-mt-20"
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(service.id)}
                className="flex w-full cursor-pointer items-baseline gap-4 py-3.5 text-left md:py-4"
              >
                <span
                  className={`flex-1 text-[2rem] leading-[1.15] transition-colors duration-500 md:text-[2.75rem] ${
                    isOpen ? 'text-charcoal' : 'text-brown/80'
                  }`}
                >
                  {service.title}
                </span>
                <span className="shrink-0 font-sans text-[11px] font-medium tracking-[0.16em] text-brown uppercase md:text-xs">
                  {formatPriceFrom(service.priceFrom)}
                </span>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className={`size-4 shrink-0 self-center text-charcoal transition-transform duration-500 ease-elegant ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_ELEGANT }}
                  onAnimationComplete={(target) => target.height === 'auto' && keepInView(service.id)}
                  className="overflow-hidden"
                >
                  <div className="pt-2 pb-8 md:grid md:grid-cols-12 md:items-end md:gap-x-8 md:pb-10">
                    <img
                      src={service.image.src}
                      srcSet={service.image.srcSet}
                      sizes="(min-width: 768px) 50vw, calc(100vw - 2.5rem)"
                      width={service.image.width}
                      height={service.image.height}
                      alt={service.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full bg-ivory/40 object-cover md:col-span-6"
                    />
                    <p className="mt-6 max-w-[440px] text-[15px] leading-[1.75] text-brown md:col-span-5 md:col-start-8 md:mt-0 md:text-base">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
