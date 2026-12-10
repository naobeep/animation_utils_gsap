import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * wipe が作る GSAP タイムラインの中身を記録し、書き換えで動きが変わらないことを確かめる
 */

let ScrollTrigger;

const loadAnimationUtils = async () => {
  vi.resetModules();
  ({ ScrollTrigger } = await import('gsap/ScrollTrigger.js'));
  return (await import('../src/scripts/animation.utils')).AnimationUtils;
};

const describeTimeline = trigger => {
  const timeline = trigger.animation;
  return {
    wipe: trigger.trigger.className,
    start: trigger.vars.start,
    delay: timeline.delay(),
    tweens: timeline.getChildren().map(tween => ({
      target: tween.targets()[0].className,
      startTime: tween.startTime(),
      duration: tween.duration(),
      vars: Object.fromEntries(
        Object.entries(tween.vars).filter(([key]) =>
          ['background', 'scale', 'opacity', 'display', 'ease'].includes(key)
        )
      ),
    })),
  };
};

const wipeClassLists = [
  'wipe',
  'wipe au-stripe',
  'wipe au-stripe3',
  'wipe au-stripe au-45deg',
  'wipe au-180deg',
  'wipe au-windmill',
  'wipe au-windmill4 au-90deg',
  'wipe au-ripple',
  'wipe au-ripple3',
  'wipe au-delay1 au-duration2',
  'wipe au-delay.5 au-duration',
  'wipe au-root-margin50',
  'wipe au-stripe2 au-windmill3',
];

const run = async settings => {
  document.body.innerHTML = wipeClassLists
    .map(classes => `<div class="${classes}"><img src="x.jpg"></div>`)
    .join('');
  const AnimationUtils = await loadAnimationUtils();
  const instance = new AnimationUtils({ useLoading: false, ...settings });
  instance.triggerAnimations();
  const result = ScrollTrigger.getAll().map(describeTimeline);
  instance.destroy();
  return result;
};

describe('wipe のタイムライン', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.className = '';
    globalThis.__reducedMotion = false;
  });

  it('既定の設定', async () => {
    expect(await run({})).toMatchSnapshot();
  });

  it('設定を変えた場合', async () => {
    expect(
      await run({
        coverColor: '#123456',
        duration: 1,
        delay: 0.2,
        initialScale: 1.5,
        angle: 30,
        lines: 4,
        division: 2,
        rings: 2,
        rootMargin: 60,
      })
    ).toMatchSnapshot();
  });

  it('replay を付けたワイプだけ、戻ったら最初の状態に戻して再生し直す', async () => {
    document.body.innerHTML =
      '<div class="wipe au-replay"><img src="x.jpg"></div><div class="wipe"><img src="x.jpg"></div>';
    const AnimationUtils = await loadAnimationUtils();
    const instance = new AnimationUtils({ useLoading: false });
    instance.triggerAnimations();

    const [replay, normal] = ScrollTrigger.getAll();
    expect(replay.vars.toggleActions).toBe('play none none reset');
    expect(normal.vars.toggleActions).not.toBe('play none none reset');
    instance.destroy();
  });

  it('動きを減らす設定', async () => {
    globalThis.__reducedMotion = true;
    expect(await run({})).toMatchSnapshot();
  });
});
