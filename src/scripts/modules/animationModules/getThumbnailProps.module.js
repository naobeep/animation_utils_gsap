// import { collectThumbnailProps } from './collectProps.modules/collectThumbnailProps.module';

// /**
//  * 要素に付与されたクラスに対応するプロパティをマージしてオブジェクトとして返却します。
//  * @param {HTMLElement} item プロパティを取得したい要素です。
//  * @returns { fromProps, toProps, staggerProps, triggerProps }
//  */
// export const getThumbnailProps = (item, settings) => {
//   const { textDelayTime, rootMargin, initialTransparency } = settings;

//   const defaultProps = {
//     fromProps: { autoAlpha: initialTransparency },
//     staggerProps: { each: textDelayTime },
//     triggerProps: { start: rootMargin },
//   };

//   const props = Array.from(item.classList).reduce((acc, className) => {
//     const classProps = collectThumbnailProps(className, settings);
//     Object.keys(classProps).forEach(key => {
//       acc[key] = { ...acc[key], ...classProps[key] };
//     });
//     return acc;
//   }, defaultProps);

//   return props;
// };
