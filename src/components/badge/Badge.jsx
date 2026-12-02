import { Component, Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { profile } from '../../data/profile'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import BadgeFallback from './BadgeFallback'

// three.js + física só são baixados quando o 3D vai mesmo aparecer.
const Badge3D = lazy(() => import('./Badge3D'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/** Se o 3D quebrar (ex.: contexto WebGL perdido), volta para o crachá estático. */
class Fallback3D extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error, info) {
    console.error('[Crachá 3D] falhou, usando o crachá estático:', error, info.componentStack)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/**
 * Crachá do Hero.
 * 3D com física: tela ≥ 1024 px, sem prefers-reduced-motion e com WebGL.
 * Nos demais casos: crachá estático.
 */
export default function Badge() {
  const reduceMotion = useReducedMotion()
  const largeScreen = useMediaQuery('(min-width: 1024px)')
  const webgl = useMemo(() => (typeof document === 'undefined' ? false : hasWebGL()), [])
  const fallback = <BadgeFallback />
  const enabled = !reduceMotion && largeScreen && webgl

  // Espera o navegador ficar ocioso antes de baixar o 3D (não compete com o carregamento inicial).
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (!enabled || idle) return
    const ric = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1500))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const id = ric(() => setIdle(true), { timeout: 2500 })
    return () => cancel(id)
  }, [enabled, idle])

  if (!enabled || !idle) return fallback

  return (
    <Fallback3D fallback={fallback}>
      <Suspense fallback={fallback}>
        <Badge3D label={`Crachá de ${profile.shortName}, ${profile.role}. Arraste para balançar.`} />
      </Suspense>
    </Fallback3D>
  )
}
