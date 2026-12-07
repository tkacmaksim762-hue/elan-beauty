import { motion } from 'framer-motion'
import MixHeading from '@/components/ui/MixHeading'
import RevealImage from '@/components/ui/RevealImage'
import { EASE_ELEGANT } from '@/constants/motion'
import { GALLERY_ITEMS } from '@/data/gallery'
import ContactDetails from './ContactDetails'

// The lounge photo from the gallery: two armchairs and a plant, a calm "welcome" picture.
const LOUNGE = GALLERY_ITEMS.find((item) => item.id === 'studio-lounge')

/**
 * First block of the «Контакти» page, concept "Візитівка":
 * - computers: title, short text and the contact list on the left; the lounge photo on the right;
 * - tablets and phones: title and text, then the photo, then the contacts.
 */
export default function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className="page-container pt-16 pb-4 md:pt-24 md:pb-8 lg:pt-32">
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <MixHeading
            as="h1"
            id="contact-title"
            lead="Завітайте"
            accent="до нас"
            size="display"
            trigger="mount"
            delay={0.35}
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_ELEGANT, delay: 0.7 }}
            className="lead-note mt-8 max-w-[28rem] text-brown md:mt-10"
          >
            Запишіться на процедуру, поставте запитання чи попросіть поради — ми з радістю допоможемо.
          </motion.p>
        </div>

        <RevealImage
          {...LOUNGE}
          sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, 80vw"
          reveal="fade"
          className="mt-14 aspect-[4/5] w-[80%] self-end md:w-[55%] lg:col-span-4 lg:col-start-9 lg:sticky lg:top-32 lg:row-span-2 lg:mt-0 lg:w-auto lg:self-start"
        />

        <div className="mt-14 md:mt-20 lg:col-span-7 lg:row-start-2 lg:mt-16">
          <ContactDetails />
        </div>
      </div>
    </section>
  )
}
