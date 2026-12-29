import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { events } from './src/data/events.js'
import { nav } from './src/data/site.js'

// Writes robots.txt, plus sitemap.xml once the public address is known
function seo(site) {
  return {
    name: 'seo-files',
    generateBundle() {
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      emit('robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
      if (!site) return
      const paths = [...nav.flatMap((n) => n.children || [n]).map((n) => n.to), '/donate', ...events.map((e) => `/events/${e.slug}`)]
      emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const site = (env.VITE_SITE_URL || '').replace(/\/$/, '')
  process.env.VITE_SITE_URL = site
  // The local preview serves the same headers as production, so problems show up early
  const headers = Object.fromEntries(JSON.parse(readFileSync('./vercel.json', 'utf8')).headers[0].headers.map((h) => [h.key, h.value]))
  // Fonts stay as files: the security policy does not allow inline data: fonts
  return { plugins: [react(), tailwindcss(), seo(site)], build: { assetsInlineLimit: 0 }, preview: { headers } }
})
