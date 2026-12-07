import { mastersFor } from '@/data/booking'
import OptionMark from './OptionMark'

/**
 * Step «Майстриня»: the masters who do procedures of the chosen category, as cards with a portrait.
 * When only one master does them, she is already chosen, and a short line says so.
 */
export default function SpecialistStep({ choice, categoryTitle, onSelect }) {
  const masters = mastersFor(choice.categoryId)

  return (
    <fieldset>
      <legend className="max-w-[34rem] text-[15px] leading-[1.7] text-pretty text-brown md:text-base">
        {masters.length === 1
          ? `Категорію «${categoryTitle}» у студії веде одна майстриня — ми вже обрали її для вас.`
          : `Майстрині, які працюють у категорії «${categoryTitle}».`}
      </legend>

      <div className={`mt-8 grid gap-4 md:mt-10 ${masters.length > 1 ? 'sm:grid-cols-2' : 'max-w-[34rem]'}`}>
        {masters.map((member) => {
          const isChecked = member.id === choice.specialistId
          return (
            <label
              key={member.id}
              className={`group flex cursor-pointer gap-5 border p-4 transition-colors duration-300 md:p-5 ${
                isChecked ? 'border-charcoal' : 'border-charcoal/15 hover:border-charcoal/50'
              }`}
            >
              <input
                type="radio"
                name="specialist"
                value={member.id}
                checked={isChecked}
                onChange={() => onSelect(member.id)}
                className="peer sr-only"
              />
              <img
                {...member.image}
                sizes="112px"
                alt=""
                className="aspect-[3/4] w-24 shrink-0 bg-beige object-cover md:w-28"
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-brown uppercase">{member.role}</span>
                <span className="mt-1.5 font-serif text-[1.5rem] leading-[1.15] text-charcoal">{member.name}</span>
                <span className="mt-2 text-sm leading-[1.6] text-pretty text-brown">{member.about}</span>
              </span>
              <OptionMark checked={isChecked} />
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
