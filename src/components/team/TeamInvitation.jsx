import { motion } from 'framer-motion'
import ButtonLink from '@/components/ui/ButtonLink'
import MixHeading from '@/components/ui/MixHeading'
import { fadeUpOnView } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'

/**
 * Closing invitation of the «Команда» page: book a visit, or ask for advice first.
 * The dark, warm section of the page: solid Warm Brown under the ivory team section;
 * the brown meets the charcoal footer at a clean edge.
 */
export default function TeamInvitation() {
  return (
    <section
      aria-labelledby="team-invitation-title"
      className="bg-brown pt-24 pb-24 text-center md:pt-32 md:pb-32 lg:pt-40 lg:pb-40"
    >
      <div className="page-container flex flex-col items-center">
        <MixHeading
          id="team-invitation-title"
          lead="Не знаєте, до кого"
          accent="записатися?"
          align="center"
          tone="dark"
        />
        <motion.p {...fadeUpOnView(0.1)} className="lead-note mt-8 max-w-[28rem] text-beige/85">
          Розкажіть про свої побажання — ми підкажемо, яка майстриня та процедура підійдуть саме вам.
        </motion.p>
        <motion.div {...fadeUpOnView(0.2)} className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <ButtonLink to={ROUTES.booking} variant="light">
            Записатися
          </ButtonLink>
          <ButtonLink to={ROUTES.contact} variant="outlineLight">
            Консультація
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  )
}
