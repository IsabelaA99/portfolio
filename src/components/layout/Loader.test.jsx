import { act, render, screen } from '@testing-library/react'
import Loader from './Loader'

describe('Loader', () => {
  const originalMatchMedia = window.matchMedia

  beforeEach(() => {
    vi.useFakeTimers()
    sessionStorage.clear()
    window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
  })
  afterEach(() => {
    vi.useRealTimers()
    window.matchMedia = originalMatchMedia
  })

  it('aparece na primeira visita e some em até 1,2 s', () => {
    render(<Loader />)
    expect(screen.getByRole('progressbar')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(950)) // começa a sair
    act(() => vi.advanceTimersByTime(250)) // fade termina: total 1,2 s
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('não aparece de novo na mesma sessão', () => {
    sessionStorage.setItem('portfolio:visited', '1')
    render(<Loader />)
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('não aparece com prefers-reduced-motion', () => {
    window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} })
    render(<Loader />)
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })
})
