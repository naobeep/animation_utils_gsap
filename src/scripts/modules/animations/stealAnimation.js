/**
 * 文字を奪うテキストアニメーション (steal)
 *
 * 表示された文字が 1 文字ずつ剥がれて宙に舞い、見えない一点に吸い込まれる。
 * 1 文字だけが残り、最後に文字があった範囲の中央へ移る。
 *
 * 各文字の姿は、進み具合 (0〜1) から計算する。replay や restart() で巻き戻しても同じ動きになる。
 * 位置は文字の大きさ (em) を基準に決めるので、文字サイズが変わっても見え方は変わらない。
 */
import { gsap } from '../gsap';
import { prefersReducedMotion, toReducedMotionProps } from '../reducedMotion';

/** 1 文字の所要時間 (duration に対する倍率)。既定の 0.6 秒では舞って見えないため長くする */
const LIFE_SCALE = 5;

/** 次の文字が剥がれるまでの間隔 (textDelayTime に対する倍率) */
const EACH_SCALE = 5;

/** 残った文字が中央へ移る時間 (1 文字の所要時間に対する割合) */
const SETTLE_RATIO = 1 / 3;

/** すべて吸い込まれてから、残った文字が動き出すまでの間 (1 文字の所要時間に対する割合) */
const PAUSE_RATIO = 0.1;

/** 残った文字の、最後の大きさ (倍率) */
const KEPT_SCALE = 1.3;

/** 吸い込まれる点の高さ (1 行目の中心から上へ。em) */
const VANISH_HEIGHT = 3.1;

/** 1 文字の動きの区間 (進み具合 0〜1 のうち、どこからどこまでか)。少しずつ重ねてつなげる */
const PHASES = {
  peel: [0, 0.16], // 紙から剥がれる
  rise: [0.1, 0.6], // 舞い上がって漂う
  pull: [0.56, 1], // 吸い込まれる
};

const { clamp, interpolate } = gsap.utils;
const easeOut = gsap.parseEase('power2.out');
const easeInOut = gsap.parseEase('sine.inOut');
const easeIn = gsap.parseEase('power2.in');
const easeInStrong = gsap.parseEase('power3.in');

/** 進み具合 u のうち、from〜to の区間を 0〜1 にする */
const phase = (u, [from, to]) => clamp(0, 1, (u - from) / (to - from));

/**
 * 文字ごとのばらつき (0〜1)。毎回同じ動きになるよう、乱数ではなく番号から計算する
 * @param {number} index 文字の番号
 * @param {number} seed 用途ごとに変える値
 * @returns {number}
 */
const scatter = (index, seed) => {
  const value = Math.sin(index * 127.1 + seed * 311.7 + 9.2) * 43758.5453;
  return value - Math.floor(value);
};

/**
 * steal ユーティリティを読む (steal: ランダムに選んだ文字を残す、stealN: N 文字目を残す)
 * @param {string[]} utilities ユーティリティ名の一覧
 * @returns {{ keep: number|null }|null} 指定が無ければ null
 */
export const parseSteal = utilities => {
  const match = utilities.map(name => name.match(/^steal(\d+)?$/)).find(Boolean);
  if (!match) return null;
  // steal0 は番号なしと同じ扱いにする
  return { keep: Number(match[1]) || null };
};

/**
 * 残す文字の番号 (0 始まり) を決める。文字数を超える指定は最後の文字にする
 * 指定が無ければランダムに選ぶ (アニメーションを設定するときに 1 度だけ選ぶので、replay でも同じ文字が残る)
 * @param {number} count 文字数 (空白を除く)
 * @param {number|null} keep 残す文字 (1 始まり)
 * @param {() => number} [random] 0 以上 1 未満の乱数
 * @returns {number}
 */
export const keptIndexOf = (count, keep, random = Math.random) =>
  keep === null ? Math.floor(random() * count) : Math.min(keep, count) - 1;

/**
 * 変形の影響を受けない、ページ上での要素の中心
 * (getBoundingClientRect は動いている途中の位置を返すため使わない)
 * @param {HTMLElement} element
 * @returns {{ x: number, y: number }}
 */
const centerOf = element => {
  let x = element.offsetWidth / 2;
  let y = element.offsetHeight / 2;
  for (let node = element; node; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
};

/**
 * 文字の位置を測り、舞う先と吸い込まれる点を決める
 * @param {HTMLElement[]} chars
 */
const measure = chars => {
  const homes = chars.map(centerOf);
  const xs = homes.map(({ x }) => x);
  const ys = homes.map(({ y }) => y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const em = parseFloat(getComputedStyle(chars[0]).fontSize) || 16;
  const center = { x: (left + right) / 2, y: (top + bottom) / 2 };
  const pageWidth = document.documentElement.clientWidth;

  return {
    em,
    homes,
    center,
    vanish: { x: center.x, y: top - VANISH_HEIGHT * em },
    hovers: homes.map(({ x }, index) => ({
      // 左右に広がって漂う。横スクロールが出ないよう、画面の端から 1 文字分は内側に収める
      x: clamp(
        Math.min(x, em),
        Math.max(x, pageWidth - em),
        center.x + (x - center.x) * 1.35 + (scatter(index, 1) - 0.5) * 0.42 * em
      ),
      // 隣の文字と重なりにくいよう、高低を交互にする
      y: top - (index % 2 ? 1.5 : 0.55) * em - scatter(index, 2) * 0.45 * em,
    })),
  };
};

/**
 * 奪われる文字の、進み具合 u での姿
 * @param {number} u 0〜1
 * @param {number} index 文字の番号
 * @param {ReturnType<typeof measure>} layout
 * @returns {{ transform: string, opacity: number, textShadow: string }}
 */
const stolenStyle = (u, index, { em, homes, hovers, vanish }) => {
  const home = homes[index];
  const hover = hovers[index];
  const peel = easeOut(phase(u, PHASES.peel));
  const drift = phase(u, PHASES.rise);
  const rise = easeInOut(drift);
  const pull = easeInStrong(phase(u, PHASES.pull));

  // 左右に揺れながら舞い上がる
  const sway =
    Math.sin(drift * Math.PI * 3 + scatter(index, 3) * 0.8) *
    Math.sin(drift * Math.PI);
  const x = interpolate(home.x, hover.x, rise) + sway * 0.35 * em;
  const y = interpolate(home.y - peel * 0.2 * em, hover.y, rise);
  const turn = (scatter(index, 4) - 0.5) * 70 * rise + sway * 18;
  const tilt = peel * 38 * (1 - rise) + Math.sin(rise * Math.PI * 2) * 32;

  // 吸い込まれる向きに引き伸ばす
  const toward = Math.atan2(vanish.y - y, vanish.x - x);
  const stretch = 1 + Math.sin(pull * Math.PI) * 1.1;
  const scale = interpolate(1, 0.04, easeIn(pull));

  const lift = peel * (1 - pull);
  return {
    transform: [
      `translate(${interpolate(x, vanish.x, pull) - home.x}px, ${interpolate(y, vanish.y, pull) - home.y}px)`,
      `rotate(${toward}rad) scale(${stretch}, ${1 / Math.sqrt(stretch)}) rotate(${-toward}rad)`,
      `perspective(${em * 8.7}px) rotateZ(${turn}deg) rotateX(${tilt}deg) scale(${scale})`,
    ].join(' '),
    opacity: 1 - phase(pull, [0.9, 1]),
    // 剥がれて浮いた分だけ、影を落とす
    textShadow: `${lift * 0.07}em ${lift * 0.17}em ${lift * 0.17}em rgb(0 0 0 / ${lift * 0.28})`,
  };
};

/** 残る文字の、進み具合 u での姿 (中央へ移りながら少し大きくなる) */
const keptStyle = (u, index, { homes, center }) => ({
  transform: `translate(${(center.x - homes[index].x) * u}px, ${(center.y - homes[index].y) * u}px) scale(${interpolate(1, KEPT_SCALE, u)})`,
});

/** 動きを減らす設定の利用者には、奪われる文字をその場で消すだけにする */
const fadedStyle = u => ({ opacity: 1 - u });

/** 動く前の姿 */
const RESTING_STYLE = { transform: '', opacity: 1, textShadow: '' };

/**
 * 文字を奪うアニメーションを作る
 * @param {Object} options
 * @param {HTMLElement[]} options.chars 文字の要素
 * @param {HTMLElement} options.trigger 発火地点の基準にする要素
 * @param {import('../utilities/define').UtilityProps} options.props getProps で作ったプロパティ
 *   (時間・遅延・文字の間隔と順番・発火の設定だけを使う。移動やイージングは使わない)
 * @param {number|null} options.keep 残す文字 (1 始まり。null ならランダム)
 * @param {number} options.duration 時間 (秒。ユーティリティの duration で上書きされる)
 * @param {boolean} options.markers 発火地点のマーカーを表示するか
 * @returns {gsap.core.Timeline}
 */
export const createStealTimeline = ({
  chars,
  trigger,
  props,
  keep,
  duration,
  markers,
}) => {
  const reduced = prefersReducedMotion();
  const { toProps, staggerProps, triggerProps } = reduced
    ? toReducedMotionProps(props)
    : props;
  const { each, from = 'random', ...stagger } = staggerProps;

  // 空白は動かさず、残す文字の番号にも数えない
  const letters = chars.filter(char => char.textContent.trim() !== '');
  const keptIndex = keptIndexOf(letters.length, keep);

  let layout = null;
  /**
   * 進み具合を書き込むと、文字の姿が変わるオブジェクト (GSAP で動かす)
   * onUpdate で描くと、replay で最初に戻すとき (コールバックが呼ばれない) に姿が戻らないため
   */
  const createMover = (letter, index, styleAt) => {
    let progress = 0;
    return {
      get progress() {
        return progress;
      },
      set progress(value) {
        progress = value;
        this.draw();
      },
      draw() {
        if (progress > 0 && !reduced) layout ??= measure(letters);
        Object.assign(
          letter.style,
          RESTING_STYLE,
          progress > 0 ? styleAt(progress, index, layout) : {}
        );
      },
    };
  };

  const movers = letters.map((letter, index) => {
    if (index !== keptIndex) {
      return createMover(letter, index, reduced ? fadedStyle : stolenStyle);
    }
    return createMover(letter, index, reduced ? () => ({}) : keptStyle);
  });
  const kept = movers[keptIndex];
  const stolen = movers.filter(mover => mover !== kept);

  // 表示された状態から始める
  chars.forEach(char => {
    char.style.opacity = 1;
  });

  const life = (toProps.duration ?? duration) * (reduced ? 1 : LIFE_SCALE);
  const timeline = gsap.timeline({
    // 発火前から見えているので、フォーカスが移っても終わらせない (AnimationController)
    data: { startsVisible: true },
    repeat: toProps.repeat ?? 0,
    repeatDelay: life * SETTLE_RATIO,
    scrollTrigger: {
      trigger,
      markers,
      ...triggerProps,
      // 画面の幅が変わったときなどは、測り直して今の姿に合わせる
      onRefresh: () => {
        layout = null;
        movers.forEach(mover => mover.draw());
      },
    },
  });

  if (stolen.length > 0) {
    timeline.to(
      stolen,
      {
        progress: 1,
        duration: life,
        ease: 'none',
        stagger: { ...stagger, from, each: each * EACH_SCALE },
        // 設定した後に文字の位置が変わっていることがあるため、動き出すときに測り直す
        onStart: () => {
          layout = null;
        },
      },
      toProps.delay ?? 0
    );
  }
  if (kept) {
    timeline.to(
      kept,
      { progress: 1, duration: life * SETTLE_RATIO, ease: 'power2.inOut' },
      `+=${life * PAUSE_RATIO}`
    );
  }
  return timeline;
};
