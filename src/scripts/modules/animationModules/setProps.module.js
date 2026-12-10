import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger.js';
import {
  prefersReducedMotion,
  toReducedMotionProps,
} from '../reducedMotion';
gsap.registerPlugin(ScrollTrigger);

gsap.config({
  nullTargetWarn: false,
});

/**
 * GSAPアニメーションにプロパティを設定する
 * @param {Object} config アニメーション設定オブジェクト
 * @param {NodeList|HTMLElement} config.animationItems アニメーション対象要素
 * @param {HTMLElement} config.triggerTarget スクロールトリガー要素
 * @param {Object} config.props アニメーションプロパティ
 * @param {Object} config.settings 全体設定
 * @param {boolean} [config.isText=true] テキストアニメーションか否か
 * @returns {gsap.core.Tween} 作成したアニメーション
 */
export const setProps = ({
  animationItems,
  triggerTarget,
  props: rawProps,
  settings,
  isText = true,
}) => {
  const { duration, markers, boxMarkers } = settings;

  // 動きを減らす設定の利用者にはフェードだけを適用する
  const props = prefersReducedMotion()
    ? toReducedMotionProps(rawProps)
    : rawProps;

  // 基本的なターゲットプロパティ
  const baseToProps = {
    autoAlpha: 1,
    x: 0,
    y: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    duration: duration,
  };

  // GSAPアニメーションを設定
  return gsap.fromTo(
    animationItems,
    { ...props.fromProps },
    {
      ...baseToProps,
      ...props.toProps,
      stagger: { ...props.staggerProps },
      scrollTrigger: {
        trigger: triggerTarget,
        // 全体設定を既定値とし、marker ユーティリティ(triggerProps.markers)で個別に上書きできるようにする
        markers: isText ? markers : boxMarkers,
        ...props.triggerProps,
      },
    }
  );
};
