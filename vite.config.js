import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/random-joke': {
        target: 'https://v2.jokeapi.dev',
        changeOrigin: true,
        rewrite: () => '/joke/Any?type=single',
      },
    },
  },
})
