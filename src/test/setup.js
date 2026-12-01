import '@testing-library/jest-dom/vitest'

// jsdom não implementa canvas nem scrollTo; os componentes já tratam a ausência.
HTMLCanvasElement.prototype.getContext = () => null
window.scrollTo = () => {}

// jsdom não tem IntersectionObserver (usado pelas animações de entrada).
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
window.IntersectionObserver = window.IntersectionObserver || IO

// Testes rodam como se o usuário preferisse menos movimento: sem animações de entrada.
window.matchMedia =
  window.matchMedia ||
  ((query) => ({
    matches: query.includes('prefers-reduced-motion: reduce'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  }))
