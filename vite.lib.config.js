import { defineConfig } from 'vite';
import { minify } from 'terser';
import { readFileSync } from 'fs';

const { version } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
);

/**
 * 出力の先頭に付けるヘッダーコメント
 * (エントリーファイル先頭のコメントは import 文と一緒にバンドル時に消えるため、ここで付ける)
 */
const BANNER = [
  '/*!',
  ` * animation.utils ${version}`,
  ' * https://github.com/naobeep/animation_utils_gsap',
  ' *',
  ' * Requires GSAP 3 (not included): gsap, gsap/ScrollTrigger.js, gsap/EasePack.js',
  ' *',
  ' * @author: naobeep',
  ' *',
  ' * The GSAP name and all intellectual property rights in GSAP, including copyright and',
  ' * trademarks, are the property of Webflow, Inc.',
  ' * GSAP (https://gsap.com) is licensed under the Standard License:',
  ' * https://gsap.com/standard-license',
  ' */',
].join('\n');

/**
 * ライブラリモード(es)では Vite が空白を圧縮しないため、出力チャンクを terser で圧縮する
 * (旧 rollup-plugin-terser の置き換え)
 */
const terserOutputPlugin = options => ({
  name: 'terser-output',
  async renderChunk(code, chunk, outputOptions) {
    const result = await minify(code, {
      ...options,
      module: outputOptions.format === 'es',
      sourceMap: !!outputOptions.sourcemap,
    });
    return { code: result.code, map: result.map };
  },
});

/**
 * GSAP は組み込まず、外部依存にする
 * (GSAP のライセンスに再配布の許可が明記されていないため。利用者が import map やバンドラーで用意する)
 */
export default defineConfig({
  root: 'src',
  publicDir: false,
  build: {
    outDir: '../dist/lib',
    emptyOutDir: true,
    lib: {
      entry: 'scripts/animation.utils.js',
      name: 'AnimationUtils',
      fileName: 'animation.utils',
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^gsap(\/|$)/],
      output: {
        exports: 'named',
        banner: BANNER,
      },
      plugins: [
        terserOutputPlugin({
          format: { beautify: false },
          compress: true,
          keep_classnames: /AnimationUtils/,
        }),
      ],
    },
    cssCodeSplit: true,
    target: 'esnext',
    minify: 'terser',
  },
  base: './',
  server: {
    open: true,
  },
});
