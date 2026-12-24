import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    dir: 'test', // the backend folder has its own tests
    environment: 'jsdom',
    env: { VITE_API_URL: 'https://api.test/api/v1' }, // never a real server
  },
})
