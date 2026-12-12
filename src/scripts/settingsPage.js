// settings.html: 設定項目ごとの動作見本
//
// 見本のある項目 (dt[data-setting]) をクリックするとアコーディオンが開き、
// 既定値 (左) と変更後の値 (右) の見本を並べて表示する。
// 見本は preview.html を iframe で読み込む (設定はインスタンスごとにページ全体にかかるため)。
import { Back, Elastic } from 'gsap';
import { SlowMo } from 'gsap/EasePack.js';
import { defaultSettings } from './modules/settings';
import { createEaseGraph, easeRange } from './easeGraph';

/**
 * @typedef {{ label?: string, min: number, max: number, step: number,
 *   value: number, unit?: string }} PreviewParam
 *   スライダー 1 本分 (value は変更後の値の初期値)
 * @typedef {{ kind: 'box'|'text'|'wipe', cls: string, params: PreviewParam[],
 *   note?: string, ease?: (value: any) => (t: number) => number }} Preview
 *   見本の定義
 *   - kind: 見本の種類 (preview.html の data-kind)
 *   - cls: 見本に付けるユーティリティ
 *   - params: 値を変えるスライダー。2 本以上なら設定値は配列になる
 *   - note: 見本の補足
 *   - ease: 設定値からイージングを作る (あればグラフを表示する)
 */

/** @type {Object<string, Preview>} */
const PREVIEWS = {
  duration: {
    kind: 'box',
    cls: 'au-move-x',
    params: [{ min: 0.1, max: 3, step: 0.1, value: 2, unit: '秒' }],
    note: 'box-animation au-move-x の見本です。',
  },
  delay: {
    kind: 'wipe',
    cls: '',
    params: [{ min: 0, max: 3, step: 0.1, value: 1, unit: '秒' }],
    note: 'wipe の見本です。発火してからカバーが動き出すまでの時間が変わります。',
  },
  backConfig: {
    kind: 'box',
    cls: 'au-move-x au-back au-duration3',
    params: [{ label: '揺り戻しの大きさ', min: 0, max: 10, step: 0.5, value: 1 }],
    note: 'box-animation au-move-x au-back au-duration3 の見本です。グラフが「終わり」の線を越えた分だけ行き過ぎてから戻ります。',
    ease: overshoot => Back.easeOut.config(overshoot),
  },
  elasticConfig: {
    kind: 'box',
    cls: 'au-move-x au-elastic au-duration3',
    params: [
      { label: '振幅', min: 1, max: 3, step: 0.1, value: 2 },
      { label: '周期', min: 0.05, max: 1, step: 0.05, value: 0.6 },
    ],
    note: 'box-animation au-move-x au-elastic au-duration3 の見本です。振幅が大きいほど大きく揺れ、周期が小さいほど細かく揺れます。',
    ease: ([amplitude, period]) => Elastic.easeOut.config(amplitude, period),
  },
  slowMoConfig: {
    kind: 'box',
    cls: 'au-move-x au-slowMo au-duration3',
    params: [
      { label: '減速度', min: 0, max: 1, step: 0.05, value: 0.3 },
      { label: '変化の大きさ', min: 0, max: 2, step: 0.05, value: 1.2 },
    ],
    note: 'box-animation au-move-x au-slowMo au-duration3 の見本です。途中でゆっくりになり、前後は速く動きます。',
    ease: ([linearRatio, power]) => SlowMo.ease.config(linearRatio, power, false),
  },
};

/** 操作ボタン (AnimationController のメソッド名) */
const ACTIONS = ['pause', 'play', 'restart'];

/** 値の変更から見本を読み込み直すまでの待ち時間 (ms) */
const RELOAD_DELAY_MS = 300;

/**
 * 要素を作る
 * @param {string} tag
 * @param {Object} [props] プロパティ (className, textContent など)
 * @param {Array<Node|string>} [children]
 * @returns {HTMLElement}
 */
const h = (tag, props = {}, children = []) => {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
};

/**
 * 見本ページの URL
 * @param {Preview} preview
 * @param {Object} settings
 */
const previewUrl = ({ kind, cls }, settings) =>
  `./preview.html?${new URLSearchParams({
    kind,
    cls,
    settings: JSON.stringify(settings),
  })}`;

/** 設定値をコードの書き方で表す */
const formatValue = value =>
  Array.isArray(value) ? `[${value.join(', ')}]` : String(value);

/** 設定を書いたコード */
const codeOf = (key, value) =>
  `new AnimationUtils({ ${key}: ${formatValue(value)} });`;

/**
 * 見本 1 つ分 (見出し・グラフ・iframe・操作ボタン)
 * @param {string} title iframe の title
 * @param {boolean} withGraph イージングのグラフを付けるか
 */
const createPane = (title, withGraph) => {
  const label = h('figcaption');
  const frame = h('iframe', { title, loading: 'lazy' });
  const graph = withGraph ? createEaseGraph() : null;
  const buttons = ACTIONS.map(action =>
    h('button', { type: 'button', textContent: `${action}()`, value: action })
  );
  const controls = h('div', { className: 'controls' }, buttons);
  controls.addEventListener('click', event => {
    const action = event.target.closest('button')?.value;
    if (action) frame.contentWindow?.preview?.control(action);
  });
  const body = h('div', { className: 'preview-body' }, [
    ...(graph ? [graph.element] : []),
    frame,
  ]);
  const pane = h('figure', { className: 'preview-pane' }, [label, body, controls]);
  return { pane, label, frame, graph };
};

/**
 * スライダーで値を変える入力欄
 * @param {string} key 設定項目名
 * @param {PreviewParam[]} params
 * @param {() => void} onInput
 * @returns {{ element: HTMLElement, getValue: () => number|number[] }}
 */
const createInputs = (key, params, onInput) => {
  const rows = params.map(param => {
    const output = h('output');
    const input = h('input', {
      type: 'range',
      min: param.min,
      max: param.max,
      step: param.step,
      value: param.value,
    });
    const render = () => {
      output.textContent = `${input.value}${param.unit ?? ''}`;
    };
    input.addEventListener('input', () => {
      render();
      onInput();
    });
    render();
    const name = param.label ? `${key} ${param.label}: ` : `${key}: `;
    return { input, element: h('label', { className: 'preview-input' }, [name, input, output]) };
  });
  return {
    element: h('div', { className: 'preview-inputs' }, rows.map(row => row.element)),
    getValue: () => {
      const values = rows.map(({ input }) => Number(input.value));
      return values.length === 1 ? values[0] : values;
    },
  };
};

/**
 * 項目の見本を作る (初めて開いたときに一度だけ呼ぶ)
 * @param {string} key 設定項目名
 * @param {HTMLElement} container 見本を入れる要素
 */
const buildPreview = (key, container) => {
  const preview = PREVIEWS[key];
  const defaultValue = defaultSettings[key];
  const withGraph = Boolean(preview.ease);

  const before = createPane(`${key} の既定値の見本`, withGraph);
  const after = createPane(`${key} を変更した見本`, withGraph);
  before.label.textContent = `既定値 ${key}: ${formatValue(defaultValue)}`;
  before.frame.src = previewUrl(preview, {});

  const code = h('code');
  const copy = h('button', { type: 'button', className: 'copy', textContent: 'コピー' });
  const replayBoth = h('button', { type: 'button', textContent: '両方を最初から' });

  let reloadTimer = null;
  const update = ({ reload }) => {
    const value = inputs.getValue();
    after.label.textContent = `変更後 ${key}: ${formatValue(value)}`;
    code.textContent = codeOf(key, value);
    if (withGraph) {
      // 左右で縦軸をそろえて、形の違いを比べやすくする
      const eases = [preview.ease(defaultValue), preview.ease(value)];
      const range = easeRange(eases);
      before.graph.draw(eases[0], range);
      after.graph.draw(eases[1], range);
    }
    clearTimeout(reloadTimer);
    if (reload) {
      reloadTimer = setTimeout(() => {
        after.frame.src = previewUrl(preview, { [key]: value });
      }, RELOAD_DELAY_MS);
    }
  };
  const inputs = createInputs(key, preview.params, () => update({ reload: true }));

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'コピーしました';
    } catch {
      copy.textContent = 'コピーできませんでした';
    }
    setTimeout(() => {
      copy.textContent = 'コピー';
    }, 1500);
  });

  replayBoth.addEventListener('click', () => {
    [before, after].forEach(({ frame }) =>
      frame.contentWindow?.preview?.control('restart')
    );
  });

  container.append(
    inputs.element,
    preview.note ? h('p', { className: 'preview-note', textContent: preview.note }) : '',
    h('div', { className: 'preview-panes' }, [before.pane, after.pane]),
    h('div', { className: 'preview-footer' }, [
      replayBoth,
      h('pre', {}, [code]),
      copy,
    ])
  );
  update({ reload: false });
  after.frame.src = previewUrl(preview, { [key]: inputs.getValue() });

  // グラフの点を、見本のアニメーションの進み具合に合わせて動かす (開いている間だけ)
  if (withGraph) {
    const tick = () => {
      if (!container.hidden) {
        [before, after].forEach(({ frame, graph }) =>
          graph.setProgress(frame.contentWindow?.preview?.progress?.() ?? 0)
        );
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
};

/** 見本のある項目をアコーディオンにする */
const toggles = [...document.querySelectorAll('.settings dt[data-setting]')]
  .filter(dt => PREVIEWS[dt.dataset.setting])
  .map(dt => {
    const key = dt.dataset.setting;
    const panel = h('dd', { className: 'preview', id: `preview-${key}`, hidden: true });
    // 説明と初期値 (dt の後ろに続く dd) の後ろに置く
    const details = [];
    while ((details.at(-1) ?? dt).nextElementSibling?.tagName === 'DD') {
      details.push((details.at(-1) ?? dt).nextElementSibling);
    }
    (details.at(-1) ?? dt).after(panel);

    const button = h('button', { type: 'button', className: 'setting-toggle' }, [
      ...dt.childNodes,
    ]);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', panel.id);
    dt.append(button);
    dt.classList.add('has-preview');

    let built = false;
    const setOpen = open => {
      if (open && !built) {
        buildPreview(key, panel);
        built = true;
      }
      panel.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    };
    const toggle = () => {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
      syncOpenAll();
    };
    button.addEventListener('click', toggle);

    // 説明と初期値をクリックしても開閉する (キーボードでは dt のボタンで操作する)
    // まとまり全体をホバー表示にするため、項目名・説明・初期値に同じクラスを付ける
    const group = [dt, ...details];
    details.forEach(dd => {
      dd.classList.add('preview-trigger');
      dd.addEventListener('click', event => {
        // 文字を選択しているときやリンクを押したときは開閉しない
        if (event.target.closest('a') || String(getSelection()).length) return;
        toggle();
      });
    });
    group.forEach(element => {
      element.addEventListener('mouseenter', () =>
        group.forEach(item => item.classList.add('is-hover'))
      );
      element.addEventListener('mouseleave', () =>
        group.forEach(item => item.classList.remove('is-hover'))
      );
    });
    return { button, setOpen };
  });

/** 「すべて開く」ボタン */
const openAll = document.querySelector('#open_all_previews');
const isAllOpen = () =>
  toggles.every(({ button }) => button.getAttribute('aria-expanded') === 'true');
const syncOpenAll = () => {
  if (openAll) openAll.textContent = isAllOpen() ? 'すべて閉じる' : 'すべて開く';
};
openAll?.addEventListener('click', () => {
  const open = !isAllOpen();
  toggles.forEach(({ setOpen }) => setOpen(open));
  syncOpenAll();
});
syncOpenAll();
