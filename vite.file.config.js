import { defineConfig } from 'vite';

// Rebuild as a classic IIFE bundle (no ES module) so index.html works from file://
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist-file',
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        chunkFileNames: 'bundle.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
