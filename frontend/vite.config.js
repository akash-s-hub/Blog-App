import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        // local backend; production uses the rewrite in vercel.json
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
