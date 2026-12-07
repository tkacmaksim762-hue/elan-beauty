import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '@/data/studio'
import ExternalLink from './ExternalLink'

/** Instagram / Telegram / TikTok as text links with a small diagonal arrow. */
export default function SocialLinks({ className = '', linkClassName = '' }) {
  return (
    <ul className={className}>
      {SOCIAL_LINKS.map((social) => (
        <li key={social.label}>
          <ExternalLink
            href={social.href}
            aria-label={`${social.label} (відкриється в новій вкладці)`}
            className={`group inline-flex items-center gap-1.5 py-1 transition-colors duration-300 ${linkClassName}`}
          >
            {social.label}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-3.5 transition-transform duration-500 ease-elegant group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
            />
          </ExternalLink>
        </li>
      ))}
    </ul>
  )
}
