// Single source of truth for page URLs and navigation labels.
// Import from here instead of typing paths by hand, so links never break.
export const ROUTES = {
  home: '/',
  services: '/services',
  team: '/team',
  gallery: '/gallery',
  contact: '/contact',
  booking: '/booking',
  cancelBooking: '/booking/cancel',
}

// Main navigation (header and mobile menu). Booking has its own button.
export const NAV_LINKS = [
  { label: 'Головна', to: ROUTES.home },
  { label: 'Послуги', to: ROUTES.services },
  { label: 'Команда', to: ROUTES.team },
  { label: 'Галерея', to: ROUTES.gallery },
  { label: 'Контакти', to: ROUTES.contact },
]

export const FOOTER_LINKS = [...NAV_LINKS, { label: 'Запис', to: ROUTES.booking }]
