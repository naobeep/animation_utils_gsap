// settings.html: 設定項目ごとの動作見本
//
// 見本のある項目 (dt[data-setting]) をクリックするとアコーディオンが開き、
// 既定値 (左) と変更後の値 (右) の見本を並べて表示する。
// 見本は preview.html を iframe で読み込む (設定はインスタンスごとにページ全体にかかるため)。
import { Back, Elastic } from 'gsap';
import { SlowMo } from 'gsap/EasePack.js';
import { defaultSettings } from './modules/settings';
import { defaultOptions } from './modules/styles/defaultOptions';
import { LOADING_PATTERNS } from './modules/styles/loadingPatterns';
import { createEaseGraph, easeRange } from './easeGraph';
import { createFinder } from './finder.js';

/**
 * @typedef {{ label?: string, type?: 'range'|'color'|'checkbox'|'select',
 *   min?: number, max?: number, step?: number, options?: string[],
 *   value: number|string|boolean, unit?: string, allowFalse?: boolean }} PreviewParam
 *   入力欄 1 つ分 (value は変更後の値の初期値)
 *   type: range (既定) はスライダー、color はカラーピッカー、checkbox は true/false、select は options から選ぶ
 *   allowFalse: スライダーの横に「false」のチェックボックスを置き、false も選べるようにする
 * @typedef {{ kind: 'box'|'group'|'text'|'wipe'|'loader', cls?: string, params: PreviewParam[],
 *   base?: Object, scroll?: boolean,
 *   note?: string, ease?: (value: any) => (t: number) => number }} Preview
 *   見本の定義
 *   - kind: 見本の種類 (preview.html の data-kind。loader はローディング画面)
 *   - cls: 見本に付けるユーティリティ
 *   - base: 左右の見本の両方にかける設定 (マーカーを出すなど、見やすくするため)
 *   - scroll: 見本の中をスクロールして確かめる
 *   - params: 値を変えるスライダー。2 本以上なら設定値は配列になる
 *   - note: 見本の補足
 *   - ease: 設定値からイージングを作る (あればグラフを表示する)
 *   - toSetting: 入力欄の値から設定値を作る (設定値がオブジェクトの項目に使う)
 */

/** loadingImage の見本に使う画像 */
const SAMPLE_LOGO = './assets/images/loading-logo.svg';

/** particles の見本に使う画像 */
const SAMPLE_BUTTERFLIES = [
  './assets/images/butterfly-blue.svg',
  './assets/images/butterfly-yellow.svg',
];

/** @type {Object<string, Preview>} */
const PREVIEWS = {
  breakpoint: {
    kind: 'box',
    cls: 'au-pc:move-x au-sp:move-y au-duration2',
    params: [{ min: 200, max: 1200, step: 50, value: 200, unit: 'px' }],
    note: 'box-animation au-pc:move-x au-sp:move-y au-duration2 の見本です。見本の枠の幅がこの値以上なら au-pc: が効いて横から、この値より狭ければ au-sp: が効いて下から現れます。',
  },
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
  initialTransparency: {
    kind: 'box',
    cls: 'au-move-x au-duration3',
    params: [{ label: '不透明度', min: 0, max: 1, step: 0.05, value: 0.6 }],
    note: 'box-animation au-move-x au-duration3 の見本です。動き始めの不透明度で、0 で透明から、1 で最初から見えた状態で現れます。',
  },
  moveDistance: {
    kind: 'box',
    cls: 'au-move-x au-duration2',
    params: [{ min: 0, max: 300, step: 10, value: 250, unit: 'px' }],
    note: 'box-animation au-move-x au-duration2 の見本です。数値を付けない move-x / move-y で、どれだけ離れた位置から動いてくるかが変わります。',
  },
  scaleDownFrom: {
    kind: 'box',
    cls: 'au-scale au-duration2',
    params: [{ min: 0, max: 10, step: 0.5, value: 2, unit: '倍' }],
    note: 'box-animation au-scale au-duration2 の見本です。数値を付けない scale で、何倍の大きさから縮んでくるかが変わります（1 より小さいと拡大しながら現れます）。',
  },
  textAmountTime: {
    kind: 'text',
    cls: 'au-move-y au-amount',
    params: [{ min: 0.1, max: 5, step: 0.1, value: 0.5, unit: '秒' }],
    note: 'text-animation au-move-y au-amount の見本です。最初の文字から最後の文字が動き出すまでの時間で、文字数に関係なくこの時間に収まります。',
  },
  textDelayTime: {
    kind: 'text',
    cls: 'au-move-y',
    params: [{ min: 0, max: 0.3, step: 0.01, value: 0.15, unit: '秒' }],
    note: 'text-animation au-move-y の見本です。1 文字ごとの動き出しのずれで、文字数が多いほど全体の時間も長くなります。',
  },
  boxDelayTime: {
    kind: 'group',
    cls: 'au-move-y',
    params: [{ min: 0, max: 0.6, step: 0.05, value: 0.4, unit: '秒' }],
    note: 'box-group au-move-y の見本です。同じときに発火した子要素が、この間隔で 1 つずつ動き出します。',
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
  coverColor: {
    kind: 'wipe',
    cls: '',
    params: [{ type: 'color', value: '#ff5a36' }],
    note: 'wipe の見本です。画像を覆って隠しているカバーの色が変わります。',
  },
  angle: {
    kind: 'wipe',
    cls: '',
    params: [{ min: -180, max: 180, step: 15, value: 45, unit: '度' }],
    note: 'wipe の見本です。0 で左から右へ、90 で上から下へカバーが走ります。',
  },
  initialScale: {
    kind: 'wipe',
    cls: '',
    params: [{ min: 0.5, max: 2, step: 0.1, value: 1.6, unit: '倍' }],
    note: 'wipe の見本です。画像はこの倍率で現れ、等倍まで縮みます（1 で拡大縮小なし）。',
  },
  lines: {
    kind: 'wipe',
    cls: 'au-stripe',
    params: [{ min: 1, max: 20, step: 1, value: 10, unit: '本' }],
    note: 'wipe au-stripe の見本です。数値を付けない stripe のストライプの本数が変わります。',
  },
  division: {
    kind: 'wipe',
    cls: 'au-windmill',
    params: [{ min: 1, max: 12, step: 1, value: 6, unit: '枚' }],
    note: 'wipe au-windmill の見本です。数値を付けない windmill の羽の数が変わります。',
  },
  rings: {
    kind: 'wipe',
    cls: 'au-ripple',
    params: [{ min: 1, max: 10, step: 1, value: 4, unit: '本' }],
    note: 'wipe au-ripple の見本です。数値を付けない ripple の輪の数が変わります。',
  },
  particles: {
    kind: 'wipe',
    cls: 'au-butterfly',
    params: [
      {
        label: 'motion',
        type: 'select',
        options: ['flap', 'flutter', 'swim', 'roll', 'bounce', 'hop'],
        value: 'flap',
      },
    ],
    // 選んだ動きで、蝶の画像のパーティクル butterfly を登録する
    toSetting: motion => ({ butterfly: { images: SAMPLE_BUTTERFLIES, motion } }),
    note: 'wipe au-butterfly の見本です。既定値では butterfly が登録されていないので、ふつうのワイプになります。右は蝶の画像 2 枚を butterfly として登録し、motion を切り替えています。flutter：ひらひら裏返りながら回って落ちる（sakura の動き）、flap：羽ばたきながら横に飛ぶ（chidori の動き）、swim：傾かずに一直線に横へ進む（gyogun の動き）、roll：進んだ距離のぶんだけ回りながら転がる（donguri の動き）、bounce：回りながら、地面でつぶれて弾む（temari の動き）、hop：頭を上にしたまま、ためてから跳ねる（kaeru の動き）。',
  },
  rootMargin: {
    kind: 'box',
    cls: 'au-move-x',
    scroll: true,
    base: { boxMarkers: true },
    params: [{ min: 0, max: 100, step: 5, value: 40, unit: '%' }],
    note: 'box-animation au-move-x の見本です（発火地点が見えるよう、左右とも boxMarkers: true にしています）。見本の上端（start）が「scroller-start」の線まで来ると動き出します。既定値の "auto" では、見本の高さに合わせて線の位置が決まります。',
  },
  scrub: {
    kind: 'box',
    cls: 'au-scrub au-pin au-move-x au-rotate',
    scroll: true,
    // 見本が画面の外に出ないよう、画面の上の方で発火させて固定 (pin) する
    base: { boxMarkers: true, rootMargin: 20 },
    params: [{ min: 0.1, max: 3, step: 0.1, value: 2, unit: '秒', allowFalse: true }],
    note: 'box-animation au-scrub au-pin au-move-x au-rotate の見本です（左右とも boxMarkers: true、rootMargin: 20）。スクロールを止めてから、見本がスクロール位置に追いつくまでの時間が変わります。false にするとスクロールには連動せず、発火したら最後まで再生します。',
  },
  scrubEnd: {
    kind: 'box',
    cls: 'au-scrub au-pin au-move-x au-rotate',
    scroll: true,
    // 見本が画面の外に出ないよう、画面の上の方で発火させて固定 (pin) する
    base: { boxMarkers: true, rootMargin: 20 },
    params: [{ min: 100, max: 1000, step: 50, value: 800, unit: 'px' }],
    note: 'box-animation au-scrub au-pin au-move-x au-rotate の見本です（左右とも boxMarkers: true、rootMargin: 20）。発火地点（start）から、アニメーションが終わる位置（end）までのスクロール量が変わります。',
  },
  markers: {
    kind: 'text',
    cls: 'au-move-y',
    scroll: true,
    params: [{ type: 'checkbox', value: true }],
    note: 'text-animation au-move-y の見本です。テキストアニメーションの発火地点（scroller-start）と要素の位置（start / end）に線が表示されます。',
  },
  boxMarkers: {
    kind: 'box',
    cls: 'au-move-x',
    scroll: true,
    params: [{ type: 'checkbox', value: true }],
    note: 'box-animation au-move-x の見本です。ボックスアニメーションの発火地点（scroller-start）と要素の位置（start / end）に線が表示されます。',
  },
  useLoading: {
    kind: 'loader',
    params: [{ type: 'checkbox', value: true }],
    note: 'ページを開いたときの見本です（読み込みに 2.5 秒かかったことにしています）。true にすると、読み込みが終わるまでローディング画面を出し、終わったらページをフェードインさせます。',
  },
  loadingType: {
    kind: 'loader',
    // logo を選んだときに出す画像も渡しておく
    base: { useLoading: true, loadingImage: SAMPLE_LOGO },
    // 選択肢はライブラリのパターン一覧から作る (パターンを足せば自動で増える)
    params: [{ type: 'select', options: Object.keys(LOADING_PATTERNS), value: 'ring' }],
    note: 'ローディング画面の見本です（左右とも useLoading: true。logo の画像は loadingImage で指定します）。',
  },
  loadingImage: {
    kind: 'loader',
    base: { useLoading: true, loadingType: 'logo' },
    params: [
      {
        type: 'select',
        options: [SAMPLE_LOGO, './assets/images/komorebi-logo.svg'],
        value: SAMPLE_LOGO,
      },
    ],
    note: 'ローディング画面の見本です（左右とも useLoading: true、loadingType: \'logo\'）。画像を指定しないと logo は使えず、default のローディング画面になります。',
  },
  backgroundColor: {
    kind: 'loader',
    base: { useLoading: true },
    params: [{ type: 'color', value: '#f3ede3' }],
    note: 'ローディング画面の見本です（左右とも useLoading: true）。',
  },
  progressColor: {
    kind: 'loader',
    base: { useLoading: true },
    params: [{ type: 'color', value: '#ff5a36' }],
    note: 'ローディング画面の見本です（左右とも useLoading: true）。進捗（%）の数字の色が変わります。',
  },
  progressBarColor: {
    kind: 'loader',
    base: { useLoading: true },
    params: [{ type: 'color', value: '#8de3bd' }],
    note: 'ローディング画面の見本です（左右とも useLoading: true）。図形の色が変わります。',
  },
  progressAccentColor: {
    kind: 'loader',
    base: { useLoading: true },
    params: [{ type: 'color', value: '#ffd166' }],
    note: 'ローディング画面の見本です（左右とも useLoading: true）。default では図形が伸びたときの色が変わります。',
  },
};

/** 操作ボタン (AnimationController のメソッド名) */
const ACTIONS = ['pause', 'play', 'restart'];

/** 「両方を自動でスクロール」で一番下までかける時間 (ms) */
const AUTO_SCROLL_MS = 4000;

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
const previewUrl = ({ kind, cls = '', base = {}, scroll }, settings) =>
  `./preview.html?${new URLSearchParams({
    kind,
    cls,
    settings: JSON.stringify({ ...base, ...settings }),
    ...(scroll ? { scroll: '1' } : {}),
  })}`;

/** 設定値をコードの書き方で表す */
const formatValue = value => {
  if (Array.isArray(value)) return `[${value.map(formatValue).join(', ')}]`;
  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value).map(
      ([name, item]) => `${name}: ${formatValue(item)}`
    );
    return entries.length ? `{ ${entries.join(', ')} }` : '{}';
  }
  return typeof value === 'string' ? `'${value}'` : String(value);
};

/** 設定を書いたコード */
const codeOf = (key, value) =>
  `new AnimationUtils({ ${key}: ${formatValue(value)} });`;

/**
 * 見本 1 つ分 (見出し・グラフ・iframe・操作ボタン)
 * @param {string} title iframe の title
 * @param {boolean} withGraph イージングのグラフを付けるか
 * @param {boolean} scroll 見本の中をスクロールするか (iframe を高くする)
 */
const createPane = (title, withGraph, scroll) => {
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
  const pane = h('figure', { className: `preview-pane${scroll ? ' is-scroll' : ''}` }, [
    label,
    body,
    controls,
  ]);
  return { pane, label, frame, graph };
};

/**
 * 入力欄 1 つ分の要素を作る
 * @param {PreviewParam} param
 * @returns {{ input: HTMLElement, read: () => number|string|boolean }}
 */
const createInput = param => {
  switch (param.type) {
    case 'color': {
      const input = h('input', { type: 'color', value: param.value });
      return { input, read: () => input.value };
    }
    case 'checkbox': {
      const input = h('input', { type: 'checkbox', checked: param.value });
      return { input, read: () => input.checked };
    }
    case 'select': {
      const input = h(
        'select',
        {},
        param.options.map(option => h('option', { value: option, textContent: option }))
      );
      input.value = param.value;
      return { input, read: () => input.value };
    }
    default: {
      const { min, max, step, value } = param;
      const input = h('input', { type: 'range', min, max, step, value });
      if (!param.allowFalse) return { input, read: () => Number(input.value) };

      // false にするチェックボックス (チェック中はスライダーを使えなくする)
      const off = h('input', { type: 'checkbox' });
      off.addEventListener('input', () => {
        input.disabled = off.checked;
        // 親の label の input イベントで、表示と見本を更新させる
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      const wrapper = h('span', { className: 'preview-range' }, [
        input,
        h('label', { className: 'preview-false' }, [off, 'false']),
      ]);
      return {
        input: wrapper,
        read: () => (off.checked ? false : Number(input.value)),
      };
    }
  }
};

/**
 * 値を変える入力欄
 * @param {string} key 設定項目名
 * @param {PreviewParam[]} params
 * @param {() => void} onInput
 * @returns {{ element: HTMLElement, getValue: () => number|number[] }}
 */
const createInputs = (key, params, onInput) => {
  const rows = params.map(param => {
    const output = h('output');
    const { input, read } = createInput(param);
    const render = () => {
      const value = read();
      output.textContent = typeof value === 'number' ? `${value}${param.unit ?? ''}` : `${value}`;
    };
    input.addEventListener('input', event => {
      // false のチェックボックスの input は、スライダーから送り直したものだけを受ける
      if (event.target.type === 'checkbox' && input.tagName === 'SPAN') return;
      render();
      onInput();
    });
    render();
    const name = param.label ? `${key} ${param.label}: ` : `${key}: `;
    // チェックボックスを抱える入力は label を入れ子にしないよう div で包む
    const tag = input.tagName === 'SPAN' ? 'div' : 'label';
    return { read, element: h(tag, { className: 'preview-input' }, [name, input, output]) };
  });
  return {
    element: h('div', { className: 'preview-inputs' }, rows.map(row => row.element)),
    getValue: () => {
      const values = rows.map(({ read }) => read());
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
  // ローディング画面の色は、スタイルの既定値 (defaultOptions) にある
  const defaultValue = defaultSettings[key] ?? defaultOptions[key];
  const withGraph = Boolean(preview.ease);

  const before = createPane(`${key} の既定値の見本`, withGraph, preview.scroll);
  const after = createPane(`${key} を変更した見本`, withGraph, preview.scroll);
  before.label.textContent = `既定値 ${key}: ${formatValue(defaultValue)}`;
  before.frame.src = previewUrl(preview, {});

  const code = h('code');
  const copy = h('button', { type: 'button', className: 'copy', textContent: 'コピー' });
  const replayBoth = h('button', {
    type: 'button',
    textContent: preview.scroll ? '両方を自動でスクロール' : '両方を最初から',
  });

  let reloadTimer = null;
  /** 入力欄の値から設定値を作る */
  const settingValue = () =>
    preview.toSetting ? preview.toSetting(inputs.getValue()) : inputs.getValue();

  const update = ({ reload }) => {
    const value = settingValue();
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
    if (!preview.scroll) {
      [before, after].forEach(({ frame }) =>
        frame.contentWindow?.preview?.control('restart')
      );
      return;
    }
    // 発火済みの見本は上に戻しても元に戻らないので、読み込み直してからスクロールする
    [before, after].forEach(({ frame }) => {
      frame.addEventListener(
        'load',
        () => frame.contentWindow.preview?.autoScroll(AUTO_SCROLL_MS),
        { once: true }
      );
      frame.contentWindow?.location.reload();
    });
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
  after.frame.src = previewUrl(preview, { [key]: settingValue() });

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

// sample: いくつかの設定をまとめて変え、同じ見本の性格が変わるのを比べる
/** @type {Object<string, { note: string, settings: Object }>} */
const MOODS = {
  default: {
    note: '設定を何も変えない場合',
    settings: {},
  },
  snappy: {
    note: '短い時間・小さな動き・弱い戻りで、きびきびと',
    settings: {
      duration: 0.3,
      moveDistance: 40,
      backConfig: 1,
      textDelayTime: 0.015,
      boxDelayTime: 0.05,
      lines: 8,
      coverColor: '#17151f',
    },
  },
  soft: {
    note: '長い時間・小さな動き・ゆっくりした間隔で、ふんわりと',
    settings: {
      duration: 1.4,
      moveDistance: 30,
      backConfig: 0.5,
      textDelayTime: 0.07,
      boxDelayTime: 0.3,
      initialScale: 1.05,
      lines: 2,
      coverColor: '#f6f2ea',
    },
  },
  bouncy: {
    note: '大きな動き・強い戻り・大きな拡大で、ぽよんと弾むように',
    settings: {
      duration: 0.9,
      moveDistance: 140,
      backConfig: 8,
      textDelayTime: 0.05,
      initialScale: 1.6,
      coverColor: '#ffd166',
    },
  },
};

/** 設定の組み合わせを書いたコード */
const moodCode = settings => {
  const entries = Object.entries(settings);
  if (!entries.length) return 'new AnimationUtils();';
  return `new AnimationUtils({\n${entries
    .map(([key, value]) => `  ${key}: ${formatValue(value)},`)
    .join('\n')}\n});`;
};

const moodFrame = document.querySelector('#mood_frame');
if (moodFrame) {
  const tabs = [...document.querySelectorAll('.mood-tabs [data-mood]')];
  const note = document.querySelector('#mood_note');
  const code = document.querySelector('#mood_code');
  let current = 'default';

  const show = name => {
    current = name;
    const { settings, note: text } = MOODS[name];
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.mood === name)));
    note.textContent = text;
    code.textContent = moodCode(settings);
    moodFrame.src = previewUrl({ kind: 'scene' }, settings);
  };

  tabs.forEach(tab => tab.addEventListener('click', () => show(tab.dataset.mood)));
  document.querySelector('#mood_replay').addEventListener('click', () => show(current));
  show(current);
}

// 目次と絞り込み (項目ごとの見本を差し込んだ後に作る)
createFinder({ label: '設定を絞り込む', placeholder: '例：rootMargin、色' });
