import ArrowLink from '@/components/ui/ArrowLink'
import ButtonLink from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

/** «Записатися» + «Усі послуги та ціни» under the services list. */
export default function ServicesActions({ className = '' }) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-center md:gap-10 ${className}`}>
      <ButtonLink to={ROUTES.booking} variant="solid" className="w-full md:w-auto">
        Записатися
      </ButtonLink>
      <ArrowLink to={ROUTES.services} className="self-start md:self-auto">
        Усі послуги та ціни
      </ArrowLink>
    </div>
  )
}
