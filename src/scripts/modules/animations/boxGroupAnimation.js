/**
 * ボックスグループ (.box-group の子要素を順番に動かす)
 *
 * 子要素はそれぞれ自分の位置で発火する。同時に発火した子要素 (PC で横に並んだカードや、
 * 最初の画面に見えているものなど) だけを、boxDelayTime の間隔で順番に動かす。
 * 縦 1 列に並ぶスマートフォンでも、画面の外にある子要素が見えないまま動き終わることがない。
 *
 * - ユーティリティは親 (.box-group) に書き、すべての子要素に効く
 * - shuffle / center / end / edges / amount は、同時に発火した子要素の並びに効く
 * - scrub (leave- を含む) では順番にずらさず、子要素ごとにスクロールに合わせて動かす
 * - 子要素の発火位置は、動きの開始位置へずらす前の本来の位置で測る
 */
import { gsap } from '../gsap';
import { getProps } from '../utilities/getProps';
import { parseRootMargin } from '../utilities/parsers';
import { createLayoutTriggerStart } from '../utilities/triggerStart';
import { createClassNames } from '../classNames';
import { buildTweenVars } from './createTween';

/** ボックスグループの親 */
export const GROUP_SELECTOR = '.box-group';

/**
 * グループの対象にしない子要素 (自分のアニメーションを持つもの) のセレクタ
 * .box-animation は初期化のときに .au-animation-target で包まれるので、包んだ要素も含める。
 * 生成する CSS でも、これらはグループの子要素として隠さない
 * @param {ReturnType<typeof createClassNames>} classNames
 * @returns {string[]}
 */
const excludedChildSelectors = classNames => [
  '.box-animation',
  GROUP_SELECTOR,
  '.text-animation',
  '.wipe',
  ...classNames.list('animationTarget').map(name => `.${name}`),
];

/**
 * 動かす子要素のセレクタ (生成する CSS で、発火するまで隠す)
 * @param {ReturnType<typeof createClassNames>} classNames
 * @returns {string}
 */
export const groupChildrenSelector = classNames =>
  `${GROUP_SELECTOR}>${excludedChildSelectors(classNames)
    .map(selector => `:not(${selector})`)
    .join('')}`;

/**
 * 同時に動き出す count 個の要素の、動き出しの遅れ (秒) を求める
 * GSAP の stagger と同じ考え方で、from で順番を、each / amount で間隔を決める
 * @param {number} count
 * @param {{ each?: number, amount?: number,
 *   from?: 'start'|'end'|'center'|'edges'|'random' }} [stagger]
 * @param {() => number} [random] 0 以上 1 未満の乱数 (テスト用)
 * @returns {number[]} 並び順 (DOM の順) ごとの遅れ
 */
export const staggerOffsets = (
  count,
  { each = 0, amount, from = 'start' } = {},
  random = Math.random
) => {
  const center = (count - 1) / 2;
  const indexes = Array.from({ length: count }, (_, i) => i);
  const ranks = {
    start: i => i,
    end: i => count - 1 - i,
    center: i => Math.abs(i - center),
    edges: i => center - Math.abs(i - center),
  };
  let order;
  if (from === 'random') {
    // 順番を入れ替える (Fisher–Yates)
    order = [...indexes];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } else {
    order = indexes.map(ranks[from] ?? ranks.start);
  }
  const last = Math.max(0, ...order);
  const step = amount === undefined ? each : last ? amount / last : 0;
  return order.map(rank => rank * step);
};

/**
 * 発火地点 (root-marginN) を読む。書いていなければ設定の rootMargin
 * (画面幅ごとのもの (sp: / pc:) を優先する)
 * @param {HTMLElement} element
 * @param {Object} settings
 * @returns {number|'auto'}
 */
const rootMarginOf = (element, settings) => {
  const { base, screen } = createClassNames(settings).utilities(element.classList);
  const margins = [...base, ...screen]
    .map(parseRootMargin)
    .filter(margin => margin !== null);
  return margins.length ? margins[margins.length - 1] : settings.rootMargin;
};

/**
 * 1 つのグループの子要素のアニメーションを作る
 * @param {HTMLElement} group
 * @param {Object} settings
 * @returns {Array<{ element: HTMLElement, animation?: gsap.core.Timeline, members?: HTMLElement[] }>}
 *   子要素ごとのアニメーションと、最後にグループ全体 (members に子要素)
 */
const createGroup = (group, settings) => {
  const excluded = excludedChildSelectors(createClassNames(settings)).join(',');
  const children = [...group.children].filter(child => !child.matches(excluded));
  if (!children.length) return [];

  // 子要素の間隔の既定値は boxDelayTime (textDelayTime はテキスト用)
  const props = getProps(
    group,
    { ...settings, textDelayTime: settings.boxDelayTime },
    { text: false }
  );
  const { fromVars, toVars, staggerProps, triggerProps, startsVisible } =
    buildTweenVars(props, settings.duration);
  // 遅れは子要素ごとに決め直すので、タイムラインの中の位置で表す。繰り返しはタイムラインにかける
  const { delay = 0, repeat, ...tweenVars } = toVars;
  const start = createLayoutTriggerStart(rootMarginOf(group, settings));
  const scrub = Boolean(triggerProps.scrub);

  /** この描画のうちに発火した子要素 (まとめて順番に動かす) */
  let entered = [];
  const startEntered = () => {
    const batch = entered.sort((a, b) => a.index - b.index);
    entered = [];
    const offsets = staggerOffsets(batch.length, staggerProps);
    batch.forEach((member, i) => member.tween.startTime(delay + offsets[i]));
  };
  const enter = member => {
    // scrub はスクロール位置で姿が決まるのでずらさない。動き始めたものも動かさない
    if (scrub || member.timeline.totalTime() > 0 || entered.includes(member)) return;
    // 同じ描画で発火したものがそろってから、順番を決める
    if (!entered.length) queueMicrotask(startEntered);
    entered.push(member);
  };

  const entries = children.map((child, index) => {
    const member = { index };
    member.tween = gsap.fromTo(child, { ...fromVars }, tweenVars);
    member.timeline = gsap.timeline({
      repeat,
      data: { startsVisible },
      scrollTrigger: {
        trigger: child,
        markers: settings.boxMarkers,
        ...triggerProps,
        start,
        onEnter: () => enter(member),
        // 一気にスクロールして発火地点を通り過ぎたときも、順番に動かす
        onLeave: () => enter(member),
      },
    });
    member.timeline.add(member.tween, delay);
    return { element: child, animation: member.timeline };
  });

  return [...entries, { element: group, members: children }];
};

/**
 * ボックスグループのアニメーションを設定する
 * @param {Object} settings アニメーション設定
 * @returns {Array<{ element: HTMLElement, animation?: gsap.core.Timeline, members?: HTMLElement[] }>}
 *   子要素ごとのアニメーション (animation) と、グループ全体 (members に子要素の一覧)
 */
export const setBoxGroupAnimation = settings =>
  [...document.querySelectorAll(GROUP_SELECTOR)].flatMap(group =>
    createGroup(group, settings)
  );
