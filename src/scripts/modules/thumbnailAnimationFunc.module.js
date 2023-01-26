import '/styles/thumbnail-animation.css';
import { getProps } from './getProps.module';
import { setProps } from './setProps.module';
import { createCovers } from './createCovers.module';

const thumbnails = document.querySelectorAll('.animation-thumbnail');
createCovers(thumbnails);

/**
 * サムネイルにシャッターアニメーションを追加します。
 */
export const thumbnailAnimationFunc = () => {
  document.querySelectorAll('.thumbnail-target').forEach(target => {
    target.style.opacity = 1;
    const thumbnails = target.querySelectorAll('.animation-thumbnail');
    const covers = target.querySelectorAll('.cover');
    const images = target.querySelectorAll('.animation-thumbnail img');
    const imageProps = getProps(target);
    const coverProps = getProps(thumbnails[0]);
    coverProps.staggerProps = imageProps.staggerProps;
    setProps(covers, target, coverProps, false);
    setProps(images, target, imageProps, false);
  });
};
