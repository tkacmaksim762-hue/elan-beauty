import PagePlaceholder from '@/components/layout/PagePlaceholder'
import ButtonLink from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export default function NotFoundPage() {
  return (
    <PagePlaceholder title="Сторінку" accent="не знайдено" description="Можливо, її перенесли або адресу введено з помилкою.">
      <ButtonLink to={ROUTES.home} className="mt-10 self-start">
        На головну
      </ButtonLink>
    </PagePlaceholder>
  )
}
