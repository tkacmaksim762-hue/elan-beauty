/** A footer column with a small uppercase rose label on top. */
export default function FooterColumn({ title, className = '', children }) {
  return (
    <div className={className}>
      <h2 className="mb-5 font-sans text-[11px] font-medium tracking-[0.2em] text-rose uppercase">{title}</h2>
      {children}
    </div>
  )
}
