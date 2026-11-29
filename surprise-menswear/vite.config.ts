import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The whole site (JS, CSS, fonts, icons) is inlined into ONE index.html so it opens
// by double-clicking the file on any PC — no web server needed — and also works on
// any static host (GitHub Pages, Netlify, etc.). Photos load from the web at runtime.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  build: {
    outDir: '../surprise',
    emptyOutDir: true,
    chunkSizeWarningLimit: 2000,
    assetsInlineLimit: 100000000,
  },
});
