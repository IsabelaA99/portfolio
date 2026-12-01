import Reveal from '../motion/Reveal'

/** Cabeçalho numerado de seção: "Sobre / 01", título em duas linhas e divisória. */
export default function SectionHeader({ id, label, number, title, children }) {
  return (
    <Reveal as="header" className="mb-10 sm:mb-14">
      <p className="mb-4 font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
        {label} <span className="text-muted">/ {number}</span>
      </p>
      <h2 id={id} className="font-display text-3xl leading-tight font-bold text-balance sm:text-5xl">
        <span className="block">{title[0]}</span>
        <span className="block text-muted">{title[1]}</span>
      </h2>
      <div aria-hidden="true" className="mt-6 h-px w-full bg-gradient-to-r from-accent/50 via-line to-transparent" />
      {children}
    </Reveal>
  )
}
