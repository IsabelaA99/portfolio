import { useState } from 'react'
import { profile } from '../data/profile'
import { ui } from '../data/site'
import SectionHeader from '../components/ui/SectionHeader'
import { ArrowIcon, GitHubIcon, LinkedInIcon } from '../components/ui/Icons'
import { buildMailto } from '../lib/mailto'
import Reveal from '../components/motion/Reveal'

const inputClass =
  'w-full rounded-xl border border-line bg-space-900/80 px-4 py-3 text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none'

export default function Contact() {
  const t = ui.contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const hasEmail = Boolean(profile.contactEmail)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    if (!hasEmail) return
    window.location.href = buildMailto(profile.contactEmail, form)
  }

  return (
    <section id="contato" tabIndex={-1} aria-labelledby="contato-title" className="container-page py-20 outline-none sm:py-28">
      <SectionHeader id="contato-title" label={t.label} number={t.number} title={t.title}>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t.intro}</p>
      </SectionHeader>

      <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <ul className="flex flex-col gap-3">
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="card flex items-center gap-4 p-5 hover:border-accent/40">
              <LinkedInIcon className="text-accent" />
              <span className="flex-1 font-medium">{t.linkedin}</span>
              <ArrowIcon direction="up-right" className="text-muted" />
            </a>
          </li>
          <li>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="card flex items-center gap-4 p-5 hover:border-accent/40">
              <GitHubIcon className="text-accent" />
              <span className="flex-1 font-medium">{t.github}</span>
              <ArrowIcon direction="up-right" className="text-muted" />
            </a>
          </li>
        </ul>

        <form onSubmit={onSubmit} className="card flex flex-col gap-4 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium">
              {t.name}
              <input name="name" required autoComplete="name" value={form.name} onChange={onChange} className={inputClass} />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              {t.email}
              <input name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={inputClass} />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm font-medium">
            {t.message}
            <textarea name="message" required rows={5} value={form.message} onChange={onChange} className={`${inputClass} resize-y`} />
          </label>
          <p className="text-xs text-muted">{hasEmail ? t.note : t.missingEmail}</p>
          <button
            type="submit"
            disabled={!hasEmail}
            className="inline-flex items-center gap-2 self-start rounded-full bg-accent-strong px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.submit} <ArrowIcon />
          </button>
        </form>
      </Reveal>
    </section>
  )
}
