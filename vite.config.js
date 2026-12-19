import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({ /* Vite production build & plugin configuration - optimized */
  plugins: [react(), tailwindcss()],
});
