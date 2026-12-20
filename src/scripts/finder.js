// リファレンスページ (text / box): スクロールに付いてくる目次と、見本の絞り込み
import { au } from './main.js';
import { ScrollTrigger } from './modules/gsap.js';

const container = document.querySelector('main.container');

// text.html#steal のように項目を指定して開いたとき、なめらかな移動の途中でアニメーションの準備が
// 割り込むと位置がずれるので、準備が終わるまでは一度で移動させる
document.documentElement.style.scrollBehavior = 'auto';

const create = (tag, className, props = {}) =>
  Object.assign(document.createElement(tag), { className, ...props });

// ---------- 見本の一覧 ----------

/** 比べやすい形にそろえる (全角・大文字・クラスの接頭辞 au- の違いを無くす) */
const normalize = text =>
  text.normalize('NFKC').toLowerCase().replace(/\bau-/g, '').replace(/\s+/g, ' ').trim();

/**
 * 絞り込みの単位。見本 (.item) 1 つずつと、見本の無いセクションは全体で 1 つ
 * - name: 項目名と見出し。ここに一致するものを優先する
 * - detail: 見本に付けているクラスと説明文
 */
const createEntry = (section, element) => {
  const title = element.querySelector('h3')?.textContent.trim() ?? '';
  return {
    element,
    title,
    name: normalize(
      [section.id, section.querySelector('h2').textContent, element === section ? '' : title].join(' ')
    ),
    // 使い方と目次のセクションは、いろいろな言葉を含むので説明文では探さない
    detail: element.querySelector('.index')
      ? ''
      : normalize(`${section.querySelector('h2 + p')?.textContent ?? ''} ${element.textContent}`),
  };
};

const sections = [...container.querySelectorAll(':scope > section[id]')].map(element => {
  const items = [...element.querySelectorAll('.item')];
  return {
    element,
    items: items.map((item, index) => {
      // 目次から飛べるように id を付ける (見出しに id があれば、それを使う)
      const heading = item.querySelector('h3[id]');
      if (!heading && !item.id) item.id = `${element.id}-item${index + 1}`;
      return { ...createEntry(element, item), id: heading?.id ?? item.id };
    }),
    // 見本の無いセクションは、全体を 1 つの見本として扱う
    whole: items.length ? null : createEntry(element, element),
  };
});
const entries = sections.flatMap(({ items, whole }) => (whole ? [whole] : items));

/**
 * 入力した言葉に一致する見本を探す (空白で区切った言葉は、すべて含むもの)
 * 見出し → 末尾の数字を除いた見出し (rotate45 → rotate) → クラス・説明文 の順に調べ、
 * 見つかった段階で止める。たとえば rotate で、回転を添えているだけの見本まで並ばないようにする
 */
const search = query => {
  const words = normalize(query).replace(/^\./, '').split(' ');
  const stems = words.map(word => word.replace(/(?<=[a-z])-?[\d.]+$/, ''));
  const find = (key, terms) =>
    entries.filter(entry => terms.every(term => entry[key].includes(term)));

  return (
    [
      ['name', words],
      ['name', stems],
      ['detail', words],
      ['detail', stems],
    ]
      .map(([key, terms]) => find(key, terms))
      .find(found => found.length) ?? []
  );
};

// ---------- 画面の部品 ----------

const finder = create('aside', 'finder', { ariaLabel: 'このページの目次と絞り込み' });
const panel = create('div', 'finder-panel', { id: 'finder-panel' });
const form = create('form', 'finder-form');
form.setAttribute('role', 'search');
const label = create('label', 'finder-label', { htmlFor: 'finder-input', textContent: '見本を絞り込む' });
const input = create('input', 'finder-input', {
  id: 'finder-input',
  type: 'search',
  placeholder: '例：rotate、回転',
  autocomplete: 'off',
  spellcheck: false,
});
const status = create('p', 'finder-status');
status.setAttribute('role', 'status');
form.append(label, input, status);

const nav = create('nav', 'finder-nav', { ariaLabel: '目次' });
const list = create('ul', 'finder-list');
const createLink = (id, text) => create('a', '', { href: `#${id}`, textContent: text });

sections.forEach(section => {
  const row = create('li', '');
  const link = createLink(section.element.id, section.element.querySelector('h2').textContent);
  row.append(link);
  section.row = row;
  section.link = link;
  if (section.items.length) {
    const subList = create('ul', 'finder-sub');
    section.items.forEach(item => {
      item.row = create('li', '');
      item.link = createLink(item.id, item.title);
      item.row.append(item.link);
      subList.append(item.row);
    });
    row.append(subList);
  }
  list.append(row);
});
nav.append(list);
panel.append(form, nav);

// 狭い画面で、目次を開閉するボタン
const toggle = create('button', 'finder-toggle', { type: 'button', textContent: '目次・絞り込み' });
toggle.setAttribute('aria-expanded', 'false');
toggle.setAttribute('aria-controls', panel.id);
finder.append(toggle, panel);

const empty = create('p', 'finder-empty', { hidden: true });
container.prepend(finder, empty);
document.body.classList.add('has-finder');

// ---------- 開閉 (狭い画面) ----------

let matchCount = null;

const setOpen = open => {
  finder.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open) toggle.textContent = '閉じる';
  else toggle.textContent = matchCount === null ? '目次・絞り込み' : `絞り込み中（${matchCount}件）`;
  if (open) revealCurrentLink();
};

toggle.addEventListener('click', () => setOpen(!finder.classList.contains('is-open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setOpen(false);
});
finder.addEventListener('keydown', event => {
  // 入力があるときの Esc は、入力を消すだけにする (ブラウザの動き)
  if (event.key !== 'Escape' || input.value || !finder.classList.contains('is-open')) return;
  setOpen(false);
  toggle.focus();
});

// ---------- 今見ている項目 ----------

let currentLinks = [];

/** 目次の中だけをスクロールして、今の項目を見える位置にする (ページは動かさない) */
const revealCurrentLink = () => {
  const link = currentLinks.at(-1);
  if (!link) return;
  const view = nav.getBoundingClientRect();
  const { top, bottom } = link.getBoundingClientRect();
  if (top < view.top || bottom > view.bottom) {
    nav.scrollTop += top - view.top - view.height / 3;
  }
};

const updateCurrent = () => {
  // 画面の上から 1/3 の線を、最後に越えたものを「今見ている項目」とする
  const line = window.innerHeight / 3;
  const lastPassed = targets =>
    targets.findLast(({ element }) => !element.hidden && element.getBoundingClientRect().top <= line);

  const section = lastPassed(sections);
  const links = section
    ? [section.link, lastPassed(section.items)?.link].filter(Boolean)
    : [];
  if (links.length === currentLinks.length && links.every((link, i) => link === currentLinks[i])) return;

  currentLinks.forEach(link => link.removeAttribute('aria-current'));
  links.forEach(link => link.setAttribute('aria-current', 'true'));
  sections.forEach(({ row }) => row.classList.toggle('is-current', row === section?.row));
  currentLinks = links;
  revealCurrentLink();
};

let frame = 0;
const requestUpdate = () => {
  frame ||= requestAnimationFrame(() => {
    frame = 0;
    updateCurrent();
  });
};
window.addEventListener('scroll', requestUpdate, { passive: true });
window.addEventListener('resize', requestUpdate);
updateCurrent();

// ---------- 絞り込み ----------

await au.ready;

// 準備でページの長さが変わることがあるので、測り直してから、指定の項目へ移動し直す
// (再読み込みや「戻る」では、ブラウザが元の位置に戻すので何もしない)
if (location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
  ScrollTrigger.refresh();
  document
    .getElementById(decodeURIComponent(location.hash.slice(1)))
    ?.scrollIntoView({ behavior: 'instant', block: 'start' });
}
document.documentElement.style.scrollBehavior = '';

const controllers = [...container.querySelectorAll('*')]
  .map(element => au.get(element))
  .filter(Boolean);

const isInView = element => {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/**
 * 隠した見本は止めておき、戻したときに発火地点を測り直す
 * (隠れている要素は位置が 0 になり、見えないまま動き終わってしまうため)
 */
const syncAnimations = () => {
  const shown = controllers.filter(controller => {
    const isHidden = Boolean(controller.element.closest('[hidden]'));
    if (isHidden) controller.pause();
    return !isHidden;
  });
  shown.forEach(controller => controller.play());
  ScrollTrigger.refresh();
  return shown;
};

let lastQuery = '';

const applyFilter = () => {
  const query = input.value.trim();
  if (query === lastQuery) return;
  lastQuery = query;

  const found = query ? search(query) : entries;
  const matched = new Set(found);
  // 絞り込みをやめたときに、見ていた見本の位置へ戻る
  const anchor = query
    ? null
    : entries.find(({ element }) => !element.hidden && isInView(element))?.element;

  const changed = entries.some(entry => entry.element.hidden === matched.has(entry));
  sections.forEach(section => {
    section.items.forEach(item => {
      item.element.hidden = !matched.has(item);
      item.row.hidden = item.element.hidden;
    });
    section.element.hidden = !(section.whole ? [section.whole] : section.items).some(entry =>
      matched.has(entry)
    );
    section.row.hidden = section.element.hidden;
  });
  document.body.classList.toggle('is-filtering', Boolean(query));

  matchCount = query ? found.length : null;
  status.textContent = query ? `${found.length} 件` : '';
  empty.hidden = found.length > 0;
  empty.textContent = found.length ? '' : `「${query}」に一致する見本はありません。`;
  setOpen(finder.classList.contains('is-open'));

  if (changed) {
    if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'start' });
    // 結果の先頭が見えるようにする
    else if (container.getBoundingClientRect().top < 0) {
      container.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    const shown = syncAnimations();
    // すでに動き終わっている見本は、画面に出ているものだけもう一度動かす
    if (query) {
      shown
        .filter(({ element, progress, scrub }) => progress === 1 && !scrub && isInView(element))
        .forEach(controller => controller.restart());
    }
  }
  updateCurrent();
};

let timer = 0;
input.addEventListener('input', event => {
  // 日本語の変換中は、確定するまで待つ
  if (event.isComposing) return;
  clearTimeout(timer);
  timer = setTimeout(applyFilter, 150);
});
input.addEventListener('compositionend', applyFilter);
form.addEventListener('submit', event => {
  event.preventDefault();
  applyFilter();
  setOpen(false);
});
// 準備が終わる前に入力されていたら、ここで絞り込む
applyFilter();
