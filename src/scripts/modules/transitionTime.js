/**
 * CSS の時間 ("1s", "300ms") をミリ秒にする
 * @param {string} value
 * @returns {number}
 */
const toMs = value => {
  const number = parseFloat(value);
  if (Number.isNaN(number)) return 0;
  return value.trim().endsWith('ms') ? number : number * 1000;
};

/**
 * 要素の transition が終わるまでの時間 (delay を含む最長のもの) をミリ秒で返す
 * @param {Element} element
 * @returns {number}
 */
export const getTransitionMs = element => {
  const style = getComputedStyle(element);
  const durations = style.transitionDuration.split(',').map(toMs);
  const delays = style.transitionDelay.split(',').map(toMs);
  // 値の数が違う場合、CSS と同じく短い方を繰り返して対応させる
  const count = Math.max(durations.length, delays.length);
  let longest = 0;
  for (let i = 0; i < count; i++) {
    const total =
      durations[i % durations.length] + delays[i % delays.length];
    longest = Math.max(longest, total);
  }
  return longest;
};
