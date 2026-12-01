import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'

// URL pública do site (usada em canonical, Open Graph, sitemap e robots).
// TODO: confirmar o domínio final depois do primeiro deploy na Vercel.
process.env.VITE_SITE_URL ??= 'https://isabela-potokhotski.vercel.app'
const SITE_URL = process.env.VITE_SITE_URL.replace(/\/$/, '')

/** Gera sitemap.xml e robots.txt no build, a partir da lista de projetos. */
function seoFiles() {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const urls = ['/', ...projects.map((p) => `/projetos/${p.slug}`)]
      const sitemap =
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n') +
        '\n</urlset>\n'
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
  build: {
    // o chunk do crachá 3D (three + física) é grande, mas é carregado sob demanda
    chunkSizeWarningLimit: 3500,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
})
