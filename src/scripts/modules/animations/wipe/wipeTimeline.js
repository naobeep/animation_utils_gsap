/**
 * wipe の GSAP タイムラインを作る
 */
import { createTriggerStart } from '../../utilities/triggerStart';
import { gsap } from '../../gsap';
import { createGradient } from './gradients';
import { addParticleSequence, isParticleType } from './particles';
import { prefersReducedMotion } from '../../reducedMotion';
import { REPLAY_TOGGLE_ACTIONS } from '../../utilities/parsers';

/**
 * カバーが伸びて全体を覆い、アイテムを出してから縮んで消えるタイムラインを組む
 * @param {gsap.core.Timeline} timeline
 * @param {{ item: HTMLElement, cover: HTMLElement }} elements
 * @param {Object} params parseWipeParams の結果
 * @param {Object} settings 設定
 */
const addWipeSequence = (timeline, { item, cover }, params, settings) => {
  const { duration } = params;
  const { cssFunction, ...gradient } = createGradient(
    params,
    settings.coverColor
  );
  const background = value => `${cssFunction}(${value})`;

  // 初期状態: アイテムを拡大しておき、カバーは無い状態
  timeline.to(item, { scale: settings.initialScale, duration: 0 });
  timeline.to(cover, { background: background(gradient.initial), duration: 0 });

  // カバーが伸びて全体を覆う
  timeline.to(cover, {
    background: background(gradient.reveal),
    duration: duration / 2,
    ease: 'linear',
  });

  // 覆われている間にアイテムを表示する
  timeline.to(item, { opacity: 1, duration: 0 });

  // カバーが縮んで消える
  if (gradient.hideFrom && gradient.hideTo) {
    // 波紋: 外側から内側へ消す
    timeline.to(cover, { background: background(gradient.hideFrom), duration: 0 });
    timeline.to(cover, {
      background: background(gradient.hideTo),
      duration: duration / 2,
      ease: 'linear',
    });
  } else {
    timeline.to(cover, {
      background: background(
        `${gradient.hide} transparent 100%, transparent 100%`
      ),
      duration: duration / 2,
      ease: 'linear',
    });
  }

  // カバーが消えるのと同時に、アイテムを等倍に戻す
  timeline.to(
    item,
    { scale: 1, duration: duration / 2, ease: 'power1.out' },
    '<'
  );

  timeline.to(cover, { display: 'none' });
};

/**
 * wipe のタイムラインを作る
 * @param {{ wipe: HTMLElement, item: HTMLElement, cover: HTMLElement }} elements
 * @param {Object} params parseWipeParams の結果
 * @param {Object} settings 設定
 * @returns {gsap.core.Timeline}
 */
export const createWipeTimeline = (elements, params, settings) => {
  const timeline = gsap.timeline({
    delay: params.delay,
    scrollTrigger: {
      trigger: elements.wipe,
      start: createTriggerStart(params.rootMargin),
      ...(params.replay && { toggleActions: REPLAY_TOGGLE_ACTIONS }),
    },
  });

  // 動きを減らす設定の利用者には、カバーを出さずにフェードで表示する
  if (prefersReducedMotion()) {
    gsap.set(elements.cover, { display: 'none' });
    timeline.fromTo(
      elements.item,
      { opacity: 0 },
      { opacity: 1, duration: params.duration }
    );
    return timeline;
  }

  // パーティクルはグラデーションのカバーを使わず、canvas に描く
  if (isParticleType(params.type, settings)) {
    addParticleSequence(timeline, elements, params, settings);
    return timeline;
  }

  addWipeSequence(timeline, elements, params, settings);
  return timeline;
};
