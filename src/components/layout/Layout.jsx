import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ui } from '../../data/site'
import NavPill from './NavPill'
import Starfield from './Starfield'
import Footer from './Footer'

/** Rola até a âncora (#secao) ou ao topo quando a rota muda. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      // espera a página renderizar antes de procurar a seção
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ block: 'start' })
          el.focus?.({ preventScroll: true })
        }
      })
    } else {
      window.scrollTo(0, 0)
    }
    // `key` muda a cada clique, então clicar de novo no mesmo item do menu também rola
  }, [pathname, hash, key])

  return null
}

export default function Layout() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-white"
      >
        {ui.skipLink}
      </a>
      <Starfield />
      <NavPill />
      <ScrollManager />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
