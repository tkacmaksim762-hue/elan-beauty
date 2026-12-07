import { ArrowRight } from 'lucide-react'
import { buttonFillClassName } from './buttonStyle'

/** What goes inside a button: the colour that fills in on hover, the label and the arrow. */
export default function ButtonContent({ variant = 'outline', children }) {
  return (
    <>
      <span
        aria-hidden="true"
        // Fills in from the left on hover and leaves to the right, like the link underline
        className={`absolute inset-0 origin-right scale-x-0 transition-transform duration-700 ease-elegant group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 ${buttonFillClassName(variant)}`}
      />
      <span className="relative">{children}</span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.25}
        className="relative size-4 transition-transform duration-500 ease-elegant group-hover:translate-x-1"
      />
    </>
  )
}
