// getProps.js
import { collectCommonProps } from './collectProps.modules/collectCommonProps';
import { collectTextProps } from './collectProps.modules/collectTextProps';
import { collectBoxProps } from './collectProps.modules/collectBoxProps';
import { createClassNames } from '../classNames';

/**
 * 要素から収集したクラス名に基づいて、アニメーションプロパティを取得します
 * @param {HTMLElement} element アニメーション対象の要素
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} マージされたアニメーションプロパティ
 */
export const getProps = (element, settings) => {
  const { textDelayTime, rootMargin, initialTransparency } = settings;

  // デフォルトのプロパティ設定
  const defaultProps = {
    fromProps: { autoAlpha: initialTransparency },
    toProps: {},
    staggerProps: { each: textDelayTime },
    triggerProps: { start: `top ${rootMargin}%` },
  };

  // ユーティリティ名(接頭辞を除いたクラス名)からプロパティを取得してマージ
  const utilityNames = createClassNames(settings).utilities(element.classList);
  return utilityNames.reduce((accumulator, className) => {
    // 各クラス名からプロパティを収集
    const { fromProps, toProps, staggerProps, triggerProps } = mergeClassProps(
      className,
      settings
    );

    // マージして返却
    return {
      fromProps: { ...accumulator.fromProps, ...fromProps },
      toProps: { ...accumulator.toProps, ...toProps },
      staggerProps: { ...accumulator.staggerProps, ...staggerProps },
      triggerProps: { ...accumulator.triggerProps, ...triggerProps },
    };
  }, defaultProps);
};

/**
 * 指定されたクラス名のプロパティを収集してマージします
 * @param {string} className クラス名
 * @param {Object} settings 設定オブジェクト
 * @returns {Object} マージされたプロパティ
 */
const mergeClassProps = (className, settings) => {
  // 各カテゴリからプロパティを収集
  const commonProps = collectCommonProps(className, settings);
  const textProps = collectTextProps(className, settings);
  const boxProps = collectBoxProps(className, settings);

  // 各プロパティタイプごとにマージ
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
