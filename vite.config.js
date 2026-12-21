import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({ /* Vite production build & plugin configuration v2 */
  plugins: [react(), tailwindcss()],
});
