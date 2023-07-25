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
        entryFileNames: assetInfo => {
          // console.log({ assetInfo });
          if (assetInfo.name.includes('_')) {
            return `assets/js/${assetInfo.name.slice(1)}.js`;
          }
          // if (assetInfo.name === 'settings') {
          //   assetInfo.isDynamicEntry = true;
          // }
          return `assets/js/[name].js`;
        },
        chunkFileNames: `assets/js/[name].js`,
        assetFileNames: assetInfo => {
          let extType = assetInfo.name.split('.')[1];
          if (/png|jpe?g|svg|gif|webp/.test(extType)) {
            extType = 'images';
          } else {
            extType = 'others';
          }
          if (assetInfo.name.includes('_')) {
            return `assets/css/${assetInfo.name.slice(1)}`;
          }
          if (assetInfo.name === 'settings.css') {
            return 'assets/css/style.min.css';
          }
          return `assets/${extType}/[name].[ext]`;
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
  },
  base: './',
  server: {
    open: true,
  },
});
