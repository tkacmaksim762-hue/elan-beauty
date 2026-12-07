import { Link } from 'react-router'
import LongArrow from './LongArrow'

/** Secondary text link with the growing editorial arrow, e.g. «Познайомитися з командою →». */
export default function ArrowLink({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-4 py-2 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-charcoal uppercase ${className}`}
    >
      {children}
      <LongArrow />
    </Link>
  )
}
