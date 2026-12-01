import '@testing-library/jest-dom/vitest'

// jsdom não implementa canvas nem scrollTo; os componentes já tratam a ausência.
HTMLCanvasElement.prototype.getContext = () => null
window.scrollTo = () => {}
