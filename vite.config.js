import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'

// dev only: serve public/<dir>/index.html for directory URLs (prod hosts already do)
const publicDirIndex = {
  name: 'public-dir-index',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const p = (req.url || '').split('?')[0]
      if (p.endsWith('/') && p !== '/' && existsSync(`public${p}index.html`)) req.url = `${p}index.html`
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), publicDirIndex],
})
