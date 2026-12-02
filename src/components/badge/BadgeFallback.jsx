import foto from '../../assets/foto.jpg'
import { profile } from '../../data/profile'

/**
 * Crachá estático pendurado por uma fita (HTML/CSS). Usado em telas pequenas,
 * com prefers-reduced-motion e quando o WebGL não está disponível.
 */
export default function BadgeFallback({ className = '' }) {
  return (
    <figure
      className={`relative mx-auto flex w-[11.5rem] flex-col items-center sm:w-[17rem] ${className}`}
      aria-label={`Crachá de ${profile.shortName}`}
    >
      {/* fita (mais curta no celular, para o conteúdo aparecer antes) */}
      <div aria-hidden="true" className="relative h-14 w-7 sm:h-32 sm:w-9">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-strong/80 to-accent-strong [mask-image:linear-gradient(to_bottom,transparent,black_25%)]" />
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/20" />
      </div>
      {/* presilha */}
      <div aria-hidden="true" className="-mt-1 h-5 w-12 rounded-md border border-white/25 bg-gradient-to-b from-slate-300 to-slate-500" />

      <div className="motion-safe:animate-[sway_9s_ease-in-out_infinite] origin-top -mt-1 w-full">
        <div className="card overflow-hidden p-0 shadow-[var(--shadow-glow)]">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
            <span className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">Portfolio</span>
            <span aria-hidden="true" className="h-2.5 w-10 rounded-full bg-white/10" />
          </div>
          <div className="p-4">
            {profile.photo.available ? (
              <img
                src={foto}
                alt={profile.photo.alt}
                width="480"
                height="640"
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            ) : (
              <div className="grid aspect-[3/4] w-full place-items-center rounded-xl bg-space-800 font-display text-5xl font-bold text-gradient">
                {profile.initials}
              </div>
            )}
            <figcaption className="mt-4">
              <p className="font-display text-lg leading-tight font-bold">{profile.shortName}</p>
              <p className="mt-1 text-xs text-muted">{profile.role}</p>
            </figcaption>
          </div>
        </div>
      </div>
    </figure>
  )
}
