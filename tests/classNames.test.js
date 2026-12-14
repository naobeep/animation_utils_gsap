import { describe, expect, it } from 'vitest';
import { createClassNames } from '../src/scripts/modules/classNames';

const classes = [
  'text-animation',
  'au-delay2',
  'au-move-y',
  'delay-100',
  'duration-300',
  'large-text',
];

describe('createClassNames', () => {
  it('既定では接頭辞 au- の付いたクラスだけをユーティリティとして扱う', () => {
    const names = createClassNames({ classPrefix: 'au-', legacyClassNames: false });
    expect(names.utilities(classes).base).toEqual(['delay2', 'move-y']);
  });

  it('legacyClassNames では接頭辞の無いクラスもそのまま扱う', () => {
    const names = createClassNames({ classPrefix: 'au-', legacyClassNames: true });
    expect(names.utilities(classes).base).toEqual([
      'text-animation',
      'delay2',
      'move-y',
      'delay-100',
      'duration-300',
      'large-text',
    ]);
  });

  it('classPrefix を変更できる', () => {
    const names = createClassNames({ classPrefix: 'x-', legacyClassNames: false });
    expect(names.utilities(['x-delay1', 'au-delay2']).base).toEqual(['delay1']);
    expect(names.char).toBe('x-char');
    expect(names.cover).toBe('x-cover');
  });

  it('自動生成クラスには接頭辞が付き、legacyClassNames では旧クラス名も付く', () => {
    const current = createClassNames({ classPrefix: 'au-', legacyClassNames: false });
    expect(current.list('cover')).toEqual(['au-cover']);
    expect(current.selector('animationTarget')).toBe('.au-animation-target');

    const legacy = createClassNames({ classPrefix: 'au-', legacyClassNames: true });
    expect(legacy.list('cover')).toEqual(['au-cover', 'cover']);
    expect(legacy.selector('animationTarget')).toBe(
      '.au-animation-target,.animation-target'
    );
    // 4.x に存在しなかったクラスには旧クラス名を付けない
    expect(legacy.list('word')).toEqual(['au-word']);
  });
});
