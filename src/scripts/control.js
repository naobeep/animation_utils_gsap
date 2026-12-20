// control.html: 要素ごとの操作の見本
import { AnimationUtils } from './animation.utils';
import { createFinder } from './finder.js';

const au = new AnimationUtils({ useLoading: true });
createFinder({ au, placeholder: '例：pause、scrub' });

const panels = [...document.querySelectorAll('.controls')];

/** パネルの状態表示を更新する */
const renderStatus = panel => {
  const controller = au.get(panel.dataset.target);
  panel.querySelector('.status').textContent = controller
    ? `paused: ${controller.paused} / playing: ${controller.playing} / progress: ${controller.progress.toFixed(2)}`
    : 'destroyed';
};

await au.ready;

panels.forEach(panel => {
  panel.querySelectorAll('button').forEach(button => {
    button.disabled = false;
  });

  panel.addEventListener('click', event => {
    const action = event.target.closest('button')?.dataset.action;
    if (!action) return;
    au.get(panel.dataset.target)?.[action]();
  });
});

// sample のレコードプレーヤー: playing でイコライザーを動かし、progress をバーに映す
const player = document.querySelector('#player');
const barFill = document.querySelector('#player-bar-fill');

const renderPlayer = () => {
  const disc = au.get('#player-disc');
  player.classList.toggle('is-playing', Boolean(disc?.playing));
  barFill.style.transform = `scaleX(${disc?.progress ?? 0})`;
};

const render = () => {
  panels.forEach(renderStatus);
  if (player) renderPlayer();
  requestAnimationFrame(render);
};
render();
