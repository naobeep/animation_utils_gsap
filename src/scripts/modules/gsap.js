/**
 * GSAP とプラグインの準備 (ライブラリの中で GSAP を使うときは、ここから import する)
 * ScrollTrigger の登録と設定を 1 か所にまとめる。
 */
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);
// 対象の無いアニメーション (要素の無いページなど) で警告を出さない
gsap.config({ nullTargetWarn: false });

export { gsap, ScrollTrigger };
