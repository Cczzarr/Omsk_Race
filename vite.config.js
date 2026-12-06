import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',          // ← добавлено: относительные пути для локального запуска
  plugins: [react()],
  server: { port: 5173 },
});
