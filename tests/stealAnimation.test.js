import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  keptIndexOf,
  parseSteal,
} from '../src/scripts/modules/animations/stealAnimation';

describe('parseSteal', () => {
  it('steal と、残す文字の番号を読む', () => {
    expect(parseSteal(['move-y', 'steal'])).toEqual({ keep: null });
    expect(parseSteal(['steal3'])).toEqual({ keep: 3 });
    expect(parseSteal(['steal0'])).toEqual({ keep: null });
  });

  it('steal でないものは null を返す', () => {
    expect(parseSteal(['stealth', 'steal-3', 'fade'])).toBeNull();
    expect(parseSteal([])).toBeNull();
  });
});

describe('keptIndexOf', () => {
  it('番号が無ければランダムに選び、あればその番号の文字を残す', () => {
    expect(keptIndexOf(9, null, () => 0)).toBe(0);
    expect(keptIndexOf(9, null, () => 0.5)).toBe(4);
    expect(keptIndexOf(9, null, () => 0.999)).toBe(8);
    expect(keptIndexOf(1, null)).toBe(0);
    expect(keptIndexOf(9, 1)).toBe(0);
    expect(keptIndexOf(3, 10)).toBe(2); // 文字数を超えたら最後の文字
  });
});

describe('steal ユーティリティ', () => {
  let instance;

  const create = async html => {
    document.head.innerHTML = '';
    document.body.className = '';
    document.body.innerHTML = html;
    vi.resetModules();
    const { AnimationUtils } = await import('../src/scripts/animation.utils');
    instance = new AnimationUtils({ useLoading: false });
    await instance.ready;
    const element = document.querySelector('.text-animation');
    return {
      element,
      controller: instance.get(element),
      chars: [...element.querySelectorAll('.au-char')],
    };
  };
  /** 見えている文字をつなげる */
  const visibleText = chars =>
    chars
      .filter(char => char.style.opacity !== '0')
      .map(char => char.textContent.trim())
      .join('');
  const finish = controller => controller.destroy();

  beforeEach(() => {
    globalThis.__reducedMotion = false;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    instance?.destroy();
    instance = null;
    globalThis.__reducedMotion = false;
  });

  it('発火前はすべての文字が見えていて、終わると 1 文字だけが残る', async () => {
    const { controller, chars } = await create('<p class="text-animation au-steal">あいうえお</p>');
    expect(controller.progress).toBe(0);
    expect(visibleText(chars)).toBe('あいうえお');

    finish(controller);
    expect(visibleText(chars)).toHaveLength(1);
  });

  it('番号が無ければ、ランダムに選んだ文字を残す', async () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const { controller, chars } = await create('<p class="text-animation au-steal">あいうえお</p>');
    finish(controller);
    expect(visibleText(chars)).toBe('お');
    random.mockRestore();
  });

  it('番号を付けると、空白を除いて数えた文字を残す', async () => {
    const { controller, chars } = await create('<p class="text-animation au-steal3">ab cd</p>');
    finish(controller);
    expect(visibleText(chars)).toBe('c');
  });

  it('1 文字だけ、または空の要素でもエラーにならない', async () => {
    const single = await create('<p class="text-animation au-steal">あ</p>');
    finish(single.controller);
    expect(visibleText(single.chars)).toBe('あ');
    instance.destroy();

    const empty = await create('<p class="text-animation au-steal"></p>');
    expect(() => finish(empty.controller)).not.toThrow();
  });

  it('読み上げ用のテキストは、奪われた後もすべて残る', async () => {
    const { element, controller } = await create('<p class="text-animation au-steal">あいう</p>');
    finish(controller);
    expect(element.querySelector('.au-sr-text').textContent).toBe('あいう');
  });

  it('restart() で最初に戻すと、すべての文字が元の姿に戻る', async () => {
    const { controller, chars } = await create('<p class="text-animation au-steal2 au-duration.01">あいう</p>');
    controller.restart();
    await vi.waitFor(() => expect(visibleText(chars)).toBe('い'));
    controller.restart().pause();
    expect(visibleText(chars)).toBe('あいう');
  });

  it('発火前から見えているので、中にフォーカスが移っても終わらせない', async () => {
    const { controller, chars, element } = await create(
      '<p class="text-animation au-steal"><a href="#">あいう</a></p>'
    );
    element.querySelector('a').focus();
    expect(controller.progress).toBe(0);
    expect(visibleText(chars)).toBe('あいう');
  });

  it('動きを減らす設定では、動かさずにその場で消す', async () => {
    globalThis.__reducedMotion = true;
    const { controller, chars } = await create('<p class="text-animation au-steal2">あいう</p>');
    finish(controller);
    expect(visibleText(chars)).toBe('い');
    chars.forEach(char => expect(char.style.transform).toBe(''));
  });
});
