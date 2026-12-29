import { globSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname

// Każdy index.html poza public/ to osobna strona. Next serwuje wynik z public/salony,
// a czyste adresy (/web-maker, /demo-nieoficjalne-MasazUBialeckiego/...) ustawia next.config.mjs.
export default defineConfig({
  root,
  base: '/salony/',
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
