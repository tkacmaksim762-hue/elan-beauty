import { useEffect } from 'react'

/**
 * Moves the keyboard focus to the element with this id when the component appears
 * (only if `enabled`). Used after a step change, so keyboard and screen reader users
 * continue reading from the new heading instead of the button they pressed.
 */
export default function useFocusOnMount(id, enabled) {
  useEffect(() => {
    if (enabled) document.getElementById(id)?.focus({ preventScroll: true })
  }, [id, enabled])
}
