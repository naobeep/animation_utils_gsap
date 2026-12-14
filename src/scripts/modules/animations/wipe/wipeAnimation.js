/**
 * ワイプアニメーション
 * .wipe の中身をラップしてカバーを付け、カバーが伸び縮みする間に中身を表示する。
 * (旧 Wipes 1.1.0 https://github.com/naobeep/Wipes を組み込んだもの)
 */
import { createClassNames } from '../../classNames';
import { parseWipeParams } from './wipeParams';
import { createWipeTimeline } from './wipeTimeline';

/**
 * .wipe の中身を .au-wipe-wrapper > .au-wipe-item に移し、.au-cover を追加する
 * 要素を作り直さずに移動するので、イベントリスナーや要素への参照は保たれる。
 * @param {NodeListOf<HTMLElement>} wipes
 * @param {ReturnType<typeof createClassNames>} classNames
 */
const wrapWipeTargets = (wipes, { list }) => {
  wipes.forEach(target => {
    const wrapper = document.createElement('div');
    wrapper.classList.add(...list('wipeWrapper'));

    const item = document.createElement('div');
    item.classList.add(...list('wipeItem'));
    item.append(...target.childNodes);

    const cover = document.createElement('div');
    cover.classList.add(...list('cover'));

    wrapper.append(item, cover);
    target.append(wrapper);
  });
};

/**
 * ワイプアニメーションを設定する
 * @param {Object} settings アニメーション設定
 * @returns {Array<{ element: HTMLElement, animation: gsap.core.Timeline }>}
 *   .wipe の要素ごとのアニメーション
 */
export const setWipeAnimation = settings => {
  const classNames = createClassNames(settings);
  const { wipeWrapper, wipeItem, cover: coverClass } = classNames;
  const wipes = document.querySelectorAll('.wipe');

  wrapWipeTargets(wipes, classNames);

  return [...wipes].map(wipe => {
    // 中身に同名のクラスがあっても取り違えないよう、直下の構造で探す
    const cover = wipe.querySelector(`:scope > .${wipeWrapper} > .${coverClass}`);
    const item = wipe.querySelector(`:scope > .${wipeWrapper} > .${wipeItem}`);
    const { base, screen } = classNames.utilities(wipe.classList);
    const params = parseWipeParams(base, settings, screen);

    return {
      element: wipe,
      animation: createWipeTimeline({ wipe, cover, item }, params, settings),
    };
  });
};
