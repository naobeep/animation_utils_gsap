// control.html: 要素ごとの操作の見本
import { AnimationUtils } from './animation.utils';

const au = new AnimationUtils({ useLoading: true });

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

const render = () => {
  panels.forEach(renderStatus);
  requestAnimationFrame(render);
};
render();
