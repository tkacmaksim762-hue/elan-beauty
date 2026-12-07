/**
 * Progress of the booking form: four thin lines with the step names under them.
 * Finished steps can be clicked to go back; the next ones open only with «Далі».
 * Phones show «Крок 2 з 4 · Майстриня» instead of all four names.
 */
export default function StepProgress({ steps, current, onGo }) {
  return (
    <nav aria-label="Кроки запису">
      <ol className="grid grid-cols-4 gap-2 md:gap-3">
        {steps.map((step, index) => {
          const isDone = index < current
          const isCurrent = index === current
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onGo(index)}
                disabled={!isDone}
                aria-current={isCurrent ? 'step' : undefined}
                className="group block w-full cursor-pointer pt-2 text-left disabled:cursor-default"
              >
                <span
                  aria-hidden="true"
                  className={`block transition-colors duration-500 ${
                    isCurrent ? 'h-0.5 bg-charcoal' : isDone ? 'h-px bg-charcoal' : 'h-px bg-charcoal/15'
                  }`}
                />
                <span
                  className={`mt-3 block text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 max-sm:sr-only md:text-xs ${
                    isCurrent ? 'text-charcoal' : isDone ? 'text-brown group-hover:text-charcoal' : 'text-brown/50'
                  }`}
                >
                  {step.label}
                  {isDone && <span className="sr-only"> — готово, повернутися</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <p aria-hidden="true" className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-brown uppercase sm:hidden">
        Крок {current + 1} з {steps.length} · <span className="text-charcoal">{steps[current].label}</span>
      </p>
    </nav>
  )
}
