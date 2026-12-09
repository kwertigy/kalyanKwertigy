import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    // Placeholder work rows show in dev + Vercel previews only, never in production
    __SHOW_PLACEHOLDERS__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
  },
})
