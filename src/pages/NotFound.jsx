import { Link } from 'react-router-dom'
import { ui } from '../data/site'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-start justify-center gap-4 pt-24">
      <p className="font-display text-6xl font-bold text-gradient">404</p>
      <h1 className="font-display text-3xl font-bold">{ui.notFoundTitle}</h1>
      <p className="text-muted">{ui.notFoundBody}</p>
      <Link to="/" className="rounded-full bg-accent-strong px-5 py-2.5 font-medium text-white hover:bg-blue-700">
        {ui.backHome}
      </Link>
    </section>
  )
}
