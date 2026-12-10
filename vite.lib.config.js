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
const banner = `/*!
 * animation.utils ${version}
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */`;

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
      output: {
        exports: 'named',
        banner,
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
