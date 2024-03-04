export class SplittingText {
  /**
   * セレクタで指定した要素のtextContentを取得し、1文字ずつspanで区切ります。
   * @param {string} target テキストを分割する要素のセレクタです。
   */
  constructor(target) {
    this.targets = document.querySelectorAll(target);
    this._splittingTextHandler();
  }
  _splittingTextHandler() {
    this.targets.forEach(el => {
      this._addAriaLabel(el);
      const textArr = this._splitText(el.textContent);
      const accu = this._textReduce(textArr);
      el.innerHTML = this._addAriaHidden(accu);
    });
  }
  _addAriaLabel(el) {
    el.setAttribute('aria-label', el.innerText);
  }
  _splitText(textContent) {
    return textContent
      .replace(/\r?\n/g, '')
      .replace(/ {2,}/g, ' ')
      .trim()
      .split('');
  }
  _textReduce(textArr) {
    return textArr.reduce((accu, curr) => {
      curr = curr === ' ' ? '&nbsp;' : curr;
      return `${accu}<span class="char">${curr}</span>`;
    }, '');
  }
  _addAriaHidden(accu) {
    return `<span aria-hidden="true">
        ${accu}
      </span>`;
  }
}
