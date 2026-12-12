// アニメーション関連ユーティリティ関数
import { kebabCase } from './cssUtils';

/**
 * アニメーション設定からCSSを生成
 * @param {string} animName - アニメーション名
 * @param {Object} animSettings - アニメーション設定
 * @return {string} アニメーションCSS
 */
export const generateAnimationCSS = (animName, animSettings) => {
  const { duration, timing, iterations, keyframes, ...restProps } =
    animSettings;

  // アニメーションプロパティを生成
  let animationProps = `animation: ${duration}s ${timing} ${iterations} ${animName}`;

  // その他のプロパティを追加
  for (const prop in restProps) {
    if (typeof restProps[prop] !== 'object') {
      animationProps += `; ${kebabCase(prop)}: ${restProps[prop]}`;
    }
  }

  return animationProps;
};
