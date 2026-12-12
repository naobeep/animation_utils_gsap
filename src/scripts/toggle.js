// スマホ表示のメニュー開閉
const toggleIcon = document.querySelector('#nav_toggle');
const globalNav = document.querySelector('nav.global-nav');

const setOpen = open => {
  toggleIcon.classList.toggle('open', open);
  globalNav.classList.toggle('open', open);
  toggleIcon.setAttribute('aria-expanded', String(open));
};

toggleIcon?.addEventListener('click', () => {
  setOpen(!globalNav.classList.contains('open'));
});

// ページ内リンクを選んだら閉じる
globalNav?.addEventListener('click', event => {
  if (event.target.closest('a')) setOpen(false);
});
