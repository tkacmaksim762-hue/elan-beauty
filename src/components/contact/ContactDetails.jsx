import ExternalLink from '@/components/ui/ExternalLink'
import LongArrow from '@/components/ui/LongArrow'
import SocialLinks from '@/components/ui/SocialLinks'
import StudioPhone from '@/components/ui/StudioPhone'
import { STUDIO } from '@/data/studio'

const VALUE = 'font-serif text-[1.625rem] leading-[1.25] text-charcoal md:text-[1.875rem]'
const ACTION =
  'group inline-flex items-center gap-4 py-2 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-brown uppercase transition-colors duration-300 hover:text-charcoal'

/** One line of the list: a small label, the value and (optionally) what you can do with it. */
function DetailRow({ label, children, action }) {
  return (
    <li className="grid gap-y-2 py-6 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-x-6 md:py-7">
      <p className="pt-2 text-[11px] font-semibold tracking-[0.24em] text-brown uppercase md:text-xs">{label}</p>
      <div className="flex flex-col items-start gap-2">
        {children}
        {action}
      </div>
    </li>
  )
}

/**
 * The studio's contacts as a list with fine lines: address, phone, e-mail, hours and social media.
 * Every value comes from src/data/studio.js. The phone and the e-mail are plain text, not links,
 * because the contacts of this demo studio are invented. The list is static: it is simply there, with no
 * appearing animation while scrolling.
 */
export default function ContactDetails() {
  return (
    <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      <DetailRow
        label="Адреса"
        action={
          <ExternalLink
            href={STUDIO.address.mapUrl}
            aria-label="Прокласти маршрут у Google Maps (відкриється в новій вкладці)"
            className={ACTION}
          >
            Прокласти маршрут
            <LongArrow />
          </ExternalLink>
        }
      >
        <address className={`not-italic ${VALUE}`}>
          {STUDIO.address.street}
          <span className="block text-brown">{STUDIO.address.city}</span>
        </address>
      </DetailRow>

      <DetailRow label="Телефон">
        <StudioPhone className={VALUE} />
      </DetailRow>

      <DetailRow label="E-mail">
        <span className={`break-all ${VALUE}`}>{STUDIO.email}</span>
      </DetailRow>

      <DetailRow label="Графік">
        <dl className="grid w-full max-w-[22rem] grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          {STUDIO.hours.map(({ days, time }) => (
            <div key={days} className="contents">
              <dt className={VALUE}>{days}</dt>
              <dd className={`text-right tabular-nums ${VALUE}`}>{time}</dd>
            </div>
          ))}
        </dl>
      </DetailRow>

      <DetailRow label="Соцмережі">
        <SocialLinks
          className="flex flex-wrap gap-x-8 gap-y-1"
          linkClassName="font-serif text-[1.5rem] text-charcoal hover:text-brown md:text-[1.625rem]"
        />
      </DetailRow>
    </ul>
  )
}
