// The look of the studio's main buttons, shared by links (ButtonLink) and form buttons (Button).
const VARIANTS = {
  // Thin charcoal frame; charcoal fills in from the left on hover.
  outline: {
    button: 'border-charcoal text-charcoal hover:text-ivory focus-visible:text-ivory',
    fill: 'bg-charcoal',
  },
  // Solid charcoal; warm brown fills in from the left on hover.
  solid: {
    button: 'border-charcoal bg-charcoal text-ivory hover:border-brown',
    fill: 'bg-brown',
  },
  // For dark photos: solid ivory; dusty rose fills in from the left on hover.
  light: {
    button: 'border-ivory bg-ivory text-charcoal hover:border-rose focus-visible:border-rose',
    fill: 'bg-rose',
  },
  // For dark photos: thin ivory frame; ivory fills in from the left on hover.
  outlineLight: {
    button: 'border-ivory/70 text-ivory hover:border-ivory hover:text-charcoal focus-visible:text-charcoal',
    fill: 'bg-ivory',
  },
}

/** Classes of the button frame for the given variant. */
export function buttonClassName(variant = 'outline', className = '') {
  return `group relative inline-flex items-center justify-center gap-3 overflow-hidden border px-[26px] py-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-500 ease-elegant ${VARIANTS[variant].button} ${className}`
}

/** Classes of the colour that fills the button on hover. */
export function buttonFillClassName(variant = 'outline') {
  return VARIANTS[variant].fill
}
