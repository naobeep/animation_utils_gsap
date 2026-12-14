// jsdom には matchMedia が無いため補う(ScrollTrigger と prefers-reduced-motion の判定で使う)
// テストごとに matches を切り替えられるよう、globalThis.__reducedMotion を参照する
// 画面幅 (min-width) は window.innerWidth と比べる
window.matchMedia = query => ({
  matches: query.includes('min-width')
    ? window.innerWidth >= parseInt(query.match(/min-width: (\d+)px/)[1], 10)
    : query === '(prefers-reduced-motion: reduce)' &&
      Boolean(globalThis.__reducedMotion),
  media: query,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
});
