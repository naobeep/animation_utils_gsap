// index.html: 見本の切り替え・再生し直し・コピーと、クラスの組み合わせを試す見本
import { au } from './main.js';

/**
 * ボタンを作る
 * (JavaScript が動かないときに押せないボタンを残さないよう、HTML には書かずにここで作る)
 * @param {string} className
 * @param {string} label
 * @param {(button: HTMLButtonElement) => void} onClick
 * @returns {HTMLButtonElement}
 */
const createButton = (className, label, onClick) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.addEventListener('click', () => onClick(button));
  return button;
};

/* ---------- コードのコピー ---------- */

const COPY_LABEL = 'コピー';
const copyTimers = new WeakMap();

/**
 * クリップボードに写し、結果をボタンに表示する
 * @param {HTMLButtonElement} button
 * @param {string} text
 */
const copyText = async (button, text) => {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'コピーしました';
  } catch {
    button.textContent = 'コピーできませんでした';
  }
  clearTimeout(copyTimers.get(button));
  copyTimers.set(
    button,
    setTimeout(() => {
      button.textContent = COPY_LABEL;
    }, 2000)
  );
};

document.querySelectorAll('main pre').forEach(pre => {
  const box = document.createElement('div');
  box.className = 'code-box';
  pre.before(box);
  const button = createButton('copy-button', COPY_LABEL, self =>
    copyText(self, pre.textContent.trim())
  );
  button.setAttribute('aria-live', 'polite');
  box.append(pre, button);
});

/* ---------- 試す: クラスを選ぶと、動きとコードが変わる ---------- */

const form = document.querySelector('#builder');
const frame = document.querySelector('#builder_frame');
const code = document.querySelector('#builder_code');

/** 種類ごとの基本クラスと、コードに書く要素 */
const KINDS = {
  text: cls => `<h2 class="text-animation${cls}">\n  Animation Utils\n</h2>`,
  box: cls => `<div class="box-animation${cls}">\n  box\n</div>`,
  wipe: cls => `<div class="wipe${cls}">\n  <img src="photo.jpg" alt="…">\n</div>`,
};

/** 選んだ内容をコードに反映する */
const renderBuilder = () => {
  const kind = form.elements.kind.value;
  // 選んだ種類で使わない項目は隠す
  form.querySelectorAll('fieldset[data-for]').forEach(fieldset => {
    const unused = !fieldset.dataset.for.split(' ').includes(kind);
    fieldset.hidden = unused;
    fieldset.disabled = unused;
  });
  const utilities = [...form.querySelectorAll('fieldset[data-for]:enabled input:checked')]
    .map(input => input.value)
    .filter(Boolean);
  code.textContent = KINDS[kind](utilities.map(name => ` ${name}`).join(''));
  return { kind, utilities };
};

/** 選んだ内容を、見本で最初から再生する */
const playBuilder = () => {
  const { kind, utilities } = renderBuilder();
  const query = new URLSearchParams({ kind, cls: utilities.join(' ') });
  // src を書き換えると「戻る」の履歴が増えるので、置き換える
  frame.contentWindow.location.replace(
    new URL(`./preview.html?${query}`, location.href)
  );
};

renderBuilder();
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('change', playBuilder);
document.querySelector('#builder_replay').addEventListener('click', playBuilder);

// 画面に入ってから読み込む (見る前に動き終わらないように)
new IntersectionObserver(
  (entries, observer) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    playBuilder();
  },
  { threshold: 0.4 }
).observe(frame);

/* ここから下は、アニメーションの設定が終わってから */
await au.ready;

/* ---------- ヒーロー: 写真の開き方を切り替える ---------- */

const photos = [...document.querySelectorAll('.top-photo')];
const photoTabs = [...document.querySelectorAll('[data-photo]')];
const photoCode = document.querySelector('#hero_class');

const isCurrent = photo => photo.classList.contains('is-current');

// 重ねて隠してある写真は、選ばれるまで動かさない
photos.filter(photo => !isCurrent(photo)).forEach(photo => au.get(photo)?.pause());

/** @param {string} name 見せる写真 (= ユーティリティの名前) */
const showPhoto = name => {
  const current = photos.find(isCurrent);
  const next = photos.find(photo => photo.dataset.name === name);
  if (next !== current) {
    // 今の写真を下に残し、粒が吹き抜ける間に入れ替わったように見せる
    photos.forEach(photo => {
      photo.classList.toggle('is-under', photo === current);
      photo.classList.toggle('is-current', photo === next);
    });
    photoTabs.forEach(tab =>
      tab.setAttribute('aria-pressed', String(tab.dataset.photo === name))
    );
    photoCode.textContent = `"wipe au-${name}"`;
  }
  au.get(next)?.restart();
};

photoTabs.forEach(tab => {
  tab.disabled = false;
  tab.addEventListener('click', () => showPhoto(tab.dataset.photo));
});

/* ---------- 用例: もう一度再生 ---------- */

document.querySelectorAll('.scene .stage-frame').forEach(stageFrame => {
  stageFrame.prepend(
    createButton('replay-button', '↻ もう一度再生', () => {
      stageFrame
        .querySelectorAll('.text-animation, .box-animation, .box-group, .wipe')
        .forEach(element => au.get(element)?.restart());
    })
  );
});
