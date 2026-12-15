import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Forward /api calls to the Java backend (so no CORS setup is needed)
  server: { proxy: { '/api': 'http://localhost:8080' } },
})
