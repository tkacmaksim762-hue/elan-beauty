import { useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'
import ExternalLink from '@/components/ui/ExternalLink'
import LongArrow from '@/components/ui/LongArrow'
import Logo from '@/components/ui/Logo'
import SocialLinks from '@/components/ui/SocialLinks'
import StudioPhone from '@/components/ui/StudioPhone'
import { FOOTER_LINKS, ROUTES } from '@/constants/routes'
import { STUDIO } from '@/data/studio'
import FooterColumn from './FooterColumn'

const LINK = 'link-underline text-beige transition-colors duration-300 hover:text-ivory'
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ inert }) {
  const prefersReducedMotion = useReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer inert={inert} className="overflow-hidden bg-charcoal text-sm text-beige">
      <div className="page-container">
        {/* Closing statement */}
        <div className="flex flex-col gap-8 border-b border-ivory/15 pt-20 pb-14 md:flex-row md:items-end md:justify-between lg:pt-30 lg:pb-20">
          <p className="max-w-xl font-serif text-4xl leading-[1.08] text-ivory md:text-5xl lg:text-[56px]">
            Краса, що починається <br className="hidden sm:block" />з <em className="text-rose">уваги</em>.
          </p>
          <Link
            to={ROUTES.booking}
            className="group inline-flex shrink-0 items-center gap-4 self-start text-xs font-medium tracking-[0.16em] text-ivory uppercase md:self-auto"
          >
            Записатися на візит
            <LongArrow />
          </Link>
        </div>

        {/* Columns, with the oversized wordmark quietly behind them */}
        <div className="relative isolate grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-x-8 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 flex w-screen max-w-[1440px] -translate-x-1/2 items-center justify-center select-none"
          >
            {/* Nudged down a little: the font reserves empty space below the letters */}
            <p className="translate-y-[0.06em] font-serif text-[34vw] leading-none font-medium tracking-[0.02em] whitespace-nowrap text-ivory/[0.05] min-[1440px]:text-[490px]">
              ÉLAN
            </p>
          </div>

          <div className="col-span-2 lg:col-span-4">
            <Logo size="lg" tone="light" />
            <p className="mt-6 max-w-xs leading-[1.7]">{STUDIO.description}</p>
            {/* This is a portfolio piece: say so plainly, so nobody takes the studio or its contacts for real */}
            <p className="mt-8 max-w-xs border-t border-ivory/15 pt-5 text-xs leading-[1.7]">
              <span className="block font-medium tracking-[0.16em] text-rose uppercase">
                Демонстраційний проєкт для портфоліо
              </span>
              <span className="mt-1.5 block text-beige/70">Студія, контакти, ціни та відгуки вигадані.</span>
            </p>
          </div>

          <FooterColumn title="Навігація" className="lg:col-span-2 lg:col-start-6">
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>

          {/* Comes before "Студія" on phones, moves to the last column on desktop */}
          <FooterColumn title="Соцмережі" className="lg:order-last lg:col-span-2">
            <SocialLinks className="space-y-2" linkClassName="text-beige hover:text-ivory" />
          </FooterColumn>

          <FooterColumn title="Студія" className="col-span-2 lg:col-span-3">
            <address className="space-y-3 leading-[1.7] not-italic">
              <ExternalLink href={STUDIO.address.mapUrl} className={`${LINK} inline-block`}>
                {STUDIO.address.street}
                <br />
                {STUDIO.address.city}
              </ExternalLink>
              <StudioPhone className="block w-fit text-lg text-ivory lg:text-sm lg:text-beige" />
              <span className="block w-fit">{STUDIO.email}</span>
            </address>

            <h3 className="mt-10 font-sans text-[11px] font-medium tracking-[0.2em] text-rose uppercase">Графік</h3>
            <dl className="mt-5 max-w-60 space-y-2 tabular-nums">
              {STUDIO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-6">
                  <dt>{row.days}</dt>
                  <dd className="text-ivory">{row.time}</dd>
                </div>
              ))}
            </dl>
          </FooterColumn>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between gap-6 border-t border-ivory/15 py-6 text-xs text-beige/60">
          <p>© {CURRENT_YEAR} ÉLAN BEAUTY. Усі права захищено.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 py-2 tracking-[0.16em] uppercase transition-colors duration-300 hover:text-ivory"
          >
            Нагору
            <ArrowUp
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-3.5 transition-transform duration-500 ease-elegant group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
