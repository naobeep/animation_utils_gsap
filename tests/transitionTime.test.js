import { describe, expect, it } from 'vitest';
import { getTransitionMs } from '../src/scripts/modules/transitionTime';

const elementWith = transition => {
  const element = document.createElement('div');
  element.style.transition = transition;
  document.body.append(element);
  return element;
};

describe('getTransitionMs', () => {
  it('transition が無ければ 0', () => {
    expect(getTransitionMs(document.createElement('div'))).toBe(0);
  });

  it('秒とミリ秒を扱い、delay を含めた最長の時間を返す', () => {
    expect(getTransitionMs(elementWith('opacity 1s'))).toBe(1000);
    expect(getTransitionMs(elementWith('opacity 300ms 0.2s, color 400ms'))).toBe(
      500
    );
  });
});
