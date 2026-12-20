// スクロールに付いてくる目次と、項目の絞り込み (text / box / wipe / control / settings)
import { ScrollTrigger } from './modules/gsap.js';

const create = (tag, className, props = {}) =>
  Object.assign(document.createElement(tag), { className, ...props });

/** 比べやすい形にそろえる (全角・大文字・クラスの接頭辞 au- の違いを無くす) */
const normalize = text =>
  text.normalize('NFKC').toLowerCase().replace(/\bau-/g, '').replace(/\s+/g, ' ').trim();

// ---------- ページの項目 ----------

/**
 * 目次の 1 項目。セクション → 見本 → 見本の中の 1 つ、の順に入れ子になる
 * 絞り込みは、いちばん内側の項目 (children が空のもの) ごとに行う
 * @typedef {{ element: HTMLElement, nodes: HTMLElement[], title: string, id: string,
 *   children: FinderNode[], name?: string, detail?: string,
 *   row?: HTMLElement, link?: HTMLElement }} FinderNode
 *   - nodes: 絞り込みで隠す要素 (settings の項目は dt と、続く dd)
 *   - name: 項目名と見出し。ここに一致するものを優先する
 *   - detail: 見本に付けているクラスと説明文
 */

/** @returns {FinderNode} */
const createNode = (element, title, children = [], nodes = [element]) => {
  // 見出しに id があれば、それを使う
  const id = element.id || element.querySelector(':scope > h3[id]')?.id;
  return { element, nodes, title, id, children };
};

/** 見本の中に並べた 1 つずつ (wipe) */
const wrappersOf = item =>
  [...item.querySelectorAll('.item-wrapper')]
    .map(wrapper => [wrapper, wrapper.querySelector('h4')?.textContent.trim()])
    .filter(([, title]) => title)
    .map(([wrapper, title]) => createNode(wrapper, title));

/** 見本 (.item)。見出しの無いものは、中に並べたものを直接の項目にする */
const itemsOf = section =>
  [...section.querySelectorAll('.item')].flatMap(item => {
    const title = item.querySelector('h3')?.textContent.trim();
    const wrappers = wrappersOf(item);
    return title ? createNode(item, title, wrappers) : wrappers;
  });

/** 設定項目 (settings)。「共通」などのまとまりごとに分ける */
const settingsOf = section =>
  [...section.querySelectorAll(':scope > ul > li')].map(group => {
    const settings = [...group.querySelectorAll('dl > dt')].map(dt => {
      const nodes = [dt];
      while (nodes.at(-1).nextElementSibling?.tagName === 'DD') {
        nodes.push(nodes.at(-1).nextElementSibling);
      }
      return createNode(dt, dt.id, [], nodes);
    });
    return createNode(group, group.firstChild.textContent.trim(), settings);
  });

/** @returns {FinderNode[]} */
const createTree = container =>
  [...container.querySelectorAll(':scope > section[id]:not(.index)')].map(section => {
    const items = section.matches('.settings') ? settingsOf(section) : itemsOf(section);
    const root = createNode(section, section.querySelector('h2').textContent.trim(), items);
    const summary = section.querySelector('h2 + p')?.textContent ?? '';

    /** id と、絞り込みで比べる文字を付ける */
    const prepare = (node, names) => {
      node.children.forEach((child, index) => {
        if (!child.id) child.id = child.element.id = `${node.id}-item${index + 1}`;
        prepare(child, [...names, child.title]);
      });
      node.name = normalize(names.join(' '));
      // 使い方と目次のセクションは、いろいろな言葉を含むので説明文では探さない
      node.detail = node.element.querySelector('.index')
        ? ''
        : normalize(`${summary} ${node.nodes.map(element => element.textContent).join(' ')}`);
    };
    prepare(root, [root.id, root.title]);
    return root;
  });

const leavesOf = node => (node.children.length ? node.children.flatMap(leavesOf) : [node]);

/**
 * 入力した言葉に一致する項目を探す (空白で区切った言葉は、すべて含むもの)
 * 見出し → 末尾の数字を除いた見出し (rotate45 → rotate) → クラス・説明文 の順に調べ、
 * 見つかった段階で止める。たとえば rotate で、回転を添えているだけの見本まで並ばないようにする
 * @param {FinderNode[]} entries
 * @param {string} query
 */
const search = (entries, query) => {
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

/** 絞り込みで隠した要素のクラス (settings の見本は hidden で開閉するので、hidden は使わない) */
const HIDDEN_CLASS = 'is-filtered-out';

/**
 * 目次と絞り込みをページに差し込む
 * @param {Object} [options]
 * @param {import('./animation.utils').AnimationUtils} [options.au]
 *   ページの見本を動かしているインスタンス (無いページでは省く)
 * @param {string} [options.label] 入力欄の見出し
 * @param {string} [options.placeholder] 入力欄に薄く出す例
 */
export const createFinder = async ({ au, label = '見本を絞り込む', placeholder = '' } = {}) => {
  const container = document.querySelector('main.container');

  // text.html#steal のように項目を指定して開いたとき、なめらかな移動の途中でアニメーションの準備が
  // 割り込むと位置がずれるので、準備が終わるまでは一度で移動させる
  if (au) document.documentElement.style.scrollBehavior = 'auto';

  const tree = createTree(container);
  const entries = tree.flatMap(leavesOf);

  // ---------- 画面の部品 ----------

  const finder = create('aside', 'finder', { ariaLabel: 'このページの目次と絞り込み' });
  const panel = create('div', 'finder-panel', { id: 'finder-panel' });
  const form = create('form', 'finder-form');
  form.setAttribute('role', 'search');
  const input = create('input', 'finder-input', {
    id: 'finder-input',
    type: 'search',
    placeholder,
    autocomplete: 'off',
    spellcheck: false,
  });
  const status = create('p', 'finder-status');
  status.setAttribute('role', 'status');
  form.append(
    create('label', 'finder-label', { htmlFor: input.id, textContent: label }),
    input,
    status
  );

  const createList = (nodes, className) => {
    const list = create('ul', className);
    nodes.forEach(node => {
      // 同じ見出しが並ぶとき (縦長と横長の見本など) は、目次では 1 つにまとめる
      const same = nodes.find(({ title, row }) => row && title === node.title);
      if (same) {
        node.row = same.row;
        node.link = same.link;
        return;
      }
      node.row = create('li', '');
      node.link = create('a', '', { href: `#${node.id}`, textContent: node.title });
      node.row.append(node.link);
      if (node.children.length) node.row.append(createList(node.children, 'finder-sub'));
      list.append(node.row);
    });
    return list;
  };

  const nav = create('nav', 'finder-nav', { ariaLabel: '目次' });
  nav.append(createList(tree, 'finder-list'));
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

  /** 画面の上からこの位置 (px) を最後に越えたものを「今見ている項目」とする (ヘッダーの少し下) */
  const CURRENT_LINE = 140;

  let currentPath = [];

  /** 目次の中だけをスクロールして、今の項目を見える位置にする (ページは動かさない) */
  const revealCurrentLink = () => {
    const link = currentPath.at(-1)?.link;
    if (!link) return;
    const view = nav.getBoundingClientRect();
    const { top, bottom } = link.getBoundingClientRect();
    if (top < view.top || bottom > view.bottom) {
      nav.scrollTop += top - view.top - view.height / 3;
    }
  };

  /** 今見ている項目を、外側から順に並べたもの */
  const findCurrentPath = nodes => {
    const passed = nodes
      .filter(({ element }) => !element.classList.contains(HIDDEN_CLASS))
      .map(node => ({ node, top: node.element.getBoundingClientRect().top }))
      .filter(({ top }) => top <= CURRENT_LINE);
    if (!passed.length) return [];

    // 横に並んだものは、目次から選んだもの、無ければ左端とする
    const last = passed.at(-1).top;
    const row = passed.filter(({ top }) => Math.abs(top - last) < 2).map(({ node }) => node);
    const current = row.find(({ id }) => `#${id}` === location.hash) ?? row[0];
    return [current, ...findCurrentPath(current.children)];
  };

  const updateCurrent = () => {
    const path = findCurrentPath(tree);
    if (path.length === currentPath.length && path.every((node, i) => node === currentPath[i])) return;

    currentPath.forEach(({ link, row }) => {
      link.removeAttribute('aria-current');
      row.classList.remove('is-current');
    });
    path.forEach(({ link, row }) => {
      link.setAttribute('aria-current', 'true');
      row.classList.add('is-current');
    });
    currentPath = path;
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

  if (au) {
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
  }

  const controllers = au
    ? [...container.querySelectorAll('*')].map(element => au.get(element)).filter(Boolean)
    : [];

  const isInView = element => {
    const { top, bottom } = element.getBoundingClientRect();
    return bottom > 0 && top < window.innerHeight;
  };

  /** 全体が画面に収まっているか (ボックスは開始位置へずれているので、包んでいる要素で測る) */
  const isFullyInView = element => {
    const { top, bottom } = (
      element.closest('.au-animation-target') ?? element
    ).getBoundingClientRect();
    return top >= 0 && bottom <= window.innerHeight;
  };

  /** 絞り込みで止めた見本 (control のボタンなどで、利用者が止めたものと区別する) */
  const pausedByFilter = new Set();

  /**
   * 隠した見本は止めておき、戻したときに発火地点を測り直す
   * (隠れている要素は位置が 0 になり、見えないまま動き終わってしまうため)
   */
  const syncAnimations = () => {
    const shown = controllers.filter(controller => {
      const isHidden = Boolean(controller.element.closest(`.${HIDDEN_CLASS}`));
      if (isHidden && !controller.paused) {
        controller.pause();
        pausedByFilter.add(controller);
      }
      return !isHidden;
    });
    shown.forEach(controller => {
      if (pausedByFilter.delete(controller)) controller.play();
    });
    ScrollTrigger.refresh();
    return shown;
  };

  /** 一致した項目と、それを含む見本・セクションだけを表示する */
  const showMatched = (node, matched) => {
    const isShown = node.children.length
      ? node.children.map(child => showMatched(child, matched)).some(Boolean)
      : matched.has(node);
    node.nodes.forEach(element => element.classList.toggle(HIDDEN_CLASS, !isShown));
    // 目次で 1 つにまとめた項目は、どれかを表示していれば出す
    if (isShown) node.row.hidden = false;
    return isShown;
  };

  let lastQuery = '';

  const applyFilter = () => {
    const query = input.value.trim();
    if (query === lastQuery) return;
    lastQuery = query;

    const found = query ? search(entries, query) : entries;
    const matched = new Set(found);
    const isShown = ({ element }) => !element.classList.contains(HIDDEN_CLASS);
    // 絞り込みをやめたときに、見ていた項目の位置へ戻る
    const anchor = query
      ? null
      : entries.find(entry => isShown(entry) && isInView(entry.element))?.element;

    const changed = entries.some(entry => isShown(entry) !== matched.has(entry));
    nav.querySelectorAll('li').forEach(row => {
      row.hidden = true;
    });
    tree.forEach(section => showMatched(section, matched));
    document.body.classList.toggle('is-filtering', Boolean(query));

    matchCount = query ? found.length : null;
    status.textContent = query ? `${found.length} 件` : '';
    empty.hidden = found.length > 0;
    empty.textContent = found.length ? '' : `「${query}」に一致する項目はありません。`;
    setOpen(finder.classList.contains('is-open'));

    if (changed) {
      if (anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'start' });
      // 結果の先頭が見えるようにする
      else if (container.getBoundingClientRect().top < 0) {
        container.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      const shown = syncAnimations();
      // 画面に出ている見本は、動き終わっていても、発火地点の少し手前でも、その場で動かす
      if (query) {
        shown
          .filter(
            ({ element, progress, scrub, paused }) =>
              !scrub &&
              !paused &&
              ((progress === 1 && isInView(element)) || (progress === 0 && isFullyInView(element)))
          )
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
};
