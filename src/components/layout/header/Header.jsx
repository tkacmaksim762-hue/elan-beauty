import { motion } from 'framer-motion'
import { Link } from 'react-router'
import ButtonLink from '@/components/ui/ButtonLink'
import Logo from '@/components/ui/Logo'
import { EASE_ELEGANT } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import useHeaderScroll from '@/hooks/useHeaderScroll'
import DesktopNav from './DesktopNav'
import MenuToggle from './MenuToggle'
import MobileMenu from './MobileMenu'

/**
 * Site header.
 * - Always the same size with a solid beige background (a shade darker than the page), so it moves as one piece.
 * - Logo and booking button sit near the screen edges on any width (no 1440px limit like the page content);
 *   the menu stays in the centre.
 * - Scrolling down slides it away smoothly; scrolling up slides it back the same way.
 * - Away from the very top a hairline border separates it from the page.
 */
export default function Header({ menu }) {
  const { isScrolled, isHidden } = useHeaderScroll()
  const hasBorder = isScrolled || menu.isOpen
  const shouldHide = isHidden && !menu.isOpen

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: shouldHide ? '-100%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE_ELEGANT }}
        className={`fixed inset-x-0 top-0 z-50 border-b bg-beige transition-[border-color] duration-500 ${
          hasBorder ? 'border-brown/10' : 'border-transparent'
        }`}
      >
        <div className="grid h-16 w-full grid-cols-[1fr_auto] px-5 md:px-8 xl:px-10 items-center nav:grid-cols-[1fr_auto_1fr] lg:h-24">
          <Logo onClick={menu.close} className="justify-self-start" />

          {/* Full menu from 900px (e.g. a laptop browser window that is not maximised) */}
          <DesktopNav className="hidden nav:block" />

          <div className="flex items-center gap-5 justify-self-end">
            {/* Full button on tablets and computers. Phones, and narrow windows that already show
                the full menu (900–1023px), get the compact «Запис» link so everything fits. */}
            <div className="hidden md:block nav:hidden lg:block">
              <ButtonLink to={ROUTES.booking} onClick={menu.close}>
                Записатися
              </ButtonLink>
            </div>
            <Link
              to={ROUTES.booking}
              onClick={menu.close}
              className="link-underline text-xs font-medium tracking-[0.16em] text-charcoal uppercase md:hidden nav:inline lg:hidden"
            >
              Запис
            </Link>
            <MenuToggle isOpen={menu.isOpen} onClick={menu.toggle} className="nav:hidden" />
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={menu.isOpen} onNavigate={menu.close} />
    </>
  )
}
