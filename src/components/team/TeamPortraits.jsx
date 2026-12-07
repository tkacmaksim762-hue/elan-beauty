import { TEAM } from '@/data/team'
import TeamCard from './TeamCard'

// The team is shown in rows of three; behind each row a huge, barely visible word
// from the logo: «ÉLAN» behind the first row, «BEAUTY» behind the second.
const ROWS = [
  { word: 'ÉLAN', members: TEAM.slice(0, 3) },
  { word: 'BEAUTY', members: TEAM.slice(3, 6) },
]

// Position of each card in its row. Computers: three columns, the middle one lower.
// Tablets: two columns, the second one lower; the third card spans both columns with
// the text beside the photo, so no card stands alone. Phones: one column, cards
// alternately pressed to the left and right edge.
const PLACES = [
  { card: 'w-[86%] sm:w-auto' },
  { card: 'ml-auto w-[86%] sm:ml-0 sm:mt-24 sm:w-auto lg:mt-32' },
  {
    card: 'w-[86%] sm:col-span-2 sm:grid sm:w-auto sm:grid-cols-2 sm:items-end sm:gap-x-6 lg:col-span-1 lg:block',
    text: 'sm:pb-2 lg:pb-0',
  },
]

/**
 * Portraits of the team «на тлі ÉLAN»: staggered cards over a giant pale wordmark.
 * The word is decorative only, so screen readers skip it (aria-hidden).
 */
export default function TeamPortraits() {
  return (
    <section aria-label="Майстрині студії" className="overflow-hidden pt-10 pb-24 md:pt-14 md:pb-32 lg:pt-16 lg:pb-40">
      <div className="page-container flex flex-col gap-16 md:gap-20 lg:gap-24">
        {ROWS.map(({ word, members }) => (
          /* Room above the cards for the upper half of the word */
          <div key={word} className="relative isolate pt-[13vw] md:pt-[min(10vw,144px)]">
            <p
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -z-10 -translate-x-1/2 font-serif text-[26vw] leading-none whitespace-nowrap text-beige select-none md:text-[20vw] lg:text-[min(22vw,320px)]"
            >
              {word}
            </p>
            <div className="flex flex-col gap-16 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-20 lg:grid-cols-3 lg:gap-x-8">
              {members.map((member, index) => (
                <TeamCard
                  key={member.id}
                  member={member}
                  delay={(index % 3) * 0.1}
                  className={PLACES[index].card}
                  textClassName={PLACES[index].text}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
