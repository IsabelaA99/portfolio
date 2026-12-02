import { useMemo, useState } from 'react'
import { stack, stackCategories, stackSection } from '../data/stack'
import { ui } from '../data/site'
import SectionHeader from '../components/ui/SectionHeader'
import TechIcon from '../components/ui/TechIcon'
import Reveal from '../components/motion/Reveal'

const LEVEL_STYLE = {
  profissional: 'text-emerald-300',
  projetos: 'text-accent',
  formacao: 'text-amber-200',
}

export default function Stack() {
  const [category, setCategory] = useState('todas')
  const items = useMemo(() => (category === 'todas' ? stack : stack.filter((t) => t.category === category)), [category])

  return (
    <section id="stack" tabIndex={-1} aria-labelledby="stack-title" className="container-page py-20 outline-none sm:py-28">
      <SectionHeader id="stack-title" label={stackSection.label} number={stackSection.number} title={stackSection.title} />

      <Reveal>
      <div role="group" aria-label={ui.stack.filterLabel} className="flex flex-wrap gap-2">
        {stackCategories.map((c) => {
          const active = c.id === category
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c.id)}
              className={[
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active ? 'border-accent-strong bg-accent-strong text-white' : 'border-line bg-white/[0.03] text-muted hover:text-ink',
              ].join(' ')}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        <span className="font-semibold text-ink">{items.length}</span> {ui.stack.countSuffix}
      </p>

      {/* 2 colunas compactas já no celular: com 1 coluna a lista passava de 2.500 px de rolagem. */}
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4" data-testid="stack-list">
        {items.map((t) => (
          <li key={t.name} className="card flex items-center gap-2.5 p-3 hover:border-accent/40 sm:gap-3 sm:p-4">
            <TechIcon tech={t} />
            <span className="min-w-0">
              <span className="block text-sm font-medium leading-tight break-words sm:text-base">{t.name}</span>
              <span className={`block text-xs ${LEVEL_STYLE[t.level]}`}>{stackSection.levels[t.level]}</span>
            </span>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  )
}
