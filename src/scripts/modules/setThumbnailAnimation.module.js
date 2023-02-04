import '/styles/thumbnail-animation.css';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';
import { createCovers } from './createCovers.module';

const thumbnails = document.querySelectorAll('.animation-thumbnail');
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
    const thumbnail = target.querySelector('.animation-thumbnail');
    const cover = target.querySelector('.cover');
    const image = target.querySelector('.animation-thumbnail img');
    const thumbnailProps = getProps(thumbnail);
    const coverProps = getProps(cover);
    coverProps.toProps.delay = thumbnailProps.toProps.delay;
    setProps(cover, target, coverProps, false);
    setProps(image, target, thumbnailProps, false);
  });
};
