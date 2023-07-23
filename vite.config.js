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

export default defineConfig({
  root: 'src',
  build: {
    rollupOptions: {
      input: filenameList,
      output: {
        entryFileNames: ({ name }) => {
          if (name.includes('_')) {
            return `assets/${name.slice(1)}.js`;
          }
          // if (name === 'settings') {
          //   console.log({ name });
          // }
          return `assets/[name].js`;
        },
        chunkFileNames: `assets/[name].js`,
        assetFileNames: ({ name }) => {
          if (name.includes('_')) {
            return `assets/${name.slice(1)}`;
          }
          if (name === 'settings.css') {
            return 'assets/style.css';
          }
          return `assets/[name].[ext]`;
        },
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
