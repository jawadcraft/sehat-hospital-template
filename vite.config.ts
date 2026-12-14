import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The GitHub Pages workflow sets VITE_BASE_PATH=/aurelia-hospital-website/
// Local development and preview use the site root.
const base = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [react()],
})
