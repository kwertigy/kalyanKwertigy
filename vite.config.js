import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [{ find: /^three\/addons\/(.*)$/, replacement: fileURLToPath(new URL('./node_modules/three/examples/jsm/$1', import.meta.url)) }],
  },
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    // Placeholder work rows show in dev + Vercel previews only, never in production
    __SHOW_PLACEHOLDERS__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
  },
})
