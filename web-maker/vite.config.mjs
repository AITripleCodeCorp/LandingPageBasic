import { globSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname

// Każdy index.html poza public/ to osobna strona. Next serwuje wynik z public/salony,
// a czyste adresy (/web-maker, /demo-nieoficjalne-MasazUBialeckiego/...) ustawia next.config.mjs.
// Podgląd na żywo (npx vite --config web-maker/vite.config.mjs --port 5180): te same czyste adresy co na produkcji
const czysteAdresy = {
  name: 'czyste-adresy',
  apply: 'serve',
  configureServer(serwer) {
    serwer.middlewares.use((req, res, dalej) => {
      const [sciezka] = req.url.split('?')
      const cel = /^\/(web-maker\/?)?$/.test(sciezka) ? '/salony/' : /^\/demo-nieoficjalne-[\w/-]+$/.test(sciezka) ? `/salony${sciezka.replace(/\/$/, '')}/` : ''
      if (!cel) return dalej()
      res.writeHead(302, { Location: cel }).end()
    })
  },
}

export default defineConfig({
  root,
  base: '/salony/',
  plugins: [czysteAdresy],
  // Bez Tailwinda z konfiguracji Nexta w głównym folderze
  css: { postcss: {} },
  build: {
    outDir: resolve(root, '../public/salony'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: globSync('**/index.html', { cwd: root, exclude: ['public/**', 'node_modules/**'] }).map((p) => resolve(root, p)),
    },
  },
})
