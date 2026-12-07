import TeamHero from '@/components/team/TeamHero'
import TeamInvitation from '@/components/team/TeamInvitation'
import TeamPortraits from '@/components/team/TeamPortraits'

/**
 * «Команда» page, concept "Портрети на тлі ÉLAN":
 * title → portraits of the six team members over a giant pale «ÉLAN» / «BEAUTY» → invitation to book.
 */
export default function TeamPage() {
  return (
    <>
      <TeamHero />
      <TeamPortraits />
      <TeamInvitation />
    </>
  )
}
