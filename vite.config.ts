import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/' works on Vercel, Netlify, Lovable and any domain root.
// Hosting in a sub-folder (e.g. example.com/shop/)? Change base to '/shop/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { host: true, port: 5173 },
})
