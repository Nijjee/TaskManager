import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // ВАЖНО: не даём появиться второй копии React.
    // Если в вышестоящей папке (taskManager/) случайно установлен свой react-router-dom,
    // он может тянуть другой react -> ошибка "Invalid hook call" / белый экран.
    dedupe: ['react', 'react-dom', 'react-router', 'react-router-dom'],
  },
})
