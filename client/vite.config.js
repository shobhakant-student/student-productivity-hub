import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite runs our local dev server and bundles React + Tailwind into fast browser files.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
