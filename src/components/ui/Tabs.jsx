import { useId, useRef } from 'react'

/**
 * Abas acessíveis (padrão WAI-ARIA): setas esquerda/direita, Home e End movem o foco.
 * `tabs`: [{ id, label }]. `children(activeId)` renderiza o painel.
 */
export default function Tabs({ tabs, active, onChange, label, children }) {
  const baseId = useId()
  const refs = useRef([])

  const onKeyDown = (event, index) => {
    const last = tabs.length - 1
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onChange(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="glass inline-flex rounded-full p-1">
        {tabs.map((tab, i) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              ref={(el) => (refs.current[i] = el)}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={[
                'rounded-full px-5 py-2 text-sm font-medium transition-colors',
                selected ? 'bg-accent-strong text-white' : 'text-muted hover:text-ink',
              ].join(' ')}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${active}`}
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="mt-8 rounded-[var(--radius-card)] outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {children(active)}
      </div>
    </div>
  )
}
