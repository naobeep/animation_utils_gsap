/*!
 * animation.utils 4.3.0
 * https://github.com/naobeep/animation_utils_gsap
 *
 * @author: naobeep
 */

import { setTextAnimation } from './modules/animationModules/setTextAnimation.module';
import {
  setBoxAnimation,
  wrapBoxAnimationTargets,
} from './modules/animationModules/setBoxAnimation.module';
import { Wipes } from './modules/wipes/wipes';
import { getSettings } from './modules/initialize/getSettings.module';
import {
  setStyle,
  resolveStyleOptions,
} from './modules/initialize/index';
import { start } from 'pace-js';
import { createClassNames } from './modules/classNames';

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
    console.log('Skipping loading animation');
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

    try {
      new Wipes(this.settings);
      setBoxAnimation(this.settings);
      setTextAnimation(this.settings);
    } catch (error) {
      console.error('Failed to apply animations:', error);
    }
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
   * @public
   */
  destroy() {
    this.cleanupObserver();
    this.initialized = false;
  }
}
