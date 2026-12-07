import { motion } from 'framer-motion'
import { fadeUpOnView } from '@/constants/motion'
import { SERVICES, formatPriceFrom } from '@/data/services'
import ServicesActions from './ServicesActions'

const DETAILS_ID = 'service-details'

/**
 * Desktop version (1024px+), left column of the editorial index:
 * the list of services with prices, the selected service's description and the buttons.
 * The photo on the right (ServicePhotoStack) follows the same `activeId`.
 *
 * A service is selected by hovering it, by moving keyboard focus onto it (Tab),
 * or by clicking it — so it works with a mouse, a keyboard and a touch screen.
 */
export default function ServiceIndex({ activeId, onSelect }) {
  return (
    <>
      <ul>
        {SERVICES.map((service, index) => {
          const isActive = service.id === activeId
          const select = () => onSelect(service.id)

          return (
            <motion.li key={service.id} {...fadeUpOnView(index * 0.06)}>
              <h3>
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={DETAILS_ID}
                  onMouseEnter={select}
                  onFocus={select}
                  onClick={select}
                  className="group flex w-full cursor-pointer items-baseline justify-between gap-8 py-2.5 text-left"
                >
                  <span
                    className={`text-[2.5rem] leading-[1.15] transition duration-500 ease-elegant xl:text-[3.25rem] ${
                      isActive ? 'translate-x-5 text-charcoal' : 'text-brown/80 group-hover:text-charcoal'
                    }`}
                  >
                    {service.title}
                  </span>
                  <span
                    className={`shrink-0 font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-500 ${
                      isActive ? 'text-charcoal' : 'text-brown'
                    }`}
                  >
                    {formatPriceFrom(service.priceFrom)}
                  </span>
                </button>
              </h3>
            </motion.li>
          )
        })}
      </ul>

      {/* All descriptions share one grid cell, so the block keeps the height of the longest one and nothing jumps */}
      <motion.div {...fadeUpOnView(0.3)} id={DETAILS_ID} className="mt-12 grid max-w-[440px]">
        {SERVICES.map(({ id, description }) => (
          <p
            key={id}
            className={`[grid-area:1/1] text-base leading-[1.75] text-brown transition duration-500 ease-elegant ${
              id === activeId ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          >
            {description}
          </p>
        ))}
      </motion.div>

      <motion.div {...fadeUpOnView(0.4)}>
        <ServicesActions className="mt-10" />
      </motion.div>
    </>
  )
}
