import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // plugin do React + plugin do Tailwind v4
  plugins: [react(), tailwindcss()],
})
