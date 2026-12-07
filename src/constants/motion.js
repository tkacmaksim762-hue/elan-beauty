// Shared animation curves, so every movement on the site feels consistent.
// (Same values as the `ease-elegant` / `ease-curtain` classes in index.css.)
export const EASE_ELEGANT = [0.22, 1, 0.36, 1] // soft, slow finish
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] // smooth start and finish

// Scroll-triggered animations play once, when about a third of the element is visible.
export const VIEWPORT_ONCE = { once: true, amount: 0.3 }

// Soft fade-and-rise that starts when the element scrolls into view.
export const fadeUpOnView = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: { duration: 0.8, ease: EASE_ELEGANT, delay },
})
