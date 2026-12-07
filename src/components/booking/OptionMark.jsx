import { Check } from 'lucide-react'

/**
 * The visible mark of a hidden radio button (a small circle with a dot) or checkbox (a square with a tick).
 * Put it right after the <input className="peer sr-only">, so it can show the keyboard focus ring.
 */
export default function OptionMark({ checked, type = 'radio' }) {
  const shape = type === 'radio' ? 'rounded-full' : ''
  return (
    <span
      aria-hidden="true"
      className={`mt-1 flex size-[18px] shrink-0 items-center justify-center border transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-charcoal ${shape} ${
        checked ? 'border-charcoal' : 'border-charcoal/30 group-hover:border-charcoal/70'
      }`}
    >
      {type === 'radio' ? (
        <span
          className={`size-2 rounded-full bg-charcoal transition-opacity duration-300 ${checked ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <Check
          strokeWidth={1.75}
          className={`size-3.5 text-charcoal transition-opacity duration-300 ${checked ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </span>
  )
}
