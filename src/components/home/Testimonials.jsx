import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import MixHeading from '@/components/ui/MixHeading'
import { EASE_ELEGANT, fadeUpOnView } from '@/constants/motion'
import { TESTIMONIALS } from '@/data/testimonials'

// Same square outline arrows as in the gallery strips
const ARROW =
  'flex size-12 cursor-pointer items-center justify-center border border-charcoal/25 text-charcoal transition-colors duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory'

// How far (px) a finger has to swipe the quote to switch it
const SWIPE_DISTANCE = 60

/**
 * Home page «Слова наших гостей»: one large quote at a time, with the guest's name and procedure.
 * Switch quotes with the arrows, the thin dashes below, or by swiping on a phone. It doesn't switch
 * by itself, so nobody is interrupted mid-sentence.
 * All quotes share one grid cell, so the block keeps the height of the longest one and nothing jumps.
 * The testimonials are demo ones, and the section says so.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const count = TESTIMONIALS.length
  const show = (index) => setActive((index + count) % count)

  const handleDragEnd = (_, { offset }) => {
    if (offset.x < -SWIPE_DISTANCE) show(active + 1)
    if (offset.x > SWIPE_DISTANCE) show(active - 1)
  }

  return (
    <section aria-labelledby="testimonials-title" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="page-container flex flex-col gap-12 md:gap-16 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <MixHeading id="testimonials-title" lead="Слова" accent="наших гостей" />
          <motion.p {...fadeUpOnView(0.2)} className="max-w-[18rem] text-xs leading-[1.7] text-brown">
            Відгуки демонстраційні: ÉLAN BEAUTY — <span className="whitespace-nowrap">проєкт-портфоліо</span>.
          </motion.p>
        </div>

        <motion.div {...fadeUpOnView(0.1)} className="lg:col-span-7 lg:col-start-6">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            aria-live="polite"
            className="grid cursor-grab [-webkit-tap-highlight-color:transparent] active:cursor-grabbing"
          >
            {TESTIMONIALS.map((testimonial, index) => {
              const isActive = index === active
              return (
                <motion.figure
                  key={testimonial.id}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={
                    isActive
                      ? { opacity: 1, y: 0, visibility: 'visible' }
                      : { opacity: 0, y: 12, transitionEnd: { visibility: 'hidden' } }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: EASE_ELEGANT }}
                  className="[grid-area:1/1] select-none"
                >
                  <blockquote className="font-serif text-[1.75rem] leading-[1.3] text-pretty text-charcoal md:text-[2.375rem] lg:text-[2.625rem]">
                    <p>«{testimonial.text}»</p>
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 md:mt-10">
                    <span className="text-xs font-semibold tracking-[0.2em] text-charcoal uppercase">
                      {testimonial.name}
                    </span>
                    <span className="text-sm text-brown">{testimonial.procedure}</span>
                  </figcaption>
                </motion.figure>
              )
            })}
          </motion.div>

          <div className="mt-12 flex items-center justify-between gap-8 md:mt-16">
            {/* Thin dashes: one per quote, the current one longer and darker */}
            <div className="flex items-center">
              {TESTIMONIALS.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => show(index)}
                  aria-label={`Відгук ${index + 1} з ${count}: ${testimonial.name}`}
                  aria-current={index === active}
                  className="group cursor-pointer px-1.5 py-4"
                >
                  <span
                    className={`block h-px transition-all duration-500 ease-elegant ${
                      index === active ? 'w-12 bg-charcoal' : 'w-6 bg-charcoal/25 group-hover:bg-charcoal/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => show(active - 1)} aria-label="Попередній відгук" className={ARROW}>
                <ArrowLeft aria-hidden="true" strokeWidth={1.25} className="size-5" />
              </button>
              <button type="button" onClick={() => show(active + 1)} aria-label="Наступний відгук" className={ARROW}>
                <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
