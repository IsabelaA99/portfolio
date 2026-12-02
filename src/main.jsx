import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './styles/index.css'
import App from './App'

createRoot(document.getElementById('root'), {
  onUncaughtError: (error, info) =>
    console.error('[App] erro não tratado:', error, info.componentStack),
}).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
