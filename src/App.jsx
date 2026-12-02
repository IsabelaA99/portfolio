import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import AppErrorBoundary from './components/layout/AppErrorBoundary'
import Loader from './components/layout/Loader'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projetos/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <AppErrorBoundary>
      <LazyMotion features={domAnimation}>
        <BrowserRouter>
          <Loader />
          <AppRoutes />
        </BrowserRouter>
      </LazyMotion>
    </AppErrorBoundary>
  )
}
