import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base so the build works under any GitHub Pages path casing
// (repository: github.com/Ksanjay123576/Portfolio).
export default defineConfig({
  base: './',
  plugins: [react()],
})
