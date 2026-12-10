// スタイル適用関数
import { defaultOptions } from './defaultOptions';
import { generateStyleText } from './generators/styleGenerator';
import { mergeOptions } from './utils/cssUtils';

/** スタイル関連の設定項目(defaultOptions のキー) */
const STYLE_OPTION_KEYS = [
  'backgroundColor',
  'progressColor',
  'progressBarColor',
  'styles',
  'animations',
];

/**
 * AnimationUtils の設定からスタイル関連の設定を取り出す
 *
 * 次のどちらの書き方も受け付ける。
 * - 新形式: new AnimationUtils({ backgroundColor: 'red', styles: { pace: {...} } })
 * - 旧形式: new AnimationUtils({ styles: { backgroundColor: 'red', styles: { pace: {...} } } })
 *   (styles の中にスタイル関連の設定項目がある場合は旧形式とみなす)
 * @param {Object} settings AnimationUtils の設定
 * @returns {Object} setStyle に渡すスタイル設定
 */
export const resolveStyleOptions = settings => {
  const { styles } = settings;
  const isLegacyFormat =
    styles !== null &&
    typeof styles === 'object' &&
    STYLE_OPTION_KEYS.some(key => key in styles);

  if (isLegacyFormat) return styles;

  return Object.fromEntries(
    STYLE_OPTION_KEYS.map(key => [key, settings[key]])
  );
};

/**
 * スタイルを生成して head に追加する
 * @param {Object} userOptions スタイル設定(resolveStyleOptions の戻り値)
 * @param {Object} classNames 自動生成クラス名(createClassNames の戻り値)
 */
export const setStyle = (userOptions = {}, classNames) => {
  // ユーザーオプションをデフォルト設定とマージ
  const options = mergeOptions(defaultOptions, userOptions);
  console.log(options);

  // スタイルテキストを生成
  const styleText = generateStyleText(options, classNames);

  // スタイルをDOMに適用
  const head = document.querySelector('head');
  const style = document.createElement('style');
  style.innerHTML = styleText;
  head.append(style);
};
