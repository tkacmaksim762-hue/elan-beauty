import BrandIntro from '@/components/home/BrandIntro'
import Hero from '@/components/home/Hero'
import GalleryPreview from '@/components/home/GalleryPreview'
import Principles from '@/components/home/Principles'
import Testimonials from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <Principles />
      <GalleryPreview />
      <Testimonials />
    </>
  )
}
