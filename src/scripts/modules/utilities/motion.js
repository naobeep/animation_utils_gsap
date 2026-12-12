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
];
