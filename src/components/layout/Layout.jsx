import { Suspense } from 'react'
import { Outlet } from 'react-router'
import useMobileMenu from '@/hooks/useMobileMenu'
import usePageTitle from '@/hooks/usePageTitle'
import Footer from './footer/Footer'
import Header from './header/Header'
import ScrollToTop from './ScrollToTop'

// Shared wrapper for every page: header, page content, footer.
export default function Layout() {
  const menu = useMobileMenu()
  usePageTitle()

  return (
    <>
      <ScrollToTop />

      {/* Lets keyboard users jump straight past the navigation */}
      <a
        href="#main"
        className="sr-only z-[60] bg-charcoal px-4 py-3 text-xs tracking-[0.16em] text-ivory uppercase focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Перейти до змісту
      </a>

      <Header menu={menu} />

      {/* While the mobile menu is open, the page behind it can't be focused or clicked */}
      <main id="main" tabIndex={-1} inert={menu.isOpen} className="min-h-svh pt-16 outline-none lg:pt-24">
        {/* Pages load as separate files: while one is loading, the area stays empty (Ivory) for a moment */}
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>

      <Footer inert={menu.isOpen} />
    </>
  )
}
