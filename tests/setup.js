// jsdom には matchMedia が無いため補う(ScrollTrigger と prefers-reduced-motion の判定で使う)
// テストごとに matches を切り替えられるよう、globalThis.__reducedMotion を参照する
window.matchMedia = query => ({
  matches:
    query === '(prefers-reduced-motion: reduce)' &&
    Boolean(globalThis.__reducedMotion),
  media: query,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
});
