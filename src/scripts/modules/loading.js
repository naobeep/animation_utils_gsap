/**
 * ページの読み込み中の表示 (ローディング画面とフェードイン)
 *
 * 1. ローディング画面 (Pace) を出す。useLoading: false なら、すぐに読み込み済みにする
 * 2. 読み込みが終わると Pace が body に pace-done を付ける。それを見て onDone を呼ぶ
 * 3. body 直下の要素がフェードインし終わる頃に、body に loaded クラスを付ける
 *    (フェードインの transition は body 直下の要素すべてに付くため、
 *     終わったら外して要素自身の transition を上書きし続けないようにする)
 *
 * ローディング中はスクリーンリーダーにも伝わるよう、body に aria-busy を付け、
 * ローダー (.pace-progress) をプログレスバー (role="progressbar") として読み上げさせる。
 */
import { start as startPace } from 'pace-js';
import { getTransitionMs } from './transitionTime';

/** 読み込みが終わると body に付くクラス (Pace が付ける) */
const LOADING_DONE_CLASS = 'pace-done';

/** 進み具合を表示する要素 (Pace が作り、data-progress-text に "42%" のように進み具合を書く) */
const PROGRESS_SELECTOR = '.pace .pace-progress';

/**
 * ローダーの読み上げ用の名前 (ページの言語に合わせる)
 * @returns {string}
 */
const loaderLabel = () =>
  /^ja\b/i.test(document.documentElement.lang) ? '読み込み中' : 'Loading';

export class PageLoading {
  /** @type {MutationObserver|null} */
  #observer = null;

  /**
   * ローダーの進み具合を読み上げ用の属性に写す監視
   * @type {MutationObserver|null}
   */
  #progressObserver = null;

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
    this.#endAnnouncing();
    if (force) this.#markLoadingDone();
    if (force || this.#loadedTimer !== null) this.#markLoaded();
  }

  #watch() {
    this.stopWatching();
    this.#observer = new MutationObserver(() => {
      if (!document.body.classList.contains(LOADING_DONE_CLASS)) return;
      // 再度 class が変わっても多重に呼ばれないよう、検知した時点で監視を止める
      this.stopWatching();
      this.#endAnnouncing();
      this.#scheduleLoaded();
      this.#onDone();
    });
    this.#observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  #startPace() {
    this.#startAnnouncing();
    try {
      startPace();
    } catch (error) {
      console.warn('Loading animation failed to start:', error);
      this.#endAnnouncing();
      this.#markLoadingDone();
    }
  }

  /**
   * ローディング中であることを、スクリーンリーダーに伝え始める
   * (Pace はローダーを作り直さず、進み具合の属性だけを書き換えるので、それを写し続ける)
   */
  #startAnnouncing() {
    document.body.setAttribute('aria-busy', 'true');
    this.#progressObserver?.disconnect();
    this.#progressObserver = new MutationObserver(() => this.#describeProgress());
    this.#progressObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-progress-text'],
    });
    this.#describeProgress();
  }

  /** ローダーをプログレスバーとして読み上げられるようにし、今の進み具合を写す */
  #describeProgress() {
    const progress = document.querySelector(PROGRESS_SELECTOR);
    if (!progress) return;
    if (progress.getAttribute('role') !== 'progressbar') {
      progress.setAttribute('role', 'progressbar');
      progress.setAttribute('aria-label', loaderLabel());
      progress.setAttribute('aria-valuemin', '0');
      progress.setAttribute('aria-valuemax', '100');
    }
    const value = parseInt(progress.getAttribute('data-progress-text') ?? '', 10);
    if (!Number.isNaN(value) && progress.getAttribute('aria-valuenow') !== String(value)) {
      progress.setAttribute('aria-valuenow', String(value));
    }
  }

  /** ローディング中であることを伝えるのをやめる */
  #endAnnouncing() {
    this.#progressObserver?.disconnect();
    this.#progressObserver = null;
    document.body.removeAttribute('aria-busy');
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
