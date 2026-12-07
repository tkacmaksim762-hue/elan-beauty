import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'

const BRAND = 'ÉLAN BEAUTY'

// Browser tab title for each page. The home page keeps the full title from index.html.
const PAGE_TITLES = {
  [ROUTES.home]: `${BRAND} | Студія краси в Києві`,
  [ROUTES.services]: `Послуги та ціни | ${BRAND}`,
  [ROUTES.team]: `Команда | ${BRAND}`,
  [ROUTES.gallery]: `Галерея | ${BRAND}`,
  [ROUTES.contact]: `Контакти | ${BRAND}`,
  [ROUTES.booking]: `Онлайн-запис | ${BRAND}`,
  [ROUTES.cancelBooking]: `Скасувати запис | ${BRAND}`,
}

const NOT_FOUND_TITLE = `Сторінку не знайдено | ${BRAND}`

/** Sets the browser tab title whenever the visitor opens another page. */
export default function usePageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    // "/services/" and "/services" are the same page
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    document.title = PAGE_TITLES[path] ?? NOT_FOUND_TITLE
  }, [pathname])
}
