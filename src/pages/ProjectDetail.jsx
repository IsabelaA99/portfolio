import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects } from '../data/projects'
import { profile } from '../data/profile'
import { ui } from '../data/site'
import Chip from '../components/ui/Chip'
import ProjectCover from '../components/ui/ProjectCover'
import { ArrowIcon, GitHubIcon, LockIcon } from '../components/ui/Icons'
import NotFound from './NotFound'

function Block({ title, children }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-4 font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">{title}</h2>
      {children}
    </section>
  )
}

function ExternalLink({ href, children, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="card inline-flex items-center gap-3 px-4 py-3 text-sm font-medium hover:border-accent/40"
    >
      {icon}
      <span>{children}</span>
      <ArrowIcon direction="up-right" className="text-muted" />
    </a>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  const t = ui.projectDetail

  useEffect(() => {
    if (project) document.title = `${project.title} · ${profile.shortName}`
    return () => {
      document.title = `${profile.shortName} · ${profile.role}`
    }
  }, [project])

  if (!project) return <NotFound />

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const { links } = project

  return (
    <article className="container-page pt-28 pb-20 sm:pt-32">
      <nav aria-label={t.breadcrumbLabel} className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link to={{ pathname: '/', hash: '#projetos' }} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 hover:border-accent/50 hover:text-ink">
              <ArrowIcon direction="left" /> {t.back}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={{ pathname: '/', hash: '#projetos' }} className="hover:text-ink">Projetos</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{project.title}</li>
        </ol>
      </nav>

      <header className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">{project.context}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold sm:text-6xl">
            <span className="text-gradient">{project.title}</span>
          </h1>
          <p className="mt-3 text-lg text-ink sm:text-xl">{project.tagline}</p>
        </div>
        <dl className="card grid grid-cols-1 gap-4 p-5 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-muted">{t.role}</dt>
            <dd className="mt-1 font-medium">{project.role}</dd>
            {project.officialTitle && (
              <dd className="mt-1 text-xs text-muted">{t.officialTitle}: {project.officialTitle}</dd>
            )}
          </div>
          <div>
            <dt className="text-muted">{t.team}</dt>
            <dd className="mt-1 font-medium">{project.team}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.period}</dt>
            <dd className="mt-1 font-medium">{project.period}</dd>
          </div>
        </dl>
      </header>

      <div className="card mt-10 overflow-hidden">
        <ProjectCover project={project} className="max-h-80" />
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div>
          <Block title={t.problem}>
            <p className="max-w-prose text-lg leading-relaxed text-muted">{project.problem}</p>
          </Block>
          <Block title={t.solution}>
            <p className="max-w-prose text-lg leading-relaxed text-muted">{project.solution}</p>
          </Block>
          <Block title={t.contributions}>
            <ol className="flex flex-col gap-4">
              {project.contributions.map((c, i) => (
                <li key={c.title} className="card p-5">
                  <h3 className="flex items-baseline gap-3 font-display text-lg font-semibold">
                    <span aria-hidden="true" className="text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {c.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
                </li>
              ))}
            </ol>
          </Block>
          {project.results?.length > 0 && (
            <Block title={t.results}>
              <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {project.results.map((r) => <li key={r} className="leading-relaxed">{r}</li>)}
              </ul>
            </Block>
          )}
          {project.learnings?.length > 0 && (
            <Block title={t.learnings}>
              <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {project.learnings.map((l) => <li key={l} className="leading-relaxed">{l}</li>)}
              </ul>
            </Block>
          )}
        </div>

        <aside className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <div>
            <h2 className="mb-3 font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t.stack}</h2>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => <li key={s}><Chip>{s}</Chip></li>)}
            </ul>
          </div>
          {project.skills?.length > 0 && (
            <div>
              <h2 className="mb-3 font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t.skills}</h2>
              <ul className="flex flex-wrap gap-1.5">
                {project.skills.map((s) => <li key={s}><Chip className="border-accent/30 text-accent">{s}</Chip></li>)}
              </ul>
            </div>
          )}
          <div>
            <h2 className="mb-3 font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">{t.links}</h2>
            <div className="flex flex-col items-start gap-2">
              {links.repo && (
                <ExternalLink href={links.repo} icon={<GitHubIcon />}>{links.repoLabel ?? t.repo}</ExternalLink>
              )}
              {links.repoPrivate && (
                <p className="card flex items-start gap-3 px-4 py-3 text-sm text-muted">
                  <LockIcon className="mt-0.5 shrink-0" />
                  <span><span className="font-medium text-ink">{t.repoPrivate}.</span> {t.repoPrivateNote}</span>
                </p>
              )}
              {links.demo && <ExternalLink href={links.demo}>{t.demo}</ExternalLink>}
              {links.extra?.map((l) => (
                <ExternalLink key={l.url} href={l.url}>{l.label}</ExternalLink>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {next && next !== project && (
        <Link
          to={`/projetos/${next.slug}`}
          className="card group mt-16 flex items-center justify-between gap-4 p-6 hover:border-accent/40 hover:shadow-[var(--shadow-glow)]"
        >
          <span>
            <span className="block text-xs font-semibold tracking-[0.2em] text-muted uppercase">{t.next}</span>
            <span className="mt-1 block font-display text-2xl font-bold">{next.title}</span>
          </span>
          <ArrowIcon className="text-accent transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  )
}
