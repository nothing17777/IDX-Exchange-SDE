import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: { '/api': process.env.API_TARGET || 'http://localhost:5001' },
    // Only when the API lives elsewhere (e.g. the dev server runs in a container).
    ...(process.env.API_TARGET ? { host: true, allowedHosts: true } : {}),
  },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js' },
})
