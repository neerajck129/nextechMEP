import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Tailwind v4 runs through its Vite plugin. An inline (empty) PostCSS config makes Vite
  // ignore any leftover postcss.config.js from older Tailwind v3 setups.
  css: { postcss: { plugins: [] } },
});
