import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES } from './src/site.js'

const root = dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // public/assets holds the design kit's plain files; the bundle goes to its own folder
    assetsDir: '_app',
    rollupOptions: { input: Object.fromEntries(PAGES.map(p => [p.id, resolve(root, p.file)])) },
  },
})
