import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Built assets land in ../static/landing and are served by FastAPI under
// /static/landing/* (index.html itself is served at GET /).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/static/landing/',
  build: {
    outDir: '../static/landing',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
      '/out': 'http://localhost:8000',
      '/phone': 'http://localhost:8000',
      '/apply': 'http://localhost:8000',
      '/theater': 'http://localhost:8000',
    },
  },
})
