import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` writes dist/index.html with all code inlined, so it opens by double-click.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  server: { port: 5180 },
})
