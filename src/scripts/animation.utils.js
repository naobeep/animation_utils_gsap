// animation.utils
// バージョン等のヘッダーコメントは、ビルド時に vite.lib.config.js で出力の先頭に付ける
// (バージョンは package.json で管理する)

import { setTextAnimation } from './modules/animations/textAnimation';
import {
  setBoxAnimation,
  wrapBoxAnimationTargets,
} from './modules/animations/boxAnimation';
import { setWipeAnimation } from './modules/animations/wipe/wipeAnimation';
import {
  setBoxGroupAnimation,
  groupChildrenSelector,
} from './modules/animations/boxGroupAnimation';
import { getSettings } from './modules/settings';
import { setStyle, resolveStyleOptions } from './modules/styles/setStyle';
import { gsap } from './modules/gsap';
import { createClassNames } from './modules/classNames';
import {
  AnimationController,
  GroupController,
} from './modules/animationController';
import { PageLoading } from './modules/loading';

/**
 * アニメーションの種類と、その種類の要素にアニメーションを設定する処理
 * 各処理は、要素ごとのアニメーション ({ element, animation } の配列) を返す。
 * ボックスグループは、子要素ごとのアニメーションの後に、グループ全体 ({ element, members }) を返す。
 * @type {Array<{ type: 'wipe'|'box'|'boxGroup'|'text',
 *   apply: (settings: Object) => Array<{ element: HTMLElement,
 *     animation?: gsap.core.Animation, members?: HTMLElement[] }> }>}
 */
const ANIMATION_TYPES = [
  { type: 'wipe', apply: setWipeAnimation },
  { type: 'box', apply: setBoxAnimation },
  { type: 'boxGroup', apply: setBoxGroupAnimation },
  { type: 'text', apply: setTextAnimation },
];

/** ローディングが終わってからアニメーションを設定するまでの待ち時間 (ms) */
const APPLY_DELAY_MS = 10;

/**
 * 生成した CSS で隠した要素を、強制的に表示する CSS を作る
 * (アニメーションの設定に失敗した要素が、隠れたままにならないようにする)
 * @param {Array<'wipe'|'box'|'boxGroup'|'text'>} types 表示する種類
 * @param {ReturnType<typeof createClassNames>} classNames
 * @returns {string}
 */
const createRevealCss = (types, classNames) => {
  const visible = 'opacity:1!important;visibility:visible!important';
  const rules = {
    wipe: `.${classNames.wipeItem}{${visible}}.${classNames.cover}{display:none!important}`,
    box: `.box-animation{${visible}}`,
    boxGroup: `${groupChildrenSelector(classNames)}{${visible}}`,
    text: `.text-animation,.${classNames.char}{${visible}}`,
  };
  return types.map(type => rules[type]).join('');
};

/**
 * スクロールに合わせて要素をアニメーションさせる
 *
 * 生成すると、スタイルを追加してローディング画面を出し、読み込みが終わったら
 * .text-animation / .box-animation / .wipe の要素にアニメーションを設定する。
 * @class
 */
export class AnimationUtils {
  /**
   * @param {Object} userSettings 設定 (既定値は modules/settings.js の defaultSettings)
   */
  constructor(userSettings = {}) {
    /** @private */
    this.settings = getSettings(userSettings);

    /** @private */
    this.classNames = createClassNames(this.settings);

    /** @private */
    this.initialized = false;

    /** @private */
    this.animationsApplied = false;

    /**
     * ローディング画面とフェードイン
     * @private
     */
    this.loading = new PageLoading({
      useLoading: this.settings.useLoading,
      loadedClass: this.classNames.loaded,
      onDone: () => this.applyAnimationsLater(),
    });

    /**
     * 作成した GSAP のアニメーションと ScrollTrigger をまとめて管理する
     * @private
     */
    this.gsapContext = null;

    /**
     * 要素ごとのアニメーションの操作 (要素 → AnimationController)
     * @private
     * @type {Map<HTMLElement, AnimationController>}
     */
    this.animations = new Map();

    /**
     * 発火前の要素にフォーカスが移ったら表示する (document の focusin で受ける)
     * @private
     */
    this.handleFocusIn = event => this.revealFocused(event.target);

    /** @private */
    this.resolveReady = () => {};

    /**
     * アニメーションの設定が終わると解決する Promise (値はこのインスタンス)
     * ローディング完了後に非同期で設定されるため、get() はこれを待ってから使う。
     * 設定に失敗した場合や、設定前に destroy() した場合も解決する。
     * @type {Promise<AnimationUtils>}
     * @public
     */
    this.ready = new Promise(resolve => {
      this.resolveReady = () => resolve(this);
    });

    this.initialize();
  }

  /**
   * スタイルを追加し、ローディングを始める (生成時に呼ばれる)
   * @returns {AnimationUtils}
   * @public
   */
  initialize() {
    if (this.initialized) return this;

    try {
      setStyle(resolveStyleOptions(this.settings), this.classNames);
      // レイアウトが変わりうるラップは、ページが表示される前に済ませておく
      wrapBoxAnimationTargets(this.settings);
      this.loading.start();
      this.initialized = true;
    } catch (error) {
      console.error('Animation initialization failed:', error);
      // 生成した CSS で隠れたままにならないよう、すべて表示する
      this.revealElements(ANIMATION_TYPES.map(({ type }) => type));
      this.loading.finish({ force: true });
      this.resolveReady();
    }

    return this;
  }

  /**
   * 少し待ってからアニメーションを設定する (ローディングが終わったときに呼ばれる)
   * @returns {Promise<AnimationUtils>}
   * @private
   */
  async applyAnimationsLater() {
    await new Promise(resolve => setTimeout(resolve, APPLY_DELAY_MS));
    try {
      this.applyAnimations();
    } catch (error) {
      console.error('Finalization failed:', error);
    }
    return this;
  }

  /**
   * すべての種類のアニメーションを設定する
   * @returns {AnimationUtils}
   * @private
   */
  applyAnimations() {
    // DOM の書き換え(ラップ・文字分割)を伴うため、二重に適用しない
    if (this.animationsApplied) return this;
    this.animationsApplied = true;

    // destroy() でまとめて破棄できるよう、GSAP のコンテキスト内で作成する
    this.gsapContext = gsap.context(() => {
      // 1種類が失敗しても他の種類は設定できるよう、種類ごとに処理する
      ANIMATION_TYPES.forEach(({ type, apply }) => {
        try {
          apply(this.settings).forEach(({ element, animation, members }) =>
            members
              ? this.registerGroup(element, members)
              : this.register(element, animation)
          );
        } catch (error) {
          console.error(`Failed to apply ${type} animations:`, error);
          // 生成した CSS で隠れたままにならないよう、失敗した種類の要素を表示する
          this.revealElements([type]);
        }
      });
    });
    document.addEventListener('focusin', this.handleFocusIn);
    this.resolveReady();
    return this;
  }

  /**
   * フォーカスが移った要素を含むアニメーションのうち、発火前で見えないものを表示する
   *
   * 発火前の要素は透明なので、Tab などで中のリンクに移ると、見えない場所にフォーカスがある状態になる。
   * ブラウザはフォーカスした要素を画面内にスクロールするが、発火地点に届かないこともあるため、ここで表示する。
   * @param {EventTarget|null} target フォーカスが移った要素
   * @private
   */
  revealFocused(target) {
    for (let node = target; node instanceof Element; node = node.parentElement) {
      this.animations.get(node)?._reveal();
    }
  }

  /**
   * 要素のアニメーションを、get() で取得できるように登録する
   * @param {HTMLElement} element
   * @param {gsap.core.Animation} animation
   * @private
   */
  register(element, animation) {
    this.animations.set(
      element,
      new AnimationController(element, animation, {
        // 要素ごとに destroy() されたら管理から外す
        onDestroy: () => this.animations.delete(element),
      })
    );
  }

  /**
   * ボックスグループを、子要素のコントローラーをまとめて操作できるように登録する
   * (子要素は先に register() で登録しておく)
   * @param {HTMLElement} element グループの要素
   * @param {HTMLElement[]} members 子要素
   * @private
   */
  registerGroup(element, members) {
    this.animations.set(
      element,
      new GroupController(
        element,
        members.map(member => this.animations.get(member)).filter(Boolean),
        { onDestroy: () => this.animations.delete(element) }
      )
    );
  }

  /**
   * 要素のアニメーションを操作するコントローラーを取得する
   *
   * 対象は .text-animation / .box-animation / .wipe の要素と、.box-group の要素・その子要素。
   * .box-group を指定すると、子要素をまとめて操作するコントローラー (GroupController) を返す。
   * アニメーションはローディング完了後に設定されるので、ready を待ってから呼ぶ。
   * @example
   * const au = new AnimationUtils();
   * await au.ready;
   * au.get('#hero')?.pause();
   * @param {HTMLElement|string} target 要素、またはそのセレクタ
   * @returns {AnimationController|GroupController|undefined} 見つからない場合は undefined
   * @public
   */
  get(target) {
    const element =
      typeof target === 'string' ? document.querySelector(target) : target;
    return element ? this.animations.get(element) : undefined;
  }

  /**
   * アニメーションの設定に失敗した要素を、生成した CSS で隠れたままにしないよう強制的に表示する
   * @param {Array<'wipe'|'box'|'boxGroup'|'text'>} types 表示する種類
   * @returns {AnimationUtils}
   * @private
   */
  revealElements(types) {
    const style = document.createElement('style');
    style.textContent = createRevealCss(types, this.classNames);
    document.head.append(style);
    return this;
  }

  /**
   * ローディングの完了を待たずに、すぐアニメーションを設定する (テストなどで使う)
   * @returns {AnimationUtils}
   * @public
   */
  triggerAnimations() {
    this.loading.stopWatching();
    return this.applyAnimations();
  }

  /**
   * インスタンスを破棄する
   *
   * 作成した GSAP のアニメーションと ScrollTrigger を破棄し、GSAP が要素に付けた
   * インラインスタイルを元に戻す。ラップや文字分割による DOM の変更は元に戻さない。
   * DOM を二重に書き換えないよう、破棄したインスタンスでアニメーションを再適用することはできない。
   * @public
   */
  destroy() {
    // フェードインの途中で破棄しても、transition が残り続けないようにする
    this.loading.finish();
    document.removeEventListener('focusin', this.handleFocusIn);
    if (this.gsapContext) {
      this.gsapContext.revert();
      this.gsapContext = null;
    }
    this.animations.forEach(controller => controller._release());
    this.animations.clear();
    // 設定前に破棄した場合も、ready を待っている処理が止まらないようにする
    this.resolveReady();
    this.initialized = false;
  }
}
