import { AnimatePresence, motion } from 'framer-motion'
import { NavLink } from 'react-router'
import ButtonLink from '@/components/ui/ButtonLink'
import ExternalLink from '@/components/ui/ExternalLink'
import SocialLinks from '@/components/ui/SocialLinks'
import StudioPhone from '@/components/ui/StudioPhone'
import { EASE_CURTAIN, EASE_ELEGANT } from '@/constants/motion'
import { NAV_LINKS, ROUTES } from '@/constants/routes'
import { STUDIO } from '@/data/studio'

// Page names rise from behind a mask one after another, like the headings across the site.
const listVariants = {
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
}
const wordVariants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: EASE_ELEGANT } },
}

const LABEL = 'text-[11px] font-medium tracking-[0.2em] text-brown uppercase'

/** Small caption + content, the same idea as the footer columns. */
function InfoBlock({ title, className = '', children }) {
  return (
    <div className={className}>
      <p className={LABEL}>{title}</p>
      <div className="mt-3 text-sm leading-relaxed text-charcoal">{children}</div>
    </div>
  )
}

/**
 * Full-screen menu for phones, tablets and narrow windows. It opens like a curtain from the top.
 * - Large serif page names; the current page is set in brown italic.
 * - With a mouse, hovering one name quietly dims the others.
 * - Below: address, phone, opening hours, social links and the booking button.
 */
export default function MobileMenu({ isOpen, onNavigate }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.6, ease: EASE_CURTAIN }}
          className="fixed inset-0 z-40 overflow-y-auto bg-beige pt-16 nav:hidden"
        >
          {/* Wide but low windows (tablet landscape, narrow laptop window): two columns, so everything fits */}
          <div className="page-container flex min-h-full flex-col pt-10 pb-8 md:pt-16 md:pb-12 md:landscape:grid md:landscape:grid-cols-[minmax(0,1fr)_minmax(15rem,19rem)] md:landscape:items-end md:landscape:gap-x-16 md:landscape:pt-12">
            <nav aria-label="Мобільна навігація">
              <motion.ul initial="hidden" animate="visible" variants={listVariants} className="group/menu">
                {NAV_LINKS.map((link) => (
                  <li key={link.to} className="overflow-hidden">
                    <motion.div variants={wordVariants}>
                      <NavLink
                        to={link.to}
                        end
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          `inline-block py-1 font-serif text-[clamp(2.75rem,11vw,4.5rem)] leading-[1.1] tracking-[-0.01em] transition-colors duration-500 group-hover/menu:text-charcoal/35 hover:text-charcoal! ${
                            isActive ? 'text-brown italic' : 'text-charcoal'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </motion.div>
                  </li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.7, ease: EASE_ELEGANT } }}
              className="mt-auto pt-14 md:landscape:mt-0 md:landscape:pt-0"
            >
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-brown/15 pt-8 md:grid-cols-3 md:landscape:grid-cols-1 md:landscape:gap-y-7 md:landscape:border-t-0 md:landscape:pt-0">
                <InfoBlock title="Студія" className="col-span-2 md:col-span-1">
                  <ExternalLink href={STUDIO.address.mapUrl} className="link-underline inline-block text-brown">
                    {STUDIO.address.street}, {STUDIO.address.city}
                  </ExternalLink>
                  <StudioPhone className="mt-1.5 block w-fit text-base" />
                </InfoBlock>

                <InfoBlock title="Графік">
                  <dl className="space-y-1 tabular-nums">
                    {STUDIO.hours.map((row) => (
                      <div key={row.days} className="flex gap-3">
                        <dt className="text-brown">{row.days}</dt>
                        <dd>{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </InfoBlock>

                <InfoBlock title="Соцмережі">
                  <SocialLinks className="space-y-1" linkClassName="text-charcoal hover:text-brown" />
                </InfoBlock>
              </div>

              <ButtonLink to={ROUTES.booking} variant="solid" onClick={onNavigate} className="mt-10 w-full">
                Записатися
              </ButtonLink>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
