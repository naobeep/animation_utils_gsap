/**
 * 動きのユーティリティ (移動・回転・拡大縮小など。テキスト・ボックスで使う)
 * いずれも開始時の値 (fromProps) を決め、元の位置・姿に戻るように動く。
 */
import { exact, prefixed, FULL_ROTATION, VISIBLE } from './define';
import { toInteger, toIntegerOr, toNumberOr } from './parsers';

/**
 * 要素の大きさに対する割合 ('.5' → '50%'。数値なしは 1 倍の '100%')
 * @param {string} suffix
 * @returns {string}
 */
export const percentOfSize = suffix => `${toNumberOr(suffix, 1) * 100}%`;

/** skew で数値を指定しなかったときの角度 (度) */
const SKEW_ANGLE = 20;

/** flip の遠近感 (視点からの距離 px。小さいほど立体感が強い) */
const FLIP_PERSPECTIVE = 600;

/** 切り抜きなし (inset の各辺 0%) */
const FULLY_VISIBLE = 'inset(0% 0% 0% 0%)';

/**
 * 切り抜きのユーティリティ名と、開始時・終了時の clip-path
 * 方向は、見える範囲が広がっていく向き (clip-up は下から上へ現れる)
 */
const CLIP_PATHS = {
  'clip-up': ['inset(100% 0% 0% 0%)', FULLY_VISIBLE],
  'clip-down': ['inset(0% 0% 100% 0%)', FULLY_VISIBLE],
  'clip-left': ['inset(0% 0% 0% 100%)', FULLY_VISIBLE],
  'clip-right': ['inset(0% 100% 0% 0%)', FULLY_VISIBLE],
  // 円の半径 75% は、要素の角まで覆う大きさ (角までの距離は約 71%)
  'clip-circle': ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'],
};

/** @type {import('./define').UtilityDefinition[]} */
export const motionUtilities = [
  // 回転 (rotate-radius を rotate より前に置く)
  // rotate-radiusN: 回転の中心を左から N px にする (数値の無いものは無視)
  prefixed('rotate-radius', (settings, suffix) => {
    const radius = toInteger(suffix);
    return radius === null
      ? {}
      : { fromProps: { transformOrigin: `${radius}px center` } };
  }),
  prefixed('rotateX', (settings, suffix) => ({
    fromProps: { rotationX: toIntegerOr(suffix, FULL_ROTATION) },
  })),
  prefixed('rotateY', (settings, suffix) => ({
    fromProps: { rotationY: toIntegerOr(suffix, FULL_ROTATION) },
  })),
  prefixed('rotate', (settings, suffix) => ({
    fromProps: { rotation: toIntegerOr(suffix, FULL_ROTATION) },
  })),

  // 移動 (px。数値なしは設定の moveDistance)
  prefixed('move-y', ({ moveDistance }, suffix) => ({
    fromProps: { y: toIntegerOr(suffix, moveDistance) },
  })),
  prefixed('move-x', ({ moveDistance }, suffix) => ({
    fromProps: { x: toIntegerOr(suffix, moveDistance) },
  })),
  // 移動 (要素の大きさに対する倍率)
  prefixed('box-move-y', (settings, suffix) => ({
    fromProps: { y: percentOfSize(suffix) },
  })),
  prefixed('box-move-x', (settings, suffix) => ({
    fromProps: { x: percentOfSize(suffix) },
  })),

  // 拡大縮小 (倍率。数値なしは設定の scaleDownFrom)
  prefixed('scale', ({ scaleDownFrom }, suffix) => ({
    fromProps: { scale: toNumberOr(suffix, scaleDownFrom) },
  })),

  // 画面の外から入ってくる
  exact('vertical', { fromProps: { y: '-100vh' } }),
  exact('vertical-down', { fromProps: { y: '-100vh' } }),
  exact('vertical-up', { fromProps: { y: '100vh' } }),
  exact('horizontal', { fromProps: { x: '100vw' } }),
  exact('horizontal-left', { fromProps: { x: '100vw' } }),
  exact('horizontal-right', { fromProps: { x: '-100vw' } }),

  // 特殊効果
  exact('standup', {
    fromProps: { rotationX: 90, transformOrigin: 'bottom' },
    toProps: { rotationX: 0 },
  }),
  exact('hang-down', {
    fromProps: { rotationX: 90, transformOrigin: 'top' },
    toProps: { rotationX: 0 },
  }),
  exact('blur', {
    fromProps: { autoAlpha: VISIBLE, filter: 'blur(4px)' },
    toProps: { filter: 'blur(0)' },
  }),

  // 傾き: 斜めにゆがんだ状態から戻る (度。数値なしは 20 度。skew-y を skew より前に置く)
  prefixed('skew-y', (settings, suffix) => ({
    fromProps: { skewY: toIntegerOr(suffix, SKEW_ANGLE) },
  })),
  prefixed('skew', (settings, suffix) => ({
    fromProps: { skewX: toIntegerOr(suffix, SKEW_ANGLE) },
  })),

  // 裏返し: 裏返った状態から表に戻る。遠近感を付けて立体的に見せる
  exact('flip', {
    fromProps: { rotationY: -180, transformPerspective: FLIP_PERSPECTIVE },
  }),
  exact('flip-x', {
    fromProps: { rotationX: -180, transformPerspective: FLIP_PERSPECTIVE },
  }),

  // 切り抜き: 見える範囲が広がって現れる (フェードはしない)
  ...Object.entries(CLIP_PATHS).map(([name, [from, to]]) =>
    exact(name, {
      fromProps: { autoAlpha: VISIBLE, clipPath: from },
      toProps: { clipPath: to },
    })
  ),
];
