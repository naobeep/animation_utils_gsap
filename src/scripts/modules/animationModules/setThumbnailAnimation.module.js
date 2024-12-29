// import { getProps } from './getProps.module';
// import { getThumbnailProps } from './getThumbnailProps.module';
// import { setProps } from './setProps.module';
// import { createCovers } from './createCovers.module';

// const thumbnails = document.querySelectorAll('.thumbnail-animation');
// createCovers(thumbnails);
// thumbnails.forEach(thumbnail => {
//   thumbnail.outerHTML = `<div class="thumbnail-target">${thumbnail.outerHTML}</div>`;
// });

// /**
//  * サムネイルにシャッターアニメーションを追加します。
//  */
// export const setThumbnailAnimation = settings => {
//   document.querySelectorAll('.thumbnail-target').forEach(target => {
//     target.style.opacity = 1;
//     const thumbnail = target.querySelector('.thumbnail-animation');
//     const cover = target.querySelector('.cover');
//     const image = target.querySelector('.thumbnail-animation img');
//     const thumbnailProps = getProps(thumbnail, settings);
//     const coverProps = getThumbnailProps(cover, settings);
//     // coverProps.toProps.delay = thumbnailProps.toProps.delay;
//     const coverArg = {
//       animationItems: cover,
//       triggerTarget: target,
//       props: coverProps,
//       settings,
//       isText: false,
//     };
//     const imgArg = {
//       animationItems: image,
//       triggerTarget: target,
//       props: thumbnailProps,
//       settings,
//       isText: false,
//     };
//     setProps(coverArg);
//     setProps(imgArg);
//   });
// };
