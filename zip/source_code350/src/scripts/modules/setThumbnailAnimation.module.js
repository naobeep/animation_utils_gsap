import '/styles/thumbnail-animation.css';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';
import { createCovers } from './createCovers.module';

const thumbnails = document.querySelectorAll('.thumbnail-animation');
// coverの生成
createCovers(thumbnails);
// thumbnail-targetの生成
thumbnails.forEach(thumbnail => {
  thumbnail.outerHTML = `<div class="thumbnail-target">${thumbnail.outerHTML}</div>`;
});

/**
 * サムネイルにシャッターアニメーションを追加します。
 */
export const setThumbnailAnimation = () => {
  document.querySelectorAll('.thumbnail-target').forEach(target => {
    target.style.opacity = 1;
    const thumbnail = target.querySelector('.thumbnail-animation');
    const cover = target.querySelector('.cover');
    const image = target.querySelector('.thumbnail-animation img');
    const thumbnailProps = getProps(thumbnail);
    const coverProps = getProps(cover);
    coverProps.toProps.delay = thumbnailProps.toProps.delay;
    setProps(cover, target, coverProps, false);
    setProps(image, target, thumbnailProps, false);
  });
};
