import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    open: false,
    watch: {
      ignored: ['**/temp/**', '**/scripts/**', '**/blender/**'],
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
