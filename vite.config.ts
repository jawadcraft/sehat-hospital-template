import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from the root of the custom domain https://sehat.jawadiftikhar.com
const base = '/'

export default defineConfig({
  base,
  plugins: [react()],
})
