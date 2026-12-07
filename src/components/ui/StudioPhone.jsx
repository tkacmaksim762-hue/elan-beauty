import { STUDIO } from '@/data/studio'

/**
 * The studio's phone number as plain text, not a «tel:» link: this is a demo site for a portfolio,
 * and the number is invented, so a tap must not start a call to someone who may really own it.
 */
export default function StudioPhone({ className = '' }) {
  return <span className={`whitespace-nowrap ${className}`}>{STUDIO.phone.display}</span>
}
