import { defineConfig } from 'vite';
import { resolve } from 'path';

global.navigator = undefined;
process.env.BROWSER = 'chrome';

export default defineConfig({
  root: 'src',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src', 'index.html'),
        txt: resolve(__dirname, 'src', 'text.html'),
        obj: resolve(__dirname, 'src', 'object.html'),
        thumb: resolve(__dirname, 'src', 'thumbnail.html'),
        settings: resolve(__dirname, 'src', 'settings.html'),
      },
      output: {
        entryFileNames: `assets/[name].js`,
        chunkFileNames: `assets/[name].js`,
        assetFileNames: `assets/[name].[ext]`,
      },
    },
    outDir: '../dist',
    target: 'esnext',
    // minify: 'terser',
    // terserOptions: {
    //   compress: {
    //     drop_console: true,
    //   },
    // },
  },
  base: './',
  server: {
    open: true,
  },
});
