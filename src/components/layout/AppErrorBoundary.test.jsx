import { render, screen } from '@testing-library/react'
import AppErrorBoundary from './AppErrorBoundary'

function Quebra() {
  throw new Error('falha de teste')
}

describe('AppErrorBoundary', () => {
  let consoleError
  beforeEach(() => {
    // React e o componentDidCatch registram o erro no console; silencia só durante o teste.
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    consoleError.mockRestore()
  })

  it('mostra o conteúdo normalmente quando nada quebra', () => {
    render(
      <AppErrorBoundary>
        <p>conteúdo ok</p>
      </AppErrorBoundary>,
    )
    expect(screen.getByText('conteúdo ok')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('mostra a tela de erro em vez de tela branca quando um componente quebra', () => {
    render(
      <AppErrorBoundary>
        <Quebra />
      </AppErrorBoundary>,
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /algo deu errado/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /recarregar/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /voltar ao início/i })).toHaveAttribute('href', '/')
    expect(consoleError).toHaveBeenCalledWith(
      expect.stringContaining('[App] erro capturado'),
      expect.any(Error),
      expect.anything(),
    )
  })
})
