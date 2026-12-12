/**
 * キーフレームアニメーションの CSS を作る
 *
 * アニメーションの設定の形:
 * { duration: 秒, timing: イージング, iterations: 回数, keyframes: { 0: {...}, 50: {...}, 100: {...} } }
 * (ほかの項目は、アニメーションを付ける要素の宣言としてそのまま加える)
 */
import { kebabCase } from './cssUtils';

/**
 * アニメーションを付ける要素の宣言を作る
 * @param {string} name アニメーション名 (@keyframes の名前)
 * @param {Object} animation アニメーションの設定
 * @returns {Object<string, string>} objectToCss に渡せる宣言
 */
export const toAnimationDeclarations = (name, animation) => {
  const { duration, timing, iterations, keyframes, ...rest } = animation;
  const extra = Object.entries(rest)
    .filter(([, value]) => typeof value !== 'object')
    .map(([key, value]) => [key, String(value)]);

  return {
    animation: `${duration}s ${timing} ${iterations} ${name}`,
    ...Object.fromEntries(extra),
  };
};

/**
 * @keyframes を作る
 * @param {string} name アニメーション名
 * @param {Object<string, Object>} keyframes 進み具合 (%) ごとのスタイル
 * @returns {string}
 */
export const generateKeyframes = (name, keyframes) => {
  const frames = Object.entries(keyframes).map(([percent, style]) => {
    const declarations = Object.entries(style)
      .map(([key, value]) => `${kebabCase(key)}: ${value};`)
      .join('');
    return `${percent}% {${declarations}}`;
  });
  return `@keyframes ${name} {${frames.join('')}}`;
};
