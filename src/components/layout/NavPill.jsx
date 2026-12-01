import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav, ui } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'

const ALL_SECTION_IDS = nav.flatMap((item) => item.sections)

/** Menu em pílula fixo no topo, com vidro fosco e item ativo destacado. */
export default function NavPill() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeSection = useActiveSection(ALL_SECTION_IDS, onHome)

  const activeId = useMemo(() => {
    if (!onHome) return 'projetos' // páginas de detalhe pertencem a "Projetos"
    return nav.find((item) => item.sections.includes(activeSection))?.id ?? 'inicio'
  }, [onHome, activeSection])

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <nav aria-label={ui.navLabel} className="glass rounded-full p-1 shadow-lg shadow-black/30">
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {nav.map((item) => {
            const isActive = item.id === activeId
            return (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'block rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors sm:px-4 sm:text-sm',
                    isActive
                      ? 'bg-accent-strong text-white shadow-[0_0_20px_-4px_rgb(59_130_246/0.8)]'
                      : 'text-muted hover:bg-white/5 hover:text-ink',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
