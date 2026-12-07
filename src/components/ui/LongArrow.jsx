/**
 * A thin editorial arrow whose line grows when the parent link (with the
 * `group` class) is hovered.
 */
export default function LongArrow({ className = '' }) {
  return (
    <span aria-hidden="true" className={`flex h-3 items-center ${className}`}>
      <span className="h-px w-8 bg-current transition-[width] duration-500 ease-elegant group-hover:w-14 group-focus-visible:w-14" />
      <svg viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1" className="-ml-[7px] h-3 w-2">
        <path d="M1 1l6 5-6 5" />
      </svg>
    </span>
  )
}
