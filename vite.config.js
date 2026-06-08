import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// NOTE: For GitHub Pages project sites the site lives at
//   https://<user>.github.io/<repo>/  -> set `base` to '/<repo>/'.
// For Netlify or Vercel (and `npm run dev` / `npm run preview`) leave base as '/'.
export default defineConfig({
  plugins: [react()],
  base: '/SEG-3125-Assignment-2/',
})
