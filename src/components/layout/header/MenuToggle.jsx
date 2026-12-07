// Two thin lines that turn into a cross when the menu is open.
const LINE = 'absolute left-0 h-px w-full bg-charcoal transition-transform duration-500 ease-elegant'

export default function MenuToggle({ isOpen, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
      className={`-mr-2.5 flex size-11 items-center justify-center ${className}`}
    >
      <span className="relative block h-2 w-7">
        <span className={`${LINE} top-0 ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
        <span className={`${LINE} bottom-0 ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
      </span>
    </button>
  )
}
