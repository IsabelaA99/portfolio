import { useSyncExternalStore } from 'react'

/** true enquanto a media query casar (ex.: '(min-width: 1024px)'). */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => {
      if (!window.matchMedia) return () => {}
      const mql = window.matchMedia(query)
      mql.addEventListener?.('change', callback)
      return () => mql.removeEventListener?.('change', callback)
    },
    () => Boolean(window.matchMedia?.(query).matches),
    () => false,
  )
}
