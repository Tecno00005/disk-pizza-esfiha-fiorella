/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages publica em https://<usuario>.github.io/disk-pizza-esfiha-fiorella/
// VITE_BASE permite sobrescrever (ex.: domínio próprio => "/").
export default defineConfig(({ command }) => ({
  base: process.env.VITE_BASE ?? (command === 'build' ? '/disk-pizza-esfiha-fiorella/' : '/'),
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) return 'motion';
        },
      },
    },
  },
  test: {
    environment: 'node',
  },
}));
