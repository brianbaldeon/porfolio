import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite descarta el atributo blocking="render" del script principal al compilar.
// Este plugin lo vuelve a poner, para que el navegador espere a React antes de pintar
// (necesario para las view transitions entre el portfolio y /demos).
const renderBlockingEntry = () => ({
  name: 'render-blocking-entry',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(/<script type="module" crossorigin src="(\/assets\/index-[^"]+\.js)">/, '<script type="module" crossorigin src="$1" blocking="render">'),
  },
})

export default defineConfig({
  plugins: [react(), renderBlockingEntry()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
