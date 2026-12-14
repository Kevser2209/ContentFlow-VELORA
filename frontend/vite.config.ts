import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 6 — Node.js 20.11.1 ile uyumlu. Arka uç veya harici API yoktur.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
  },
});
