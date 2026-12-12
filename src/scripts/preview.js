// preview.html: settings.html の見本 1 つ分 (iframe の中身)
// 親ページからは window.preview.control('restart') のように操作する
import { AnimationUtils } from './animation.utils';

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

document.querySelectorAll('[data-kind]').forEach(element => {
  if (element.dataset.kind !== kind) element.remove();
});
const target = document.querySelector('[data-kind]');
target.classList.add(...utilities);

const au = new AnimationUtils({ ...parseSettings(), useLoading: false });

window.preview = {
  ready: au.ready,
  /** @param {'pause'|'play'|'restart'} action */
  control: action => au.get(target)?.[action](),
  /** アニメーションの進み具合 (0〜1)。設定前は 0 */
  progress: () => au.get(target)?.progress ?? 0,
};
