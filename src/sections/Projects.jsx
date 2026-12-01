import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects, projectsSection } from '../data/projects'
import { certificates } from '../data/certificates'
import { ui } from '../data/site'
import SectionHeader from '../components/ui/SectionHeader'
import Tabs from '../components/ui/Tabs'
import Chip from '../components/ui/Chip'
import ProjectCover from '../components/ui/ProjectCover'
import { ArrowIcon, LockIcon } from '../components/ui/Icons'
import Reveal from '../components/motion/Reveal'

function ProjectCard({ project, index }) {
  return (
    <Reveal as="li" delay={index * 0.08} className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-[var(--shadow-glow)] motion-reduce:hover:translate-y-0">
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span>{project.period}</span>
          {project.links.repoPrivate && (
            <span className="inline-flex items-center gap-1"><LockIcon /> {ui.projectDetail.repoPrivate}</span>
          )}
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s}><Chip>{s}</Chip></li>
          ))}
        </ul>
        <Link
          to={`/projetos/${project.slug}`}
          aria-label={ui.projects.detailsOf(project.title)}
          className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-sm font-medium transition group-hover:border-accent/60 group-hover:text-accent"
        >
          {ui.projects.details} <ArrowIcon />
        </Link>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const [tab, setTab] = useState('projects')
  const tabs = [
    { id: 'projects', label: projectsSection.tabs.projects },
    { id: 'certificates', label: projectsSection.tabs.certificates },
  ]

  return (
    <section id="projetos" tabIndex={-1} aria-labelledby="projetos-title" className="container-page py-20 outline-none sm:py-28">
      <SectionHeader id="projetos-title" label={projectsSection.label} number={projectsSection.number} title={projectsSection.title} />
      <Tabs tabs={tabs} active={tab} onChange={setTab} label={projectsSection.label}>
        {(active) =>
          active === 'projects' ? (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
            </ul>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((c) => (
                <li key={c.name} className="card p-5 hover:border-accent/40">
                  <p className="text-xs font-medium text-accent">{c.year}</p>
                  <h3 className="mt-2 font-display font-semibold leading-snug">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                </li>
              ))}
            </ul>
          )
        }
      </Tabs>
    </section>
  )
}
