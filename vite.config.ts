import { issues, materials } from './scripts/insights-release.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  base: '/',
  define: { __BUREAU_PREVIEW__: JSON.stringify(process.env.BUREAU_NOINDEX === '1'), __BUREAU_ISSUES__: JSON.stringify(issues), __BUREAU_MATERIALS__: JSON.stringify(materials) },
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssr: {
    // CJS packages need bundling for Node ESM prerender imports.
    noExternal: ['react-helmet-async'],
  },
  server: {
    watch: {
      ignored: ['**/Bureau_Cursor_Release/**', '**/Bureau_Cursor_Release.off/**'],
    },
  },
});
