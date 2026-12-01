// Desenha as faces do crachá em <canvas> para usar como textura no 3D.
// Tudo vem de profile.js; a foto é a mesma do crachá estático.

export const CARD_PX = { w: 640, h: 900 } // proporção 1.6 x 2.25

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function background(ctx) {
  const { w, h } = CARD_PX
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#13204a')
  g.addColorStop(1, '#0a1024')
  ctx.fillStyle = g
  roundRect(ctx, 0, 0, w, h, 36)
  ctx.fill()
  ctx.strokeStyle = 'rgba(96,165,250,0.45)'
  ctx.lineWidth = 4
  roundRect(ctx, 2, 2, w - 4, h - 4, 34)
  ctx.stroke()
  // furo da presilha
  ctx.fillStyle = '#050814'
  roundRect(ctx, w / 2 - 60, 28, 120, 22, 11)
  ctx.fill()
}

function textGradient(ctx, x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0)
  g.addColorStop(0, '#60a5fa')
  g.addColorStop(1, '#a78bfa')
  return g
}

export function drawFront(canvas, { photo, name, role, label }) {
  const ctx = canvas.getContext('2d')
  const { w, h } = CARD_PX
  ctx.clearRect(0, 0, w, h)
  background(ctx)

  ctx.fillStyle = '#60a5fa'
  ctx.font = '600 22px "Space Grotesk Variable", sans-serif'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(label.split('').join(String.fromCharCode(8202)), 48, 100)

  // foto 3:4 com cantos arredondados
  const px = 48
  const py = 124
  const pw = w - 96
  const ph = 560
  ctx.save()
  roundRect(ctx, px, py, pw, ph, 22)
  ctx.clip()
  if (photo) {
    const scale = Math.max(pw / photo.width, ph / photo.height)
    const dw = photo.width * scale
    const dh = photo.height * scale
    ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2.6, dw, dh)
  } else {
    ctx.fillStyle = '#111a36'
    ctx.fillRect(px, py, pw, ph)
  }
  ctx.restore()

  ctx.fillStyle = '#e8ecf6'
  ctx.font = '700 46px "Space Grotesk Variable", sans-serif'
  ctx.fillText(name, 48, 752)
  ctx.fillStyle = '#a3adc4'
  ctx.font = '500 26px "Inter Variable", sans-serif'
  ctx.fillText(role, 48, 798)

  ctx.fillStyle = textGradient(ctx, 48, w - 48)
  ctx.fillRect(48, 838, w - 96, 4)
}

export function drawBack(canvas, { initials, location }) {
  const ctx = canvas.getContext('2d')
  const { w, h } = CARD_PX
  ctx.clearRect(0, 0, w, h)
  background(ctx)
  ctx.textAlign = 'center'
  ctx.fillStyle = textGradient(ctx, w / 2 - 160, w / 2 + 160)
  ctx.font = '700 220px "Space Grotesk Variable", sans-serif'
  ctx.fillText(initials, w / 2, h / 2 + 70)
  ctx.fillStyle = '#a3adc4'
  ctx.font = '500 26px "Inter Variable", sans-serif'
  ctx.fillText(location, w / 2, h - 80)
  ctx.textAlign = 'start'
}

export function drawBand(canvas, text) {
  const ctx = canvas.getContext('2d')
  const { width: w, height: h } = canvas
  const g = ctx.createLinearGradient(0, 0, w, 0)
  g.addColorStop(0, '#2563eb')
  g.addColorStop(1, '#4f46e5')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.font = '700 30px "Space Grotesk Variable", sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 24, h / 2 + 2)
}
