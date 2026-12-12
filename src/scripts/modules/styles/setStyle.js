// スタイル適用関数
import { defaultOptions } from './defaultOptions';
import { generateStyleText } from './styleGenerator';
import { mergeOptions } from './cssUtils';
import {
  DEFAULT_LOADING_TYPE,
  IMAGE_LOADING_TYPES,
  LOADING_PATTERNS,
  resolveLoadingType,
} from './loadingPatterns';

/** スタイル関連の設定項目(defaultOptions のキー) */
const STYLE_OPTION_KEYS = [
  'backgroundColor',
  'progressColor',
  'progressBarColor',
  'progressAccentColor',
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
 * loadingType と loadingImage は、どちらの形式でも他の設定と同じ階層に書く。
 * @param {Object} settings AnimationUtils の設定
 * @returns {Object} setStyle に渡すスタイル設定
 */
export const resolveStyleOptions = settings => {
  const { styles, loadingType, loadingImage } = settings;
  const isLegacyFormat =
    styles !== null &&
    typeof styles === 'object' &&
    STYLE_OPTION_KEYS.some(key => key in styles);

  if (isLegacyFormat) return { ...styles, loadingType, loadingImage };

  return {
    ...Object.fromEntries(STYLE_OPTION_KEYS.map(key => [key, settings[key]])),
    loadingType,
    loadingImage,
  };
};

/**
 * 使うパターンの名前 (画像が必要なパターンで画像が無ければ、警告して既定のパターンにする)
 * @param {string} [loadingType]
 * @param {string} [loadingImage]
 * @returns {string}
 */
const resolvePatternName = (loadingType, loadingImage) => {
  const type = resolveLoadingType(loadingType);
  if (IMAGE_LOADING_TYPES.includes(type) && !loadingImage) {
    console.warn(
      `loadingType "${type}" needs loadingImage (the URL of the image to show). Using "${DEFAULT_LOADING_TYPE}" instead.`
    );
    return DEFAULT_LOADING_TYPE;
  }
  return type;
};

/**
 * 既定値・ローディングのパターン・利用者の設定を重ねて、CSS を作るための設定にする
 *
 * パターンの色は CSS 変数の参照で書くので、色の設定はパターンを選び直さずに効く。
 * @param {Object} userOptions スタイル設定(resolveStyleOptions の戻り値)
 * @param {ReturnType<import('../classNames').createClassNames>} classNames
 * @returns {Object} generateStyleText に渡す設定 (loadingPattern に選んだパターンが入る)
 */
export const createStyleOptions = (userOptions = {}, classNames) => {
  const { loadingType, loadingImage, ...rest } = userOptions;
  const loadingPattern = LOADING_PATTERNS[resolvePatternName(loadingType, loadingImage)](
    classNames.loadingColorRefs,
    { progress: classNames.loadingProgressVar, image: classNames.loadingImageVar }
  );
  const withPattern = mergeOptions(defaultOptions, {
    styles: { pace: loadingPattern.pace },
    animations: { loading: loadingPattern.animation },
  });
  return { ...mergeOptions(withPattern, rest), loadingPattern, loadingImage };
};

/**
 * スタイルを生成して head に追加する
 * @param {Object} userOptions スタイル設定(resolveStyleOptions の戻り値)
 * @param {Object} classNames 自動生成クラス名(createClassNames の戻り値)
 */
export const setStyle = (userOptions = {}, classNames) => {
  const options = createStyleOptions(userOptions, classNames);

  // スタイルテキストを生成
  const styleText = generateStyleText(options, classNames);

  // スタイルをDOMに適用
  const style = document.createElement('style');
  style.textContent = styleText;
  document.head.append(style);
};
