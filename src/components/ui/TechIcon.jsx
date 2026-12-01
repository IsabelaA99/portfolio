// Logo da tecnologia (simple-icons) ou sigla, quando não há logo livre.
// Cores escuras são clareadas para aparecer no fundo escuro.

function luminance(hex) {
  const n = parseInt(hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const v = c / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Clareia cores escuras (mistura com branco) para manter contraste no fundo azul-marinho. */
function readableColor(hex) {
  const lum = luminance(hex)
  if (lum < 0.05) return '#e8ecf6'
  if (lum >= 0.3) return `#${hex}`
  const amount = 0.5 // proporção de branco
  const n = parseInt(hex, 16)
  const mix = (c) => Math.round(c + (255 - c) * amount)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix)
  return `rgb(${r} ${g} ${b})`
}

export default function TechIcon({ tech }) {
  const box = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-space-800'
  if (!tech.icon) {
    return (
      <span aria-hidden="true" className={`${box} font-display text-sm font-bold text-accent`}>
        {tech.abbr}
      </span>
    )
  }
  const color = readableColor(tech.icon.hex)
  return (
    <span aria-hidden="true" className={box}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill={color} focusable="false">
        <path d={tech.icon.path} />
      </svg>
    </span>
  )
}
