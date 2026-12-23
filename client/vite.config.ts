import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxy: клиент ходит в /api/items, Vite срезает /api и шлёт в NestJS /items
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
