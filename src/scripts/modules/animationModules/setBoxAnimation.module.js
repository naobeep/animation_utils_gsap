import { getProps } from './getProps.module';
import { setProps } from './setProps.module';

document.querySelectorAll('.box-animation').forEach(item => {
  item.outerHTML = `<div class="animation-target">${item.outerHTML}</div>`;
});

/**
 * ボックスアニメーションを設定する
 * @param {Object} settings アニメーション設定
 */
export const setBoxAnimation = (settings) => {
  // ターゲットラッパーを作成（一度だけ実行する初期化処理）
  const initializeBoxAnimations = (() => {
    let initialized = false;

    return () => {
      if (initialized) return;

      document.querySelectorAll('.box-animation').forEach(item => {
        // すでにアニメーションターゲット内にある場合はスキップ
        if (item.closest('.animation-target')) return;
        item.outerHTML = `<div class="animation-target">${item.outerHTML}</div>`;
      });

      initialized = true;
    };
  })();

  // 初期化を実行
  initializeBoxAnimations();

  // 各アニメーションターゲットに対してアニメーションを設定
  document.querySelectorAll('.animation-target').forEach(target => {
    const items = target.querySelectorAll('.box-animation');

    items.forEach(item => {
      const props = getProps(item, settings);

      setProps({
        animationItems: item,
        triggerTarget: target,
        props,
        settings,
        isText: false,  // ボックスアニメーションなのでfalseに修正
      });
    });
  });
};

// GSAPの初期設定（setProps.module.jsから移動）
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// プラグイン登録と設定
gsap.registerPlugin(ScrollTrigger);
gsap.config({
  nullTargetWarn: false,
});
