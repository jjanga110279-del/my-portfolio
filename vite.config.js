import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  return {
    plugins: [react()],
    base: mode === 'production' && process.env.GITHUB_ACTIONS ? '/my-portfolio/' : '/',
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
        ignored: [
          '**/.git/**',
          '**/node_modules/**',
          '**/.claude/**',
          '**/.gemini/**',
          '**/*.log'
        ]
      }
    }
  }
})
