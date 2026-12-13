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
const createBanner = noGsap =>
  [
    '/*!',
    ` * animation.utils ${version}${noGsap ? ' (GSAP not included)' : ''}`,
    ' * https://github.com/naobeep/animation_utils_gsap',
    ' *',
    ...(noGsap
      ? [' * Requires GSAP 3: gsap, gsap/ScrollTrigger.js, gsap/EasePack.js', ' *']
      : []),
    ' * @author: naobeep',
    ' *',
    // GSAP 本体の著作権表示 (GreenSock) は改変が禁じられているため、触らずにここで帰属を示す
    noGsap
      ? ' * This library works with GSAP (https://gsap.com), which is not included in this file.'
      : ' * This file includes GSAP (https://gsap.com).',
    ' * The GSAP name and all intellectual property rights in GSAP, including copyright and',
    ' * trademarks, are the property of Webflow, Inc.',
    ' * GSAP is licensed under the Standard License: https://gsap.com/standard-license',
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
 * 2 通りのビルドを出力する
 * - 既定: GSAP を組み込んだ animation.utils.js
 * - --mode no-gsap: GSAP を外部依存にした animation.utils.no-gsap.js
 *   (利用者が import map やバンドラーで gsap を用意する)
 */
export default defineConfig(({ mode }) => {
  const noGsap = mode === 'no-gsap';

  return {
    root: 'src',
    publicDir: false,
    build: {
      outDir: '../dist/lib',
      // 2 回目のビルド (no-gsap) で 1 回目の出力を消さない
      emptyOutDir: !noGsap,
      lib: {
        entry: 'scripts/animation.utils.js',
        name: 'AnimationUtils',
        fileName: noGsap ? 'animation.utils.no-gsap' : 'animation.utils',
        formats: ['es'],
      },
      rollupOptions: {
        external: noGsap ? [/^gsap(\/|$)/] : [],
        output: {
          exports: 'named',
          banner: createBanner(noGsap),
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
  };
});
