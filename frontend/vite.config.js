import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all addresses, including LAN and Docker container
    port: 5173,
    watch: {
      usePolling: true // Windows Docker often needs this for hot reload
    }
  }
})
