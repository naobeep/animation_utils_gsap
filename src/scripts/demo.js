// リファレンスページ: 各見本 (.item) の下に、その見本に付けているクラスを表示する
// AnimationUtils が要素を包んだり分割したりする前のクラスを読むため、main.js の最初に読み込む

const ANIMATION_CLASSES = ['text-animation', 'box-animation', 'box-group', 'wipe'];
// 見た目を整えるためだけのクラス (表示しない)
const LAYOUT_CLASSES = ['large-text', 'box', 'box-right', 'circle', 'content', 'center', 'wipe-photo', 'group-demo'];

const selector = ANIMATION_CLASSES.map(name => `.${name}`).join(',');

/** 見本に付けているクラス (見た目用のクラスを除く) */
const classTextOf = element =>
  [...element.classList].filter(name => !LAYOUT_CLASSES.includes(name)).join(' ');

/** クラス表示を差し込む位置 (並べるための .flex に入っていればその後ろ) */
const anchorOf = element =>
  element.parentElement.matches('.flex') ? element.parentElement : element;

document.querySelectorAll('.item').forEach(item => {
  // 書き方をコードで載せている見本は省く
  if (item.querySelector('pre')) return;

  const targets = [...item.querySelectorAll(selector)].filter(
    // 他の見本の中に入れ子になっているものは、外側の見本にまとめる
    element => !element.parentElement.closest(selector)
  );

  const lastLabelOf = new Map();
  targets.forEach(element => {
    const label = document.createElement('code');
    label.className = 'demo-class';
    label.textContent = `class="${classTextOf(element)}"`;
    const anchor = anchorOf(element);
    (lastLabelOf.get(anchor) ?? anchor).after(label);
    lastLabelOf.set(anchor, label);
  });
});
