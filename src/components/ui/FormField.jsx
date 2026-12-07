/**
 * A labelled form field with a thin underline (no boxes), as in printed forms.
 * - `multiline` turns it into a text area.
 * - `error` shows a short hint under the field; screen readers hear it too
 *   (aria-invalid + aria-describedby link the hint to the field).
 */
export default function FormField({ id, label, error, multiline = false, className = '', ...inputProps }) {
  const Control = multiline ? 'textarea' : 'input'
  const errorId = `${id}-error`

  return (
    <div className={className}>
      <label htmlFor={id} className="text-[11px] font-semibold tracking-[0.24em] text-brown uppercase md:text-xs">
        {label}
      </label>
      <Control
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`mt-2 block w-full resize-none border-b bg-transparent py-3 font-sans text-base text-charcoal transition-colors duration-300 placeholder:text-brown/50 focus:outline-none focus-visible:outline-none md:text-[17px] ${
          error ? 'border-charcoal' : 'border-charcoal/20 hover:border-charcoal/50 focus:border-charcoal'
        }`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-2 text-sm text-brown">
          <span aria-hidden="true">— </span>
          {error}
        </p>
      )}
    </div>
  )
}
