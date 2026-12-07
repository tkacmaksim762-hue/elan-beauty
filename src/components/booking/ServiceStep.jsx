import { BOOKING_CATEGORIES } from '@/data/booking'
import { formatDuration } from '@/utils/format'
import OptionMark from './OptionMark'
import { formatVisitPrice } from './visit'

const CHIP =
  'cursor-pointer border px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-300'

/** Price and length on the right of an option: «1 100 ₴» over «2 год». */
function PriceAndTime({ price, duration, isAddon = false }) {
  return (
    <span className="shrink-0 text-right">
      <span className="block text-[15px] font-medium whitespace-nowrap text-charcoal md:text-base">
        {isAddon ? '+ ' : ''}
        {formatVisitPrice(price)}
      </span>
      <span className="mt-1 block text-[13px] whitespace-nowrap text-brown">{formatDuration(duration)}</span>
    </span>
  )
}

/**
 * Step «Процедура»: first the category (Манікюр, Педикюр…), then one procedure from its price list.
 * If the chosen procedure has extras (e.g. «Зміцнення нігтів»), they appear right under it as checkboxes.
 */
export default function ServiceStep({ choice, onCategory, onProcedure, onToggleAddon }) {
  const category = BOOKING_CATEGORIES.find((item) => item.id === choice.categoryId)

  return (
    <div>
      <div role="group" aria-label="Категорія послуг" className="flex flex-wrap gap-2">
        {BOOKING_CATEGORIES.map((item) => {
          const isActive = item.id === choice.categoryId
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onCategory(item.id)}
              aria-pressed={isActive}
              className={`${CHIP} ${
                isActive
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-charcoal/20 text-brown hover:border-charcoal hover:text-charcoal'
              }`}
            >
              {item.title}
            </button>
          )
        })}
      </div>

      <fieldset className="mt-10 md:mt-12">
        <legend className="sr-only">Процедура: {category.title}</legend>
        <ul className="border-t border-charcoal/15">
          {category.procedures.map((procedure) => {
            const isChecked = procedure.title === choice.procedure
            return (
              <li key={procedure.title} className="border-b border-charcoal/15">
                <label className="group flex cursor-pointer gap-4 py-5 md:gap-6 md:py-6">
                  <input
                    type="radio"
                    name="procedure"
                    value={procedure.title}
                    checked={isChecked}
                    onChange={() => onProcedure(procedure.title)}
                    className="peer sr-only"
                  />
                  <OptionMark checked={isChecked} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[1.375rem] leading-[1.2] text-charcoal md:text-[1.625rem]">
                      {procedure.title}
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-[1.6] text-pretty text-brown">
                      {procedure.description}
                    </span>
                  </span>
                  <PriceAndTime price={procedure.price} duration={procedure.duration} />
                </label>

                {isChecked && procedure.addons && (
                  <fieldset className="pb-6 pl-[34px] md:pl-[42px]">
                    <legend className="text-[11px] font-semibold tracking-[0.2em] text-brown uppercase">
                      Можна додати
                    </legend>
                    {procedure.addons.map((addon) => {
                      const isAdded = choice.addons.includes(addon.title)
                      return (
                        <label key={addon.title} className="group mt-3 flex cursor-pointer gap-4">
                          <input
                            type="checkbox"
                            checked={isAdded}
                            onChange={() => onToggleAddon(addon.title)}
                            className="peer sr-only"
                          />
                          <OptionMark checked={isAdded} type="checkbox" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-base text-charcoal">{addon.title}</span>
                            <span className="mt-0.5 block text-sm leading-[1.6] text-brown">{addon.description}</span>
                          </span>
                          <PriceAndTime price={addon.price} duration={addon.duration} isAddon />
                        </label>
                      )
                    })}
                  </fieldset>
                )}
              </li>
            )
          })}
        </ul>
      </fieldset>
    </div>
  )
}
