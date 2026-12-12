/**
 * ローディング画面の種類 (loadingType)
 *
 * 各パターンは色 (CSS 変数の参照) と CSS 変数名を受け取り、次の形を返す。
 * - pace: styles.pace に重ねるスタイル (キーは styleGenerator の PACE_SELECTORS)
 * - animation: ローディングのアニメーション (styles/keyframes.js の形)
 * - animationTargets: アニメーションを付ける pace のキーと、その開始の遅れ (秒)
 * - extraCss: (任意) ほかに足す CSS
 *
 * 色はどのパターンも「背景・文字・アイテム・アクセント」の役割で使うので、
 * パターンを切り替えても利用者が選んだ色の印象が保たれる。
 */
import { defaultPattern } from './default';
import { barPattern } from './bar';
import { dotsPattern } from './dots';
import { ringPattern } from './ring';
import { ripplePattern } from './ripple';
import { logoPattern } from './logo';

/**
 * @typedef {{ bg: string, text: string, item: string, accent: string }} LoadingColors
 * @typedef {{ progress: string, image: string }} LoadingVars パターンが使う CSS 変数名 (接頭辞付き)
 * @typedef {{
 *   pace: Object<string, Object>,
 *   animation: Object,
 *   animationTargets: Object<string, number>,
 *   extraCss?: () => string
 * }} LoadingPattern
 */

/** @type {Object<string, (colors: LoadingColors, vars: LoadingVars) => LoadingPattern>} */
export const LOADING_PATTERNS = {
  default: defaultPattern,
  bar: barPattern,
  dots: dotsPattern,
  ring: ringPattern,
  ripple: ripplePattern,
  logo: logoPattern,
};

/** loadingImage が必要なパターン */
export const IMAGE_LOADING_TYPES = ['logo'];

export const DEFAULT_LOADING_TYPE = 'default';

/**
 * loadingType を、使えるパターンの名前にする (知らない名前なら警告して default にする)
 * @param {string} [type]
 * @returns {keyof LOADING_PATTERNS}
 */
export const resolveLoadingType = type => {
  if (type === undefined) return DEFAULT_LOADING_TYPE;
  if (Object.prototype.hasOwnProperty.call(LOADING_PATTERNS, type)) return type;
  console.warn(
    `Unknown loadingType "${type}". Use one of: ${Object.keys(LOADING_PATTERNS).join(', ')}.`
  );
  return DEFAULT_LOADING_TYPE;
};
