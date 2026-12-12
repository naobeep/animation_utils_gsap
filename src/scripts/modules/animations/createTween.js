/**
 * テキスト・ボックスのアニメーション (スクロールで発火する GSAP の tween) を作る
 */
import { gsap } from '../gsap';
import {
  prefersReducedMotion,
  toReducedMotionProps,
} from '../reducedMotion';

/**
 * 終了時の値。ユーティリティで変えた開始時の値から、元の位置・姿に戻す
 */
const RESTING_STATE = {
  autoAlpha: 1,
  x: 0,
  y: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  rotation: 0,
  rotationX: 0,
  rotationY: 0,
};

/**
 * スクロールで発火するアニメーションを作る
 * @param {Object} options
 * @param {Element|Element[]} options.targets 動かす要素 (テキストは文字の配列)
 * @param {Element} options.trigger 発火地点の基準にする要素
 * @param {import('../utilities/define').UtilityProps} options.props getProps で作ったプロパティ
 * @param {number} options.duration 時間 (秒。ユーティリティの duration で上書きされる)
 * @param {boolean} options.markers 発火地点のマーカーを表示するか
 *   (marker ユーティリティで要素ごとに上書きできる)
 * @returns {gsap.core.Tween}
 */
export const createTween = ({ targets, trigger, props, duration, markers }) => {
  // 動きを減らす設定の利用者にはフェードだけを適用する
  const { fromProps, toProps, staggerProps, triggerProps } =
    prefersReducedMotion() ? toReducedMotionProps(props) : props;

  return gsap.fromTo(
    targets,
    { ...fromProps },
    {
      ...RESTING_STATE,
      duration,
      ...toProps,
      stagger: { ...staggerProps },
      scrollTrigger: { trigger, markers, ...triggerProps },
    }
  );
};
