import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Назва вашого репозиторія зі скріншоту
  base: '/Orrenno-site/', 
})