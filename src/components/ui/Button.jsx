import ButtonContent from './ButtonContent'
import { buttonClassName } from './buttonStyle'

/** A real <button> (e.g. to send a form) that looks exactly like ButtonLink. */
export default function Button({ children, variant = 'solid', type = 'button', className = '', ...buttonProps }) {
  return (
    <button type={type} className={buttonClassName(variant, `cursor-pointer ${className}`)} {...buttonProps}>
      <ButtonContent variant={variant}>{children}</ButtonContent>
    </button>
  )
}
