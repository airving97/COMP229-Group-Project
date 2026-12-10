import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/COMP229-Group-Project/',
  build: { outDir: 'docs' },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:5000',
    },
  },
})