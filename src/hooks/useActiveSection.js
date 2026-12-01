import { useEffect, useState } from 'react'

/**
 * Observa as seções da página e devolve o id da que está no meio da tela.
 * @param {string[]} ids ids das seções observadas
 * @param {boolean} enabled desliga a observação (ex.: fora da página inicial)
 */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      // faixa estreita no meio da viewport: só uma seção "ativa" por vez
      { rootMargin: '-45% 0px -50% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, enabled])

  return active
}
