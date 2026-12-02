/**
 * Capa do projeto: usa a imagem se existir; senão, gera uma capa decorativa com as cores do projeto.
 * A capa gerada não repete o nome do projeto (ele já aparece logo abaixo, no cartão e na página).
 */
export default function ProjectCover({ project, className = '' }) {
  if (project.cover) {
    return (
      <img
        src={project.cover}
        alt={project.coverAlt ?? ''}
        loading="lazy"
        decoding="async"
        className={`aspect-[16/9] w-full object-cover object-top ${className}`}
      />
    )
  }
  const [from, to] = project.accent
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[16/9] w-full overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${from}55, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${to}45, transparent 60%), #0b1229` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      {/* monograma decorativo: só a inicial, grande e translúcida */}
      <span
        className="absolute -right-2 -bottom-10 font-display text-[9rem] leading-none font-bold select-none"
        style={{ color: 'transparent', WebkitTextStroke: `1.5px ${to}66` }}
      >
        {project.title.charAt(0)}
      </span>
      <span className="absolute top-4 left-5 h-1.5 w-10 rounded-full" style={{ background: `linear-gradient(90deg, ${from}, ${to})` }} />
    </div>
  )
}
