// preview.html: settings.html の見本 1 つ分 (iframe の中身)
// ?kind=box|text|wipe|scene|loader&cls=ユーティリティ&settings=JSON&scroll=1
// 親ページからは window.preview.control('restart') のように操作する
import { AnimationUtils } from './animation.utils';
import { defaultSettings } from './modules/settings';

const params = new URLSearchParams(location.search);
const kind = params.get('kind') ?? 'box';
const utilities = (params.get('cls') ?? '').split(/\s+/).filter(Boolean);

/** @returns {Object} */
const parseSettings = () => {
  try {
    return JSON.parse(params.get('settings') ?? '{}');
  } catch {
    return {};
  }
};
const settings = parseSettings();

document.querySelectorAll('[data-kind]').forEach(element => {
  if (element.dataset.kind !== kind) element.remove();
});
const target = document.querySelector('[data-kind]');
target.classList.add(...utilities);

// scroll: 見本を画面の下に置き、スクロールして確かめる
if (params.get('scroll')) {
  document.documentElement.classList.add('is-scroll');
  const hint = Object.assign(document.createElement('p'), {
    className: 'scroll-hint',
    textContent: '↓ 見本の中をスクロールしてください',
  });
  document.body.append(hint);
}

// ローディング画面は見本の中で擬似的に出すので、ライブラリには出させない
const au = new AnimationUtils({ ...settings, useLoading: false });

/** ローディング画面の見本で、読み込みにかかったことにする時間 (ms) */
const LOADING_MS = 2500;

/**
 * ローディング画面の見本
 * Pace と同じ DOM とクラスを使い、読み込みの進み具合 (data-progress) を擬似的に進める
 * @param {boolean} useLoading
 */
const createLoadingDemo = useLoading => {
  const body = document.body;
  const pace = document.createElement('div');
  pace.innerHTML =
    '<div class="pace-progress"><div class="pace-progress-inner"></div></div><div class="pace-activity"></div>';
  const progressElement = pace.firstElementChild;
  body.prepend(pace);

  let elapsed = 0;
  let paused = false;
  let lastTime = null;
  let frame = null;

  const render = () => {
    const percent = Math.min(100, Math.floor((elapsed / LOADING_MS) * 100));
    progressElement.dataset.progressText = `${percent}%`;
    progressElement.dataset.progress = String(Math.min(99, percent)).padStart(2, '0');
  };

  const finish = () => {
    pace.className = 'pace pace-inactive';
    body.classList.replace('pace-running', 'pace-done');
  };

  const tick = time => {
    if (!paused && lastTime !== null) elapsed += time - lastTime;
    lastTime = time;
    render();
    if (elapsed >= LOADING_MS) {
      finish();
      frame = null;
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (!useLoading) return;
    cancelAnimationFrame(frame);
    elapsed = 0;
    lastTime = null;
    // フェードインし直せるよう、フェードイン後に付くクラスも外す
    body.classList.remove('pace-done', 'au-loaded');
    body.classList.add('pace-running');
    pace.className = 'pace pace-active';
    frame = requestAnimationFrame(tick);
  };

  const setPaused = value => {
    paused = value;
    document.documentElement.classList.toggle('is-paused', value);
  };

  start();
  return {
    control: action => {
      if (action === 'restart') {
        setPaused(false);
        start();
      } else {
        setPaused(action === 'pause');
      }
    },
    progress: () => (useLoading ? Math.min(1, elapsed / LOADING_MS) : 1),
  };
};

/**
 * 見本のアニメーションが終わるところまでのスクロール量
 * - scrub (rootMargin が数値のとき): 発火地点から scrubEnd だけ進んだところまで
 * - それ以外: 見本が画面の上端に来るまで (rootMargin が 0 でも発火する)
 */
const scrollDistance = () => {
  const { rootMargin, scrubEnd } = { ...defaultSettings, ...settings };
  const top = target.getBoundingClientRect().top + scrollY;
  const margin = 40;
  if (
    utilities.includes('au-scrub') &&
    typeof scrubEnd === 'number' &&
    typeof rootMargin === 'number'
  ) {
    return top - innerHeight * (rootMargin / 100) + scrubEnd + margin;
  }
  return top + margin;
};

/**
 * 見本のアニメーションが終わるところまで、ゆっくりスクロールする
 * @param {number} ms かける時間
 */
const autoScroll = ms =>
  new Promise(resolve => {
    const distance = Math.min(
      scrollDistance(),
      document.documentElement.scrollHeight - innerHeight
    );
    const startTime = performance.now();
    const step = time => {
      const t = Math.min(1, (time - startTime) / ms);
      scrollTo({ top: distance * t, behavior: 'instant' });
      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });

const loadingDemo = kind === 'loader' ? createLoadingDemo(settings.useLoading ?? false) : null;

window.preview = {
  ready: au.ready,
  /** @param {'pause'|'play'|'restart'} action */
  control: action =>
    loadingDemo ? loadingDemo.control(action) : au.get(target)?.[action](),
  /** アニメーションの進み具合 (0〜1)。設定前は 0 */
  progress: () => (loadingDemo ? loadingDemo.progress() : au.get(target)?.progress ?? 0),
  autoScroll,
};
