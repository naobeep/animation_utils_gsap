// animation.utils
// バージョン等のヘッダーコメントは、ビルド時に vite.lib.config.js で出力の先頭に付ける
// (バージョンは package.json で管理する)

import { setTextAnimation } from './modules/animationModules/setTextAnimation.module';
import {
  setBoxAnimation,
  wrapBoxAnimationTargets,
} from './modules/animationModules/setBoxAnimation.module';
import { setWipeAnimation } from './modules/wipes/wipes';
import { getSettings } from './modules/initialize/getSettings.module';
import {
  setStyle,
  resolveStyleOptions,
} from './modules/initialize/index';
import { start } from 'pace-js';
import { gsap } from 'gsap';
import { createClassNames } from './modules/classNames';
import { AnimationController } from './modules/animationController';
import { getTransitionMs } from './modules/transitionTime';

/**
 * AnimationUtils - A class for managing animations and loading state
 * @class
 */
export class AnimationUtils {
  /**
   * Creates an instance of AnimationUtils
   * @param {Object} userSettings - User configuration settings
   */
  constructor(userSettings = {}) {
    /** @private */
    this.settings = getSettings(userSettings);

    /** @private */
    this.initialized = false;

    /** @private */
    this.observer = null;

    /** @private */
    this.animationsApplied = false;

    /**
     * ローディング後のフェードインが終わったら loaded クラスを付けるタイマー
     * @private
     */
    this.loadedTimer = null;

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
   * Initializes the animation utilities
   * @returns {AnimationUtils} - Instance for chaining
   * @public
   */
  initialize() {
    if (this.initialized) return this;

    try {
      setStyle(
        resolveStyleOptions(this.settings),
        createClassNames(this.settings)
      );
      // レイアウトが変わりうるラップは、ページが表示される前に済ませておく
      wrapBoxAnimationTargets(this.settings);
      this.setupLoadingObserver();
      this.initializeLoading();

      this.initialized = true;
    } catch (error) {
      console.error('Animation initialization failed:', error);
      // 生成した CSS で隠れたままにならないよう、すべて表示する
      this.revealElements(['wipe', 'box', 'text']);
      document.body.classList.add('pace-done');
      this.markLoaded();
      this.resolveReady();
    }

    return this;
  }

  /**
   * Handles the initial loading state based on settings
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  initializeLoading() {
    return this.settings.useLoading ? this.startLoading() : this.skipLoading();
  }

  /**
   * Starts the loading animation
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  startLoading() {
    try {
      start();
    } catch (error) {
      console.warn('Loading animation failed to start:', error);
      this.skipLoading();
    }
    return this;
  }

  /**
   * Skips the loading animation by marking it as complete
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  skipLoading() {
    document.body.classList.add('pace-done');
    return this;
  }

  /**
   * Applies all animations defined in the settings
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  applyAnimations() {
    // DOM の書き換え(ラップ・文字分割)を伴うため、二重に適用しない
    if (this.animationsApplied) return this;
    this.animationsApplied = true;

    // 1種類が失敗しても他の種類は設定できるよう、種類ごとに処理する
    // 各処理は、要素ごとのアニメーション ({ element, animation } の配列) を返す
    const steps = [
      ['wipe', setWipeAnimation],
      ['box', setBoxAnimation],
      ['text', setTextAnimation],
    ];
    // destroy() でまとめて破棄できるよう、GSAP のコンテキスト内で作成する
    this.gsapContext = gsap.context(() => {
      steps.forEach(([type, apply]) => {
        try {
          apply(this.settings).forEach(({ element, animation }) =>
            this.animations.set(
              element,
              new AnimationController(element, animation, {
                // 要素ごとに destroy() されたら管理から外す
                onDestroy: () => this.animations.delete(element),
              })
            )
          );
        } catch (error) {
          console.error(`Failed to apply ${type} animations:`, error);
          // 生成した CSS で隠れたままにならないよう、失敗した種類の要素を表示する
          this.revealElements([type]);
        }
      });
    });
    this.resolveReady();
    return this;
  }

  /**
   * 要素のアニメーションを操作するコントローラーを取得する
   *
   * 対象は .text-animation / .box-animation / .wipe の要素。
   * アニメーションはローディング完了後に設定されるので、ready を待ってから呼ぶ。
   * @example
   * const au = new AnimationUtils();
   * await au.ready;
   * au.get('#hero')?.pause();
   * @param {HTMLElement|string} target 要素、またはそのセレクタ
   * @returns {AnimationController|undefined} 見つからない場合は undefined
   * @public
   */
  get(target) {
    const element =
      typeof target === 'string' ? document.querySelector(target) : target;
    return element ? this.animations.get(element) : undefined;
  }

  /**
   * アニメーションの設定に失敗した要素を、生成した CSS で隠れたままにしないよう強制的に表示する
   * @param {Array<'wipe'|'box'|'text'>} types 表示する種類
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  revealElements(types) {
    const names = createClassNames(this.settings);
    const visible = 'opacity:1!important;visibility:visible!important';
    const rules = {
      wipe: `.${names.wipeItem}{${visible}}.${names.cover}{display:none!important}`,
      box: `.box-animation{${visible}}`,
      text: `.text-animation,.${names.char}{${visible}}`,
    };

    const style = document.createElement('style');
    style.textContent = types.map(type => rules[type]).join('');
    document.head.append(style);
    return this;
  }

  /**
   * Creates a promise that resolves after a specified delay
   * @param {number} delayMs - Delay in milliseconds
   * @returns {Promise<void>} - Promise that resolves after the delay
   * @private
   */
  delay(delayMs) {
    return new Promise(resolve => setTimeout(resolve, delayMs));
  }

  /**
   * Completes the initialization process after loading is done
   * @param {number} [delayMs=10] - Delay before applying animations
   * @returns {Promise<AnimationUtils>} - Promise resolving to this instance
   * @private
   */
  async finalizeInitialization(delayMs = 10) {
    try {
      await this.delay(delayMs);
      this.applyAnimations();
      this.cleanupObserver();
    } catch (error) {
      console.error('Finalization failed:', error);
    }
    return this;
  }

  /**
   * Cleans up the mutation observer
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  cleanupObserver() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    return this;
  }

  /**
   * Sets up an observer to watch for loading completion
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  setupLoadingObserver() {
    // Cleanup any existing observer first
    this.cleanupObserver();

    this.observer = new MutationObserver(mutations => {
      const loadingCompleted = mutations.some(mutation =>
        mutation.target.classList.contains('pace-done')
      );

      if (loadingCompleted) {
        // 遅延の間に再度 class が変わっても多重に呼ばれないよう、検知した時点で監視を止める
        this.cleanupObserver();
        this.scheduleLoaded();
        this.finalizeInitialization();
      }
    });

    this.observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return this;
  }

  /**
   * ローディング後のフェードインが終わる頃に loaded クラスを付ける
   *
   * フェードインの transition は body 直下の要素すべてに付くため、
   * 終わったら外して要素自身の transition を上書きし続けないようにする。
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  scheduleLoaded() {
    clearTimeout(this.loadedTimer);
    const child = [...document.body.children].find(
      element => !element.classList.contains('pace')
    );
    // 少し余裕を持たせて、フェードインが確実に終わってから外す
    const ms = child ? getTransitionMs(child) + 50 : 0;
    this.loadedTimer = setTimeout(() => this.markLoaded(), ms);
    return this;
  }

  /**
   * ローディング後のフェードインが終わったことを示す loaded クラスを body に付ける
   * @returns {AnimationUtils} - Instance for chaining
   * @private
   */
  markLoaded() {
    clearTimeout(this.loadedTimer);
    this.loadedTimer = null;
    document.body.classList.add(createClassNames(this.settings).loaded);
    return this;
  }

  /**
   * Manually triggers animations (useful for testing or direct invocation)
   * @returns {AnimationUtils} - Instance for chaining
   * @public
   */
  triggerAnimations() {
    this.cleanupObserver();
    return this.applyAnimations();
  }

  /**
   * Destroys the instance, cleaning up resources
   *
   * 作成した GSAP のアニメーションと ScrollTrigger を破棄し、GSAP が要素に付けた
   * インラインスタイルを元に戻す。ラップや文字分割による DOM の変更は元に戻さない。
   * DOM を二重に書き換えないよう、破棄したインスタンスでアニメーションを再適用することはできない。
   * @public
   */
  destroy() {
    this.cleanupObserver();
    // フェードインの途中で破棄しても、transition が残り続けないようにする
    if (this.loadedTimer) this.markLoaded();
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
