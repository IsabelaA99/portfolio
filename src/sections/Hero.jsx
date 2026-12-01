import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { ui } from '../data/site'
import BadgeFallback from '../components/badge/BadgeFallback'
import ResumeModal from '../components/ResumeModal'
import Reveal from '../components/motion/Reveal'
import { ArrowIcon, GitHubIcon, LinkedInIcon } from '../components/ui/Icons'

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <section id="inicio" tabIndex={-1} aria-labelledby="hero-title" className="container-page outline-none">
      <div className="grid min-h-[min(100dvh,56rem)] items-center gap-12 pt-28 pb-16 lg:grid-cols-[1.25fr_1fr] lg:pt-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
            {profile.availability} · {profile.location}
          </p>
          <h1 id="hero-title" className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{profile.shortName}</span>
          </h1>
          <p className="mt-4 font-display text-lg font-medium text-ink sm:text-xl">{profile.role}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={{ pathname: '/', hash: '#projetos' }}
              className="inline-flex items-center gap-2 rounded-full bg-accent-strong px-6 py-3 font-medium text-white shadow-[0_8px_30px_-8px_rgb(59_130_246/0.8)] transition hover:bg-accent"
            >
              {ui.hero.ctaProjects} <ArrowIcon />
            </Link>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              aria-haspopup="dialog"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-ink transition hover:border-accent/50"
            >
              {ui.hero.ctaResume}
            </button>
            <div className="flex items-center gap-1 sm:ml-2">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (abre em nova aba)" className="rounded-full p-3 text-muted transition hover:bg-white/5 hover:text-ink">
                <LinkedInIcon />
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (abre em nova aba)" className="rounded-full p-3 text-muted transition hover:bg-white/5 hover:text-ink">
                <GitHubIcon />
              </a>
            </div>
          </div>
        </div>

        <Reveal delay={0.15} y={-24} className="relative flex justify-center lg:-mt-24 lg:self-start">
          <BadgeFallback />
        </Reveal>
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  )
}
