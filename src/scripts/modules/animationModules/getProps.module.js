import { collectCommonProps } from './collectProps.modules/collectCommonProps.module';
import { collectTextProps } from './collectProps.modules/collectTextProps.module';
import { collectBoxProps } from './collectProps.modules/collectBoxProps.module';
// import { collectThumbnailProps } from './collectProps.modules/collectThumbnailProps.module';

/**
 * 要素に付与されたクラスに対応するプロパティをマージしてオブジェクトとして返却します。
 * @param {HTMLElement} item プロパティを取得したい要素です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */

const mergeProps = (className, settings) => {
  const commonProps = collectCommonProps(className, settings);
  const textProps = collectTextProps(className, settings);
  const boxProps = collectBoxProps(className, settings);
  // const thumbnailProps = collectThumbnailProps(className, settings);

  const fromProps = {
    ...commonProps.fromProps,
    ...textProps.fromProps,
    ...boxProps.fromProps,
    // ...thumbnailProps.fromProps,
  };

  const toProps = {
    ...commonProps.toProps,
    ...textProps.toProps,
    ...boxProps.toProps,
    // ...thumbnailProps.toProps,
  };

  const staggerProps = {
    ...commonProps.staggerProps,
    ...textProps.staggerProps,
    ...boxProps.staggerProps,
    // ...thumbnailProps.staggerProps,
  };

  const triggerProps = {
    ...commonProps.triggerProps,
    ...textProps.triggerProps,
    ...boxProps.triggerProps,
    // ...thumbnailProps.triggerProps,
  };

  const props = {
    fromProps,
    toProps,
    staggerProps,
    triggerProps,
  };
  return props;
};

export const getProps = (item, settings) => {
  const { textDelayTime, rootMargin, initialTransparency } = settings;

  const defaultProps = {
    fromProps: { autoAlpha: initialTransparency },
    staggerProps: { each: textDelayTime },
    triggerProps: { start: `top ${rootMargin}%` },
  };

  const props = Array.from(item.classList).reduce((acc, className) => {
    const classProps = mergeProps(className, settings);
    Object.keys(classProps).forEach(key => {
      acc[key] = { ...acc[key], ...classProps[key] };
    });
    return acc;
  }, defaultProps);

  return props;
};
