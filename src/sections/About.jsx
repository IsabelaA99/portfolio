import { about } from '../data/profile'
import { ui } from '../data/site'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/motion/Reveal'

export default function About() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="sobre-title" className="container-page py-20 outline-none sm:py-28">
      <SectionHeader id="sobre-title" label={about.label} number={about.number} title={about.title}>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{about.intro}</p>
      </SectionHeader>

      <ul className="grid gap-4 md:grid-cols-3">
        {about.pillars.map((pillar, i) => (
          <Reveal as="li" delay={i * 0.08} key={pillar.title} className="card p-6 hover:border-accent/40 hover:shadow-[var(--shadow-glow)]">
            <span aria-hidden="true" className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
            <h3 className="mt-3 font-display text-xl font-semibold">{pillar.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{pillar.body}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-5 font-display text-sm font-semibold tracking-[0.2em] text-muted uppercase">{ui.about.metricsTitle}</h3>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {about.metrics.map((m) => (
              <div key={m.label} className="card flex flex-col-reverse p-5">
                <dt className="mt-2 text-sm leading-snug text-muted">{m.label}</dt>
                <dd className="font-display text-5xl font-bold text-gradient">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-5 font-display text-sm font-semibold tracking-[0.2em] text-muted uppercase">{ui.about.educationTitle}</h3>
          <ol className="relative border-l border-line pl-6">
            {about.education.map((item) => (
              <li key={item.title} className="relative pb-6 last:pb-0">
                <span aria-hidden="true" className="absolute top-1.5 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-accent bg-space-950" />
                <p className="text-xs font-medium tracking-wide text-accent uppercase">{item.period}</p>
                <p className="mt-1 font-display font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
