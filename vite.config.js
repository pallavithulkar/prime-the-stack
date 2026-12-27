import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Split heavy vendor code so the shell loads instantly and animations
          // (GSAP / motion) are downloaded in parallel with the app.
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'vendor';
          }
          if (id.includes('node_modules/gsap') || id.includes('node_modules/motion')) {
            return 'motion';
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
