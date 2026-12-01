import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

// Densidade baixa de propósito: o fundo não pode competir com o conteúdo.
const STARS_PER_PIXEL = 1 / 9000
const MAX_STARS = 220
const SHOOTING_STAR_MIN_GAP = 5000 // ms
const SHOOTING_STAR_MAX_GAP = 11000

function createStars(width, height) {
  const count = Math.min(MAX_STARS, Math.round(width * height * STARS_PER_PIXEL))
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.1 + 0.25,
    base: Math.random() * 0.5 + 0.25,
    speed: Math.random() * 0.0015 + 0.0004,
    phase: Math.random() * Math.PI * 2,
  }))
}

function createShootingStar(width, height) {
  return {
    x: Math.random() * width * 0.7 + width * 0.15,
    y: Math.random() * height * 0.35,
    vx: -(Math.random() * 4 + 5),
    vy: Math.random() * 2 + 2.5,
    life: 0,
    maxLife: 55,
  }
}

/** Fundo de estrelas em canvas fixo. Estático quando o usuário prefere menos movimento. */
export default function Starfield() {
  const canvasRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext?.('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let stars = []
    let shooting = null
    let nextShootingAt = performance.now() + SHOOTING_STAR_MIN_GAP
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = createStars(width, height)
      if (reducedMotion) draw(0)
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        const twinkle = reducedMotion ? 0 : Math.sin(time * s.speed + s.phase) * 0.25
        ctx.globalAlpha = Math.max(0.08, s.base + twinkle)
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = '#dbe6ff'
        ctx.fill()
      }

      if (!reducedMotion) {
        if (!shooting && time > nextShootingAt) shooting = createShootingStar(width, height)
        if (shooting) {
          const { x, y, vx, vy, life, maxLife } = shooting
          const fade = 1 - life / maxLife
          const grad = ctx.createLinearGradient(x, y, x - vx * 14, y - vy * 14)
          grad.addColorStop(0, `rgba(219, 230, 255, ${0.8 * fade})`)
          grad.addColorStop(1, 'rgba(219, 230, 255, 0)')
          ctx.globalAlpha = 1
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x - vx * 14, y - vy * 14)
          ctx.stroke()
          shooting.x += vx
          shooting.y += vy
          shooting.life += 1
          if (shooting.life > maxLife) {
            shooting = null
            nextShootingAt =
              time +
              SHOOTING_STAR_MIN_GAP +
              Math.random() * (SHOOTING_STAR_MAX_GAP - SHOOTING_STAR_MIN_GAP)
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (time) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      cancelAnimationFrame(frame)
      if (!document.hidden && !reducedMotion) frame = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reducedMotion) frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {/* brilho suave atrás do conteúdo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_0%,rgb(59_130_246/0.14),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgb(139_92_246/0.10),transparent_60%)]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}
