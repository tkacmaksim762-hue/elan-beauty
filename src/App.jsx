import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router'
import Layout from '@/components/layout/Layout'
import { ROUTES } from '@/constants/routes'
import { lazy } from 'react'
import HomePage from '@/pages/HomePage'

// The home page is part of the main file, so the first screen appears right away.
// Every other page is a separate file that the browser downloads only when the visitor opens it.
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const TeamPage = lazy(() => import('@/pages/TeamPage'))
const GalleryPage = lazy(() => import('@/pages/GalleryPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const BookingPage = lazy(() => import('@/pages/BookingPage'))
const CancelBookingPage = lazy(() => import('@/pages/CancelBookingPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export default function App() {
  return (
    // reducedMotion="user": if the visitor's device asks for less motion,
    // elements appear in place instead of sliding or zooming.
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.services} element={<ServicesPage />} />
          <Route path={ROUTES.team} element={<TeamPage />} />
          <Route path={ROUTES.gallery} element={<GalleryPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path={ROUTES.booking} element={<BookingPage />} />
          <Route path={ROUTES.cancelBooking} element={<CancelBookingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}
