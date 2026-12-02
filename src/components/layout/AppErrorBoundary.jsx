import { Component } from 'react'
import { ui } from '../../data/site'

/**
 * Última rede de segurança: se algum componente quebrar, mostra uma tela de erro
 * em vez de deixar a página em branco. Fica fora do BrowserRouter, por isso usa <a> e não <Link>.
 */
export default class AppErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error, info) {
    console.error('[App] erro capturado, exibindo tela de erro:', error, info.componentStack)
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section role="alert" className="container-page flex min-h-[80vh] flex-col items-start justify-center gap-4 pt-24">
        <h1 className="font-display text-3xl font-bold">{ui.errorTitle}</h1>
        <p className="text-muted">{ui.errorBody}</p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-accent-strong px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            {ui.reload}
          </button>
          <a href="/" className="rounded-full border border-current px-5 py-2.5 font-medium">
            {ui.backHome}
          </a>
        </div>
      </section>
    )
  }
}
