import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

process.env.BROWSER = 'chrome';

// Windows でドライブ文字が小文字 (c:) の場所から実行すると、Vite 内部のパスの比較に失敗して
// ビルドできないため、実際の表記にそろえる
const srcDir = fs.realpathSync.native(resolve(__dirname, 'src'));

const filenameList = fs
  .readdirSync(srcDir)
  .filter(file => /\.html$/.test(file))
  .map(file => ({ [file.slice(0, -5)]: resolve(srcDir, file) }))
  .reduce((acc, cur) => ({ ...acc, ...cur }), {});

const { version: gsapVersion } = JSON.parse(
  fs.readFileSync(resolve(__dirname, 'node_modules/gsap/package.json'), 'utf-8')
);

/**
 * GSAP を CDN から読み込む import map を、各ページの <head> の先頭に入れる
 * (import map は、モジュールの読み込みより前に書く必要がある)
 */
const gsapImportMapPlugin = {
  name: 'gsap-import-map',
  transformIndexHtml: {
    order: 'post',
    handler: html => ({
      // Vite は外部依存も <script src="gsap"> として出力するが、これは読み込めないので取り除く
      // (GSAP は各スクリプトの import から、import map を通して読み込まれる)
      html: html.replace(
        /[ \t]*<script type="module"[^>]* src="gsap(?:\/[^"]*)?"><\/script>\r?\n?/g,
        ''
      ),
      tags: [
        {
          tag: 'script',
          attrs: { type: 'importmap' },
          children: JSON.stringify({
            imports: {
              gsap: `https://cdn.jsdelivr.net/npm/gsap@${gsapVersion}/index.js`,
              'gsap/': `https://cdn.jsdelivr.net/npm/gsap@${gsapVersion}/`,
            },
          }),
          injectTo: 'head-prepend',
        },
      ],
    }),
  },
};

/**
 * - 既定: デモサイト (dist/app)。GSAP を組み込む
 * - --mode sample: 配布用 zip に入れる見本 (dist/sample)。GSAP は組み込まず、CDN から読み込む
 */
export default defineConfig(({ mode }) => {
  const isSample = mode === 'sample';
  return {
    root: srcDir,
    plugins: isSample ? [gsapImportMapPlugin] : [],
    build: {
      rollupOptions: {
        external: isSample ? [/^gsap(\/|$)/] : [],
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
              return `assets/styles/${assetInfo.name.slice(1)}`;
            }
            if (assetInfo.name === 'toggle.css') {
              return 'assets/styles/style.min.css';
            }
            return `assets/${extType}/[name].[ext]`;
          },
        },
      },
      cssCodeSplit: true,
      outDir: isSample ? '../dist/sample' : '../dist/app',
      emptyOutDir: true,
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
  };
});
