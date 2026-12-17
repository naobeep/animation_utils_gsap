// showcase.html: 架空のサイトの見本
// 「クラスを表示」で、各要素にどのクラスを付けたかを重ねて表示する
import { AnimationUtils } from './animation.utils';

const ANIMATION_CLASSES = ['text-animation', 'box-animation', 'box-group', 'wipe'];
const selector = ANIMATION_CLASSES.map(name => `.${name}`).join(',');

// AnimationUtils が要素を包む前に、書いたクラスを控えておく
const annotations = [...document.querySelectorAll(`.cafe ${selector}`)].map(
  element => ({
    element,
    classText: [...element.classList]
      .filter(name => ANIMATION_CLASSES.includes(name) || name.startsWith('au-'))
      .join(' '),
  })
);

// カバーとローディング画面の色を、このサイトの配色に合わせる
// (?loading=bar のように、ローディング画面の種類をクエリで切り替えられる)
const au = new AnimationUtils({
  // 600px 未満では 1 列に並ぶ (showcase.css) ので、時間差や動きを au-sp: で変えている
  breakpoint: 600,
  useLoading: true,
  loadingType: new URLSearchParams(location.search).get('loading') ?? 'dots',
  backgroundColor: '#f3ede3',
  progressColor: '#2b2118',
  progressBarColor: '#3f5a3c',
  progressAccentColor: '#d49a3a',
  coverColor: '#e8dcc8',
  // ?loading=logo で出すお店のロゴ
  loadingImage: './assets/images/komorebi-logo.svg',
});

const toggle = document.querySelector('#show_classes');
const layer = document.createElement('div');
layer.className = 'cls-layer';
layer.setAttribute('aria-hidden', 'true');
document.body.append(layer);

/**
 * 位置を測る要素 (box-animation は動いている途中でもずれないよう、自動で付くラッパーで測る)
 * @param {Element} element
 */
const measureTargetOf = element =>
  element.parentElement.closest('.au-animation-target') === element.parentElement
    ? element.parentElement
    : element;

const render = () => {
  layer.replaceChildren();
  if (!document.body.classList.contains('show-classes')) return;

  const maxLeft = document.documentElement.clientWidth - 8;
  annotations.forEach(({ element, classText }) => {
    const rect = measureTargetOf(element).getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    const label = document.createElement('span');
    label.className = 'cls-label';
    label.textContent = classText;
    label.style.top = `${rect.top + window.scrollY}px`;
    layer.append(label);
    // 画面の右からはみ出さないように寄せる
    const left = Math.min(rect.left + window.scrollX, maxLeft - label.offsetWidth);
    label.style.left = `${Math.max(8, left)}px`;
  });
};

const setShown = shown => {
  document.body.classList.toggle('show-classes', shown);
  toggle.setAttribute('aria-pressed', String(shown));
  annotations.forEach(({ element }) => element.toggleAttribute('data-annotated', shown));
  render();
};

toggle.addEventListener('click', () => {
  setShown(!document.body.classList.contains('show-classes'));
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(render, 150);
});

await au.ready;
toggle.disabled = false;
render();
