import { useSyncExternalStore } from 'react'

/** From this width the layout leaves phones behind: the site's `md` breakpoint (app.css). */
export const WIDE = '(min-width: 47.5rem)'

/** Whether the screen is at least WIDE. Never, when the page is prerendered. */
export function useWide() {
  return useSyncExternalStore(
    (changed) => {
      const query = matchMedia(WIDE)
      query.addEventListener('change', changed)
      return () => query.removeEventListener('change', changed)
    },
    () => matchMedia(WIDE).matches,
    () => false,
  )
}
