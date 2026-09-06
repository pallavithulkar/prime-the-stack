import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          // Split heavy vendor code so the shell loads instantly and animations
          // (GSAP / motion) are downloaded in parallel with the app.
          vendor: ['react', 'react-dom'],
          motion: ['gsap', 'motion'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
