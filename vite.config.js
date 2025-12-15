import { defineConfig } from 'vite';

export default defineConfig({
  // Base public path when served in development or production.
  base: './', 
  server: {
    host: true, // Listen on all local IPs
    open: true, // Open browser on start
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true
  }
});
