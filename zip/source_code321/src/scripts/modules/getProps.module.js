// import { settings } from './getSettings.module';
// import { collectProps } from './collectProps.module';
// const { textDelayTime, rootMargin, initialTransparency } = settings;

// /**
//  * 要素に付与されたクラスに対応するプロパティをマージしてオブジェクトとして返却します。
//  * @param {HTMLElement} item プロパティを取得したい要素です。
//  * @returns { fromProps, toProps, staggerProps, triggerProps }
//  */
// const getProps = item => {
//   let fromProps = { autoAlpha: initialTransparency },
//     toProps,
//     staggerProps = { each: textDelayTime },
//     triggerProps = { start: rootMargin };

//   // ユーティリティに対応するプロパティの取得
//   item.classList.forEach(name => {
//     const props = collectProps(name);

//     // プロパティのマージ
//     fromProps = { ...fromProps, ...props.fromProps };
//     toProps = { ...toProps, ...props.toProps };
//     staggerProps = { ...staggerProps, ...props.staggerProps };
//     triggerProps = { ...triggerProps, ...props.triggerProps };
//   });

//   return { fromProps, toProps, staggerProps, triggerProps };
// };

// export { getProps, settings };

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
