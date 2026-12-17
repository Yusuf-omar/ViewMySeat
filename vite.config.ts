import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this from https://Yusuf-omar.github.io/ViewMySeat/
  base: '/ViewMySeat/',
});
