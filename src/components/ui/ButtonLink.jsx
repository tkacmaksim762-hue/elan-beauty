import { Link } from 'react-router'
import ButtonContent from './ButtonContent'
import { buttonClassName } from './buttonStyle'

/** A link styled as the studio's main button, e.g. «Записатися». */
export default function ButtonLink({ to, children, variant = 'outline', className = '', ...linkProps }) {
  return (
    <Link to={to} className={buttonClassName(variant, className)} {...linkProps}>
      <ButtonContent variant={variant}>{children}</ButtonContent>
    </Link>
  )
}
