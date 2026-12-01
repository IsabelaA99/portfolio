/** Capa do projeto: usa a imagem se existir; senão, gera uma capa com as cores do projeto. */
export default function ProjectCover({ project, className = '' }) {
  if (project.cover) {
    return (
      <img
        src={project.cover}
        alt=""
        loading="lazy"
        decoding="async"
        className={`aspect-[16/9] w-full object-cover ${className}`}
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
      <span className="absolute bottom-4 left-5 font-display text-3xl font-bold text-white/90">{project.title}</span>
    </div>
  )
}
