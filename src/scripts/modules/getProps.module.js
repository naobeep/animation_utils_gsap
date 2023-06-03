import { settings } from './getSettings.module';
import { collectProps } from './collectProps.module';

const { textDelayTime, rootMargin, initialTransparency } = settings;

/**
 * 要素に付与されたクラスに対応するプロパティをマージしてオブジェクトとして返却します。
 * @param {HTMLElement} item プロパティを取得したい要素です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */
const getProps = item => {
  const props = Array.from(item.classList)
    .map(collectProps)
    .reduce(
      (acc, cur) => ({
        fromProps: { ...acc.fromProps, ...cur.fromProps },
        toProps: { ...acc.toProps, ...cur.toProps },
        staggerProps: { ...acc.staggerProps, ...cur.staggerProps },
        triggerProps: { ...acc.triggerProps, ...cur.triggerProps },
      }),
      {
        fromProps: { autoAlpha: initialTransparency },
        staggerProps: { each: textDelayTime },
        triggerProps: { start: rootMargin },
      }
    );

  return props;
};

export { getProps, settings };
