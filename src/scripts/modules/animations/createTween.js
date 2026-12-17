/**
 * テキスト・ボックスのアニメーション (スクロールで発火する GSAP の tween) を作る
 */
import { gsap } from '../gsap';
import {
  prefersReducedMotion,
  toReducedMotionProps,
} from '../reducedMotion';

/**
 * 終了時の位置・姿。ユーティリティで変えた開始時の値から、元に戻す
 */
const RESTING_TRANSFORM = {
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
 * 現れるアニメーションの終了時の値
 * (消えるアニメーションは、透明度を toProps の autoAlpha に任せて RESTING_TRANSFORM を使う)
 */
const RESTING_STATE = { opacity: 1, ...RESTING_TRANSFORM };

/**
 * 現れるアニメーションの開始時の透明度を、autoAlpha から opacity に置き換える
 *
 * autoAlpha: 0 は visibility: hidden も付けるため、発火前の要素が読み上げの対象から外れ、
 * 中のリンクなどにも Tab で移れなくなる。opacity なら見た目は同じまま、どちらも妨げない。
 * 消えるアニメーション (fade / leave-) は、消した後に隠すのが目的なので autoAlpha のままにする。
 * @param {Object} fromProps
 * @param {Object} toProps
 * @returns {{ fromProps: Object, toProps: Object }}
 */
const keepAccessible = (fromProps, toProps) => {
  if ('autoAlpha' in toProps || !('autoAlpha' in fromProps)) {
    return { fromProps, toProps };
  }
  const { autoAlpha, ...rest } = fromProps;
  return { fromProps: { ...rest, opacity: autoAlpha }, toProps };
};

/**
 * getProps で作ったプロパティを、GSAP の fromTo に渡す値に組み立てる
 * (動きを減らす設定の利用者には、フェードだけにする)
 * @param {import('../utilities/define').UtilityProps} props
 * @param {number} duration 時間 (秒。ユーティリティの duration で上書きされる)
 * @returns {{ fromVars: Object, toVars: Object, staggerProps: Object,
 *   triggerProps: Object, startsVisible: boolean }}
 *   toVars には stagger と scrollTrigger を含めない
 */
export const buildTweenVars = (props, duration) => {
  const reduced = prefersReducedMotion() ? toReducedMotionProps(props) : props;
  const { staggerProps, triggerProps } = reduced;
  const { fromProps, toProps } = keepAccessible(reduced.fromProps, reduced.toProps);
  const resting = 'autoAlpha' in toProps ? RESTING_TRANSFORM : RESTING_STATE;
  return {
    fromVars: { ...fromProps },
    toVars: { ...resting, duration, ...toProps },
    staggerProps,
    triggerProps,
    // 消えるアニメーションは発火前から見えているので、フォーカスが移っても終わらせない (AnimationController)
    startsVisible: 'autoAlpha' in toProps,
  };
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
  const { fromVars, toVars, staggerProps, triggerProps, startsVisible } =
    buildTweenVars(props, duration);

  return gsap.fromTo(targets, fromVars, {
    ...toVars,
    stagger: { ...staggerProps },
    scrollTrigger: { trigger, markers, ...triggerProps },
    data: { startsVisible },
  });
};
