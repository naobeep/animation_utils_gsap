// キーフレーム生成関数
import { kebabCase } from '../utils/cssUtils';

/**
 * キーフレームアニメーションを生成
 * @param {string} animName - アニメーション名
 * @param {Object} keyframesObj - キーフレーム設定オブジェクト
 * @return {string} キーフレームCSS
 */
export const generateKeyframes = (animName, keyframesObj) => {
  let keyframesStr = `@keyframes ${animName} {`;

  for (const percent in keyframesObj) {
    keyframesStr += `${percent}% {`;
    for (const prop in keyframesObj[percent]) {
      keyframesStr += `${kebabCase(prop)}: ${keyframesObj[percent][prop]};`;
    }
    keyframesStr += '}';
  }

  keyframesStr += '}';
  return keyframesStr;
};
