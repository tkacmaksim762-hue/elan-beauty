import { motion } from 'framer-motion'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'

/**
 * Closing invitation of the gallery: book a visit or look through the services.
 * Solid beige: it meets the section above and the dark footer at clean edges.
 */
export default function GalleryInvitation() {
  return (
    <section
      aria-labelledby="gallery-invitation-title"
      className="bg-beige pt-24 pb-24 text-center md:pt-32 md:pb-32 lg:pt-40 lg:pb-40"
    >
      <div className="page-container flex flex-col items-center">
        <MixHeading id="gallery-invitation-title" lead="Відчуйте це" accent="наживо" align="center" />
        <motion.p {...fadeUpOnView(0.1)} className="lead-note mt-8 max-w-[28rem] text-brown">
          Оберіть процедуру й зручний час — майстер підготує все до вашого приходу.
        </motion.p>
        <motion.div {...fadeUpOnView(0.2)} className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <ButtonLink to={ROUTES.booking} variant="solid">
            Записатися
          </ButtonLink>
          <ButtonLink to={ROUTES.services}>Наші послуги</ButtonLink>
        </motion.div>
      </div>
    </section>
  )
}
