import { profile } from '../../data/profile'
import { ui } from '../../data/site'
import { ArrowIcon } from '../ui/Icons'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-start justify-between gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center">
        <p>{ui.footer.rights(new Date().getFullYear(), profile.shortName)} · {profile.location}</p>
        <a href="#conteudo" className="inline-flex items-center gap-2 hover:text-ink">
          {ui.footer.backToTop} <ArrowIcon direction="up" />
        </a>
      </div>
    </footer>
  )
}
