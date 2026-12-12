// settings.html: イージングのグラフ (横軸が時間、縦軸が進み具合)
// 見本のアニメーションの進み具合に合わせて、グラフ上の点を動かす

const SVG_NS = 'http://www.w3.org/2000/svg';
const WIDTH = 200;
const HEIGHT = 140;
const PADDING = { top: 12, right: 10, bottom: 18, left: 10 };
const SAMPLES = 120;

/**
 * SVG の要素を作る
 * @param {string} tag
 * @param {Object<string, string|number>} attributes
 */
const svgElement = (tag, attributes = {}) => {
  const element = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, String(value))
  );
  return element;
};

/**
 * イージングの値の範囲 (0〜1 を必ず含む)。左右のグラフで縦軸をそろえるために使う
 * @param {Array<(t: number) => number>} eases
 * @returns {[number, number]}
 */
export const easeRange = eases => {
  const values = eases.flatMap(ease =>
    Array.from({ length: SAMPLES + 1 }, (_, i) => ease(i / SAMPLES))
  );
  return [Math.min(0, ...values), Math.max(1, ...values)];
};

/**
 * イージングのグラフを作る
 * @returns {{ element: SVGSVGElement,
 *   draw: (ease: (t: number) => number, range: [number, number]) => void,
 *   setProgress: (progress: number) => void }}
 */
export const createEaseGraph = () => {
  const element = svgElement('svg', {
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    class: 'ease-graph',
    role: 'img',
  });
  const guides = svgElement('g', { class: 'ease-graph-guides' });
  const curve = svgElement('path', { class: 'ease-graph-curve' });
  const dot = svgElement('circle', { class: 'ease-graph-dot', r: 4 });
  const timeLabel = svgElement('text', {
    class: 'ease-graph-label',
    x: WIDTH - PADDING.right,
    y: HEIGHT - 4,
    'text-anchor': 'end',
  });
  timeLabel.textContent = '時間 →';
  element.append(guides, curve, dot, timeLabel);

  let currentEase = t => t;
  let toX = t => t;
  let toY = v => v;

  const draw = (ease, [min, max]) => {
    currentEase = ease;
    const innerWidth = WIDTH - PADDING.left - PADDING.right;
    const innerHeight = HEIGHT - PADDING.top - PADDING.bottom;
    toX = t => PADDING.left + t * innerWidth;
    toY = v => PADDING.top + ((max - v) / (max - min)) * innerHeight;

    // 0 (始まりの位置) と 1 (終わりの位置) の目安の線
    guides.replaceChildren(
      ...[0, 1].flatMap(value => {
        const y = toY(value);
        // 曲線と重ならないよう、「始まり」は右端 (曲線は終わりの側にいる)、「終わり」は左端に置く
        const label = svgElement('text', {
          class: 'ease-graph-label',
          x: value === 0 ? WIDTH - PADDING.right : PADDING.left + 2,
          y: y - 3,
          'text-anchor': value === 0 ? 'end' : 'start',
        });
        label.textContent = value === 0 ? '始まり' : '終わり';
        return [
          svgElement('line', { x1: toX(0), x2: toX(1), y1: y, y2: y }),
          label,
        ];
      })
    );

    const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const t = i / SAMPLES;
      return `${toX(t).toFixed(1)},${toY(ease(t)).toFixed(1)}`;
    });
    curve.setAttribute('d', `M${points.join('L')}`);
    element.setAttribute('aria-label', 'イージングのグラフ');
  };

  const setProgress = progress => {
    const t = Math.min(1, Math.max(0, progress));
    dot.setAttribute('cx', toX(t).toFixed(1));
    dot.setAttribute('cy', toY(currentEase(t)).toFixed(1));
  };

  return { element, draw, setProgress };
};
