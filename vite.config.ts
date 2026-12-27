import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const rawBase = env.VITE_BASE_PATH || '/luciana-website/'
  const trimmedBase = rawBase.replace(/^\/+|\/+$/g, '')
  const base = trimmedBase ? `/${trimmedBase}/` : '/'

  return {
    base,
    plugins: [react(), tailwindcss()],
  }
})
