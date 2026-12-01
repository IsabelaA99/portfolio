import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { ui } from '../../data/site'

const SESSION_KEY = 'portfolio:visited'
const DURATION = 1000 // ms até 100%
const HARD_LIMIT = 1200 // começa a sair de qualquer jeito (mesmo com requestAnimationFrame pausado)
const FADE = 250 // ms de fade-out; o elemento é removido por timer, não por animação

function shouldShow() {
  if (typeof window === 'undefined') return false
  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return false
  } catch {
    return false
  }
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/** Tela de entrada com contador e barra fina. Só aparece na primeira visita da sessão. */
export default function Loader() {
  const [phase, setPhase] = useState(() => (shouldShow() ? 'counting' : 'done')) // counting → leaving → done
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (phase !== 'counting') return
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* navegação privada sem storage: segue normalmente */
    }
    document.documentElement.style.overflow = 'hidden'

    let frame
    const start = performance.now()
    const tick = () => {
      const t = Math.min(1, Math.max(0, (performance.now() - start) / DURATION))
      setProgress(Math.round(100 * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const leave = setTimeout(() => {
      setProgress(100)
      setPhase('leaving')
    }, HARD_LIMIT - FADE)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(leave)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'leaving') return
    const done = setTimeout(() => {
      document.documentElement.style.overflow = ''
      setPhase('done')
    }, FADE)
    return () => clearTimeout(done)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space-950 transition-opacity ease-out"
      style={{ opacity: phase === 'leaving' ? 0 : 1, transitionDuration: `${FADE}ms` }}
    >
      <p className="font-display text-sm font-semibold tracking-[0.3em] text-muted uppercase">{profile.initials}</p>
      <p className="mt-4 font-display text-6xl font-bold tabular-nums text-gradient sm:text-7xl" aria-hidden="true">
        {progress}%
      </p>
      <div
        role="progressbar"
        aria-label={ui.loading}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="mt-6 h-px w-48 overflow-hidden bg-line"
      >
        <div className="h-full bg-gradient-to-r from-accent to-violet" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
