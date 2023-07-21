import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

global.navigator = undefined;
process.env.BROWSER = 'chrome';

const filenameList = fs
  .readdirSync(resolve(__dirname, 'src'))
  .filter(file => /\.html$/.test(file))
  .map(file => ({ [file.slice(0, -5)]: resolve(__dirname, 'src', file) }))
  .reduce((acc, cur) => ({ ...acc, ...cur }), {});

// console.log({ filenameList });

export default defineConfig({
  root: 'src',
  build: {
    rollupOptions: {
      input: filenameList,
      output: {
        entryFileNames: `assets/[name].js`,
        chunkFileNames: `assets/[name].js`,
        assetFileNames: `assets/[name].[ext]`,
      },
    },
    cssCodeSplit: true,
    outDir: '../dist',
    target: 'esnext',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    manifest: true,
  },
  base: './',
  server: {
    open: true,
  },
});
