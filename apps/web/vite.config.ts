import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import UnoCSS from 'unocss/vite';

const resolveFromHere = (relativePath: string) =>
  decodeURIComponent(new URL(relativePath, import.meta.url).pathname)
    .replace(/^\/(\w:)/, '$1');

export default defineConfig({
  plugins: [react(), UnoCSS()],
  resolve: {
    alias: {
      '@': resolveFromHere('./src'),
      '@breezex/ui': resolveFromHere('../../packages/ui/src/index.ts'),
      '@breezex/utils': resolveFromHere('../../packages/utils/src/index.ts'),
      '@breezex/types': resolveFromHere('../../packages/types/src/index.ts'),
    },
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
  },
});
