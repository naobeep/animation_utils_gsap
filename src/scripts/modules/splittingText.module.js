export class SplittingText {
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
      const removedBlankArr = this._removeBlank(textArr);
      el.innerHTML = removedBlankArr.reduce((acc, curr, i) => {
        curr = curr === ' ' ? '&nbsp;' : curr;
        return `${acc}<span class="char">${curr}</span>`;
      }, '');
    });
  }
}
