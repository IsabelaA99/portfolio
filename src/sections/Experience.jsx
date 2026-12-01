import { useState } from 'react'
import { experience, experienceSection } from '../data/experience'
import SectionHeader from '../components/ui/SectionHeader'
import { PlusIcon } from '../components/ui/Icons'
import Reveal from '../components/motion/Reveal'

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0]?.id)

  return (
    <section id="experiencia" tabIndex={-1} aria-labelledby="experiencia-title" className="container-page py-20 outline-none sm:py-28">
      <SectionHeader id="experiencia-title" {...experienceSection}>
        <p className="mt-6 text-muted">{experienceSection.hint}</p>
      </SectionHeader>

      <ul className="flex flex-col gap-3">
        {experience.map((job, i) => {
          const open = openId === job.id
          const panelId = `exp-panel-${job.id}`
          const buttonId = `exp-button-${job.id}`
          return (
            <Reveal as="li" delay={i * 0.06} key={job.id} className={`card ${open ? 'border-accent/40' : 'hover:border-white/20'}`}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : job.id)}
                  className="flex w-full items-center gap-4 rounded-[var(--radius-card)] p-5 text-left sm:p-6"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="shrink-0 text-xs font-medium tracking-wide text-accent uppercase sm:w-40">{job.period}</span>
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-semibold">{job.role}</span>
                      <span className="block text-sm text-muted">{job.company}</span>
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted">
                    <PlusIcon open={open} />
                  </span>
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                <ul className="list-disc space-y-2 px-5 pb-6 pl-10 text-muted marker:text-accent sm:px-6 sm:pl-[calc(10rem+3rem)]">
                  {job.highlights.map((h) => (
                    <li key={h} className="leading-relaxed">{h}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
