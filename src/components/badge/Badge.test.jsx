import { render, screen } from '@testing-library/react'
import Badge from './Badge'

const mockMatchMedia = (matcher) => {
  window.matchMedia = (query) => ({ matches: matcher(query), addEventListener() {}, removeEventListener() {} })
}

describe('Badge (escolha entre 3D e estático)', () => {
  const original = window.matchMedia
  afterEach(() => {
    window.matchMedia = original
  })

  it('usa o crachá estático com prefers-reduced-motion', () => {
    mockMatchMedia((q) => q.includes('reduce') || q.includes('min-width'))
    render(<Badge />)
    expect(screen.getByRole('figure', { name: /crachá de isabela/i })).toBeInTheDocument()
    expect(screen.getByAltText(/foto de isabela/i)).toBeInTheDocument()
  })

  it('usa o crachá estático em telas pequenas', () => {
    mockMatchMedia(() => false)
    render(<Badge />)
    expect(screen.getByRole('figure', { name: /crachá de isabela/i })).toBeInTheDocument()
  })

  it('usa o crachá estático sem WebGL (mesmo em tela grande)', () => {
    mockMatchMedia((q) => q.includes('min-width'))
    render(<Badge />) // jsdom não tem WebGL
    expect(screen.getByRole('figure', { name: /crachá de isabela/i })).toBeInTheDocument()
  })
})
