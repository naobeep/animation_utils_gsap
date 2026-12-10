import { beforeEach, describe, expect, it } from 'vitest';
import { SplittingText } from '../src/scripts/modules/animationModules/splittingTextModules/splittingText';
import { splitTextIntoCharacters } from '../src/scripts/modules/animationModules/splittingTextModules/text-utils';

const options = { charClass: 'au-char', wordClass: 'au-word', srClass: 'au-sr-text' };

describe('splitTextIntoCharacters', () => {
  it.each([
    ['𠮷野家', ['𠮷', '野', '家']],
    ['家族👨‍👩‍👧です', ['家', '族', '👨‍👩‍👧', 'で', 'す']],
    ['が', ['が']],
    ['Hello  \n world', [...'Hello world']],
  ])('%s を見た目上の1文字ごとに分割する', (text, expected) => {
    expect(splitTextIntoCharacters(text)).toEqual(expected);
  });
});

describe('SplittingText', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('英数字の単語だけを途中で改行しないまとまりで囲む', () => {
    document.body.innerHTML =
      '<p id="t">Hello, world. アニメーション 2026年</p>';
    new SplittingText('#t', options);

    const visual = document.querySelector('#t [aria-hidden]');
    const words = [...visual.querySelectorAll('.au-word')].map(
      word => word.textContent
    );
    expect(words).toEqual(['Hello,', 'world.', '2026']);
    // 日本語は単語のまとまりに入らず、1文字ずつ並ぶ
    expect(
      [...visual.children].filter(child => child.textContent === 'ア')
    ).toHaveLength(1);
  });

  it('読み上げ用のテキストを並べ、分割した文字は aria-hidden にする', () => {
    document.body.innerHTML = '<p id="t">Hi <a href="#">link</a></p>';
    new SplittingText('#t', options);

    const p = document.getElementById('t');
    expect(p.hasAttribute('aria-label')).toBe(false);
    const readable = p.cloneNode(true);
    readable.querySelectorAll('[aria-hidden]').forEach(el => el.remove());
    expect(readable.textContent.replace(/\s+/g, ' ').trim()).toBe('Hi link');
    // リンクはフォーカスできるまま aria-hidden の中に入らない
    expect(p.querySelector('[aria-hidden] a')).toBeNull();
    expect(p.querySelector('a .au-sr-text').textContent).toBe('link');
  });

  it('文字を HTML として解釈しない', () => {
    document.body.innerHTML = '<p id="t">&lt;img src=x&gt; A&amp;B</p>';
    new SplittingText('#t', options);

    const p = document.getElementById('t');
    expect(p.querySelector('img')).toBeNull();
    expect(p.querySelector('.au-sr-text').textContent).toBe('<img src=x> A&B');
  });

  it('要素を作り直さないので、子要素のイベントリスナーが残る', () => {
    document.body.innerHTML = '<p id="t">Hi <a id="link" href="#">link</a></p>';
    const link = document.getElementById('link');
    let clicked = 0;
    link.addEventListener('click', () => clicked++);

    new SplittingText('#t', options);
    link.click();

    expect(document.contains(link)).toBe(true);
    expect(clicked).toBe(1);
  });
});
