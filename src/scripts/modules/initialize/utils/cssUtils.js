// CSS関連ユーティリティ関数

/**
 * camelCase を kebab-case に変換
 * @param {string} str - 変換する文字列
 * @return {string} 変換後の文字列
 */
export const kebabCase = str => {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
};

/**
 * オプションを深くマージする
 * @param {Object} target - マージ先のオブジェクト
 * @param {Object} source - マージ元のオブジェクト
 * @return {Object} マージされた新しいオブジェクト
 */
export const mergeOptions = (target, source) => {
  const result = { ...target };

  for (const key in source) {
    if (source[key] === undefined) continue;

    if (isObject(source[key]) && isObject(target[key])) {
      result[key] = mergeOptions(target[key], source[key]);
    } else {
      result[key] = source[key];
    }
  }

  return result;
};

/**
 * 値がオブジェクトかどうか確認
 * @param {*} value - 確認する値
 * @return {boolean} オブジェクトならtrue
 */
const isObject = value => {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
};

/**
 * JavaScriptオブジェクトをCSSスタイル文字列に変換
 * @param {Object} styleObj - スタイルオブジェクト
 * @return {string} CSSスタイル文字列
 */
export const objectToCss = styleObj => {
  if (!styleObj) return '';

  return Object.entries(styleObj)
    .map(([key, value]) => {
      // CSSプロパティ名をkebab-caseに変換
      const cssKey = kebabCase(key);

      // 値の処理
      let cssValue = value;

      // 数値の場合、単位がなければpxを追加
      if (typeof value === 'number' && !isUnitlessProperty(cssKey)) {
        cssValue = `${value}px`;
      }

      // 特殊な値の処理 (例：content属性の引用符など)
      if (
        cssKey === 'content' &&
        value !== 'none' &&
        !value.startsWith('"') &&
        !value.startsWith("'") &&
        !value.startsWith('attr')
      ) {
        cssValue = `"${value}"`;
      }

      return `${cssKey}:${cssValue}`;
    })
    .join(';');
};

/**
 * 単位が不要なCSSプロパティかどうか判定
 * @param {string} property - CSSプロパティ名
 * @return {boolean} 単位が不要ならtrue
 */
const isUnitlessProperty = property => {
  const unitlessProperties = [
    'animation-iteration-count',
    'border-image-outset',
    'border-image-slice',
    'border-image-width',
    'box-flex',
    'box-flex-group',
    'box-ordinal-group',
    'column-count',
    'columns',
    'flex',
    'flex-grow',
    'flex-positive',
    'flex-shrink',
    'flex-negative',
    'flex-order',
    'grid-row',
    'grid-column',
    'font-weight',
    'line-clamp',
    'line-height',
    'opacity',
    'order',
    'orphans',
    'tab-size',
    'widows',
    'z-index',
    'zoom',
    'fill-opacity',
    'flood-opacity',
    'stop-opacity',
    'stroke-dasharray',
    'stroke-dashoffset',
    'stroke-miterlimit',
    'stroke-opacity',
    'stroke-width',
  ];

  return (
    unitlessProperties.includes(property) ||
    property.includes('opacity') ||
    property.includes('flex') ||
    property === 'scale' ||
    property === 'z-index'
  );
};
