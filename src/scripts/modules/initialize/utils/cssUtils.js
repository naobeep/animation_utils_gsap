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
