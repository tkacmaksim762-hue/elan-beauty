import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'

const SIZES = {
  md: 'text-[28px]', // header
  lg: 'text-[34px]', // footer
}

const TONES = {
  dark: 'text-charcoal',
  light: 'text-ivory',
}

const SUBTITLE_LETTERS = 'BEAUTY'.split('')

/**
 * Typographic wordmark: "ÉLAN" in Cormorant with "BEAUTY" spread
 * underneath to exactly the same width. Always links to the home page.
 */
export default function Logo({ size = 'md', tone = 'dark', onClick, className = '' }) {
  return (
    <Link
      to={ROUTES.home}
      onClick={onClick}
      aria-label="ÉLAN BEAUTY: на головну"
      className={`inline-flex flex-col leading-none ${SIZES[size]} ${TONES[tone]} ${className}`}
    >
      {/* The negative right margin cancels the letter-spacing after the last letter */}
      <span className="-mr-[0.12em] font-serif font-medium tracking-[0.12em]">ÉLAN</span>
      <span aria-hidden="true" className="mt-[0.4em] flex justify-between font-sans text-[0.32em] font-medium">
        {SUBTITLE_LETTERS.map((letter, index) => (
          <span key={index}>{letter}</span>
        ))}
      </span>
    </Link>
  )
}
