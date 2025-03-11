import { collectCommonProps } from './collectProps.modules/collectCommonProps.module';
import { collectTextProps } from './collectProps.modules/collectTextProps.module';
import { collectBoxProps } from './collectProps.modules/collectBoxProps.module';

/**
 * クラス名からプロパティを収集してマージする
 * @param {string} className クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} マージされたプロパティオブジェクト
 */
const mergeClassProps = (className, settings) => {
  // 各タイプのプロパティを収集
  const commonProps = collectCommonProps(className, settings);
  const textProps = collectTextProps(className, settings);
  const boxProps = collectBoxProps(className, settings);

  // 各タイプのプロパティごとにマージ
  return {
    fromProps: {
      ...commonProps.fromProps,
      ...textProps.fromProps,
      ...boxProps.fromProps,
    },
    toProps: {
      ...commonProps.toProps,
      ...textProps.toProps,
      ...boxProps.toProps,
    },
    staggerProps: {
      ...commonProps.staggerProps,
      ...textProps.staggerProps,
      ...boxProps.staggerProps,
    },
    triggerProps: {
      ...commonProps.triggerProps,
      ...textProps.triggerProps,
      ...boxProps.triggerProps,
    },
  };
};

/**
 * プロパティ収集のコア処理を担う関数
 * @param {HTMLElement} element プロパティを取得する要素
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} アニメーションプロパティ
 */
export const getProps = (element, settings) => {
  const { textDelayTime, rootMargin, initialTransparency } = settings;

  // デフォルトのプロパティ設定
  const defaultProps = {
    fromProps: { autoAlpha: initialTransparency },
    staggerProps: { each: textDelayTime },
    triggerProps: { start: `top ${rootMargin}%` },
  };

  // クラス名からプロパティを収集してマージ
  return Array.from(element.classList).reduce((accumulator, className) => {
    const classProps = mergeClassProps(className, settings);

    // 各プロパティタイプをマージ
    return {
      fromProps: { ...accumulator.fromProps, ...classProps.fromProps },
      toProps: { ...accumulator.toProps, ...classProps.toProps },
      staggerProps: { ...accumulator.staggerProps, ...classProps.staggerProps },
      triggerProps: { ...accumulator.triggerProps, ...classProps.triggerProps },
    };
  }, defaultProps);
};
