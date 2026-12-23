import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // works at a domain root and under a GitHub Pages project path
  plugins: [react()],
  define: {
    __HAS_RESUME__: JSON.stringify(existsSync('public/harsh-kaushik-resume.pdf')),
  },
})
