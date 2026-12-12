/**
 * ページの読み込み中の表示 (ローディング画面とフェードイン)
 *
 * 1. ローディング画面 (Pace) を出す。useLoading: false なら、すぐに読み込み済みにする
 * 2. 読み込みが終わると Pace が body に pace-done を付ける。それを見て onDone を呼ぶ
 * 3. body 直下の要素がフェードインし終わる頃に、body に loaded クラスを付ける
 *    (フェードインの transition は body 直下の要素すべてに付くため、
 *     終わったら外して要素自身の transition を上書きし続けないようにする)
 */
import { start as startPace } from 'pace-js';
import { getTransitionMs } from './transitionTime';

/** 読み込みが終わると body に付くクラス (Pace が付ける) */
const LOADING_DONE_CLASS = 'pace-done';

export class PageLoading {
  /** @type {MutationObserver|null} */
  #observer = null;

  /** @type {ReturnType<typeof setTimeout>|null} */
  #loadedTimer = null;

  #useLoading;

  #loadedClass;

  #onDone;

  /**
   * @param {Object} options
   * @param {boolean} options.useLoading ローディング画面を出すか
   * @param {string} options.loadedClass フェードインが終わったら body に付けるクラス
   * @param {() => void} options.onDone 読み込みが終わったときに呼ぶ
   */
  constructor({ useLoading, loadedClass, onDone }) {
    this.#useLoading = useLoading;
    this.#loadedClass = loadedClass;
    this.#onDone = onDone;
  }

  /** ローディング画面を出し (または飛ばし)、読み込みが終わるのを待つ */
  start() {
    this.#watch();
    if (this.#useLoading) {
      this.#startPace();
    } else {
      this.#markLoadingDone();
    }
  }

  /** 読み込みが終わるのを待つのをやめる (onDone は呼ばれなくなる) */
  stopWatching() {
    this.#observer?.disconnect();
    this.#observer = null;
  }

  /**
   * 待つのをやめ、ページをすぐに表示する
   * (初期化に失敗したときや破棄したときに、隠れたまま・transition が残ったままにしない)
   * @param {{ force?: boolean }} [options]
   *   force: フェードインを待っていなくても loaded クラスを付ける
   */
  finish({ force = false } = {}) {
    this.stopWatching();
    if (force) this.#markLoadingDone();
    if (force || this.#loadedTimer !== null) this.#markLoaded();
  }

  #watch() {
    this.stopWatching();
    this.#observer = new MutationObserver(() => {
      if (!document.body.classList.contains(LOADING_DONE_CLASS)) return;
      // 再度 class が変わっても多重に呼ばれないよう、検知した時点で監視を止める
      this.stopWatching();
      this.#scheduleLoaded();
      this.#onDone();
    });
    this.#observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  #startPace() {
    try {
      startPace();
    } catch (error) {
      console.warn('Loading animation failed to start:', error);
      this.#markLoadingDone();
    }
  }

  #markLoadingDone() {
    document.body.classList.add(LOADING_DONE_CLASS);
  }

  /** フェードインが終わる頃に loaded クラスを付ける */
  #scheduleLoaded() {
    clearTimeout(this.#loadedTimer);
    const child = [...document.body.children].find(
      element => !element.classList.contains('pace')
    );
    // 少し余裕を持たせて、フェードインが確実に終わってから付ける
    const ms = child ? getTransitionMs(child) + 50 : 0;
    this.#loadedTimer = setTimeout(() => this.#markLoaded(), ms);
  }

  #markLoaded() {
    clearTimeout(this.#loadedTimer);
    this.#loadedTimer = null;
    document.body.classList.add(this.#loadedClass);
  }
}
