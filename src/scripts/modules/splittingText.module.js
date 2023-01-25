export class SplittingText {
  /**
   * セレクタで指定した要素のtextContentを取得し、1文字ずつspanで区切ります。
   * @param {string} target テキストを分割する要素のセレクタです。
   */
  constructor(target) {
    this.target = document.querySelectorAll(target);
    this._splitText();
  }
  _removeBlank(textArray) {
    let previous;
    const removedBlankArr = [];
    for (const char of textArray) {
      if (char === '\n' || (char === ' ' && char === previous)) continue;
      removedBlankArr.push(char);
      previous = char;
    }
    return removedBlankArr;
  }
  _splitText() {
    this.target.forEach(el => {
      var _a;
      const textArr =
        (_a = el.textContent) === null || _a === void 0
          ? void 0
          : _a.trim().split('');
      el.innerHTML = this._removeBlank(textArr).reduce((acc, curr) => {
        curr = curr === ' ' ? '&nbsp;' : curr;
        return `${acc}<span class="char">${curr}</span>`;
      }, '');
    });
  }
}
