import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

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
        entryFileNames: `assets/scripts/[name].js`,
        chunkFileNames: `assets/scripts/[name].js`,
        assetFileNames: assetInfo => {
          let extType = assetInfo.name.split('.')[1];
          if (/png|jpe?g|svg|gif|webp/.test(extType)) {
            extType = 'images';
          } else if (/css/.test(extType)) {
            extType = 'styles';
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
      mangle: {
        keep_fnames: true,
        reserved: [`AnimationUtils`],
      },
    },
  },
  base: './',
  server: {
    open: true,
  },
});
