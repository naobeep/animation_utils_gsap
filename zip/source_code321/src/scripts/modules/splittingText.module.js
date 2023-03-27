export class SplittingText {
  /**
   * セレクタで指定した要素のtextContentを取得し、1文字ずつspanで区切ります。
   * @param {string} target テキストを分割する要素のセレクタです。
   */
  constructor(target) {
    this.target = document.querySelectorAll(target);
    this._splitText();
  }
  _splitText() {
    this.target.forEach(el => {
      const textArr = el.textContent
        .replace(/\r?\n/g, '')
        .replace(/ {2,}/g, ' ')
        .trim()
        .split('');
      el.innerHTML = textArr.reduce((acc, curr) => {
        curr = curr === ' ' ? '&nbsp;' : curr;
        return `${acc}<span class="char">${curr}</span>`;
      }, '');
    });
  }
}
