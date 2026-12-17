/**
 * 要素ごとのアニメーションを操作する
 *
 * AnimationUtils#get() で取得する。利用者が直接 new することは想定していない。
 *
 * - pause(): その場で止める。play() するまで、スクロールしても動かない
 *   (発火前の要素なら、発火地点を通っても発火しない)
 * - play(): 再開する。止めている間に発火地点を通り過ぎていれば、そこから再生する
 * - scrub (スクロール量に連動) のアニメーションは、pause() でスクロールへの連動を止めて今の姿で固定し、
 *   play() で連動を戻して今のスクロール位置の姿に移る
 */
export class AnimationController {
  /** @type {HTMLElement} */
  #element;

  /** @type {gsap.core.Animation} */
  #animation;

  /** @type {() => void} */
  #onDestroy;

  #paused = false;

  #destroyed = false;

  /**
   * @param {HTMLElement} element 対象の要素
   * @param {gsap.core.Animation} animation その要素の GSAP の tween / timeline
   * @param {{ onDestroy?: () => void }} [options]
   *   onDestroy: destroy() されたときに呼ぶ (AnimationUtils が管理から外すため)
   */
  constructor(element, animation, { onDestroy = () => {} } = {}) {
    this.#element = element;
    this.#animation = animation;
    this.#onDestroy = onDestroy;
  }

  /** 対象の要素 */
  get element() {
    return this.#element;
  }

  /** pause() で止めているか */
  get paused() {
    return this.#paused;
  }

  /** 今まさに動いているか (発火前・再生後・停止中は false) */
  get playing() {
    return !this.#destroyed && this.#animation.isActive();
  }

  /** 進み具合 (0〜1)。repeat で繰り返す場合は、今の 1 回分の進み具合 */
  get progress() {
    return this.#animation.progress();
  }

  /** scrub (スクロール量に連動) のアニメーションか */
  get scrub() {
    return Boolean(this.#scrollTrigger?.vars.scrub);
  }

  /** destroy() 済みか */
  get destroyed() {
    return this.#destroyed;
  }

  get #scrollTrigger() {
    return this.#animation.scrollTrigger ?? null;
  }

  /**
   * その場で止める。play() するまで、スクロールしても動かない
   * @returns {AnimationController}
   */
  pause() {
    if (this.#destroyed || this.#paused) return this;
    this.#paused = true;

    this.#animation.pause();
    // 位置や姿を戻さずに、スクロールでの発火・連動を止める
    this.#scrollTrigger?.disable(false);
    return this;
  }

  /**
   * 止めたところから再開する
   * @returns {AnimationController}
   */
  play() {
    if (this.#destroyed || !this.#paused) return this;
    this.#paused = false;

    // 進捗を保ったまま有効に戻す。止めている間に発火地点を通り過ぎていれば、ScrollTrigger が再生を始める
    this.#scrollTrigger?.enable(false);

    // scrub はスクロール位置に合わせて ScrollTrigger が動かすので、ここでは再生しない
    // 再生の途中で止めたものは、続きから再生する (発火前のものは発火地点に来るまで待つ)
    if (!this.scrub && this.#animation.totalTime() > 0) {
      this.#animation.play();
    }
    return this;
  }

  /**
   * 最初から再生し直す。scrub のアニメーションは、今のスクロール位置の姿に合わせる
   * @returns {AnimationController}
   */
  restart() {
    if (this.#destroyed) return this;

    if (this.scrub) {
      if (this.#paused) this.play();
      return this;
    }

    this.#paused = false;
    this.#scrollTrigger?.enable(false);
    this.#animation.restart(true);
    return this;
  }

  /**
   * この要素のアニメーションを破棄し、アニメーションが終わった状態にする
   * ラップや文字分割による DOM の変更は元に戻さない。
   */
  destroy() {
    if (this.#destroyed) return;

    const scrollTrigger = this.#scrollTrigger;
    if (scrollTrigger) {
      // scrub で進捗を動かしている tween を止める (scrub でなければ 0 が返る)
      const scrubTween = scrollTrigger.getTween();
      if (scrubTween) scrubTween.kill();
      // pin を元に戻して ScrollTrigger を破棄する (アニメーション本体は次で終わらせる)
      scrollTrigger.kill(true, true);
    }
    this.#animation.progress(1).kill();

    this._release();
    this.#onDestroy();
  }

  /**
   * 発火前で見えない要素に、キーボードなどでフォーカスが移ったときに表示する
   * - 発火前なら、終わった姿にする (repeat で繰り返すものは再生を始める)
   * - 発火前から見えているもの (fade / steal) は、終わらせると逆に消えてしまうので何もしない
   * - 再生中・再生後のもの、scrub (スクロール位置で姿が決まる) のものは何もしない
   * - pause() で止めていても、見えない場所にフォーカスがある状態は避けたいので表示する
   * @private
   */
  _reveal() {
    if (this.#destroyed || this.scrub) return;
    if (this.#animation.data?.startsVisible) return;
    if (this.#animation.totalTime() > 0) return;

    if (this.#animation.repeat() === -1) {
      if (!this.#paused) this.#animation.play();
      else this.#animation.progress(1);
      return;
    }
    this.#animation.progress(1);
  }

  /**
   * AnimationUtils#destroy() でまとめて破棄されたときに、操作できない状態にする
   * @private
   */
  _release() {
    this.#destroyed = true;
    this.#paused = false;
  }
}

/**
 * ボックスグループ (.box-group) の子要素のアニメーションを、まとめて操作する
 *
 * AnimationUtils#get() でグループの要素を指定すると取得できる。
 * 子要素ごとの AnimationController に同じ操作を伝える (子要素を指定すれば 1 つずつ操作できる)。
 */
export class GroupController {
  /** @type {HTMLElement} */
  #element;

  /** @type {AnimationController[]} */
  #members;

  /** @type {() => void} */
  #onDestroy;

  #destroyed = false;

  /**
   * @param {HTMLElement} element グループの要素
   * @param {AnimationController[]} members 子要素ごとのコントローラー
   * @param {{ onDestroy?: () => void }} [options]
   */
  constructor(element, members, { onDestroy = () => {} } = {}) {
    this.#element = element;
    this.#members = members;
    this.#onDestroy = onDestroy;
  }

  /** グループの要素 */
  get element() {
    return this.#element;
  }

  /** 子要素ごとのコントローラー */
  get members() {
    return [...this.#members];
  }

  /** pause() で止めているか (すべての子要素を止めていれば true) */
  get paused() {
    return this.#members.every(member => member.paused);
  }

  /** いずれかの子要素が動いているか */
  get playing() {
    return this.#members.some(member => member.playing);
  }

  /** 子要素の進み具合 (0〜1) の平均 */
  get progress() {
    const total = this.#members.reduce((sum, member) => sum + member.progress, 0);
    return this.#members.length ? total / this.#members.length : 0;
  }

  /** scrub (スクロール量に連動) のアニメーションか */
  get scrub() {
    return this.#members.some(member => member.scrub);
  }

  /** destroy() 済みか */
  get destroyed() {
    return this.#destroyed;
  }

  /** @returns {GroupController} */
  pause() {
    if (!this.#destroyed) this.#members.forEach(member => member.pause());
    return this;
  }

  /** @returns {GroupController} */
  play() {
    if (!this.#destroyed) this.#members.forEach(member => member.play());
    return this;
  }

  /**
   * 最初から再生し直す (子要素は、最後に発火したときの順番と間隔で動く)
   * @returns {GroupController}
   */
  restart() {
    if (!this.#destroyed) this.#members.forEach(member => member.restart());
    return this;
  }

  /** 子要素のアニメーションをすべて破棄し、終わった状態にする */
  destroy() {
    if (this.#destroyed) return;
    this.#members.forEach(member => member.destroy());
    this._release();
    this.#onDestroy();
  }

  /**
   * フォーカスが移ったときの表示は、フォーカスのある子要素のコントローラーが受け持つ
   * (グループ全体を表示すると、画面の外の子要素まで動かずに出てしまう)
   * @private
   */
  _reveal() {}

  /** @private */
  _release() {
    this.#destroyed = true;
  }
}
