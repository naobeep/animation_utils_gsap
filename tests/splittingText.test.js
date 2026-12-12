import { beforeEach, describe, expect, it, vi } from 'vitest';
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

  it('要素の間の空白だけのテキストは、分割せずにそのまま 1 つ残す', () => {
    document.body.innerHTML = '<p id="t"><b>a</b> <i>b</i></p>';
    new SplittingText('#t', options);

    const between = document.getElementById('t').childNodes[1];
    expect(between.nodeType).toBe(Node.TEXT_NODE);
    expect(between.textContent).toBe(' ');
    expect(document.getElementById('t').childNodes).toHaveLength(3);
  });

  it('文の前後の空白は残し、文中の改行や連続する空白は 1 つにまとめる', () => {
    document.body.innerHTML = '<p id="t">  A\n   B  </p>';
    new SplittingText('#t', options);

    const nodes = [...document.getElementById('t').childNodes];
    expect(nodes[0].textContent).toBe('  ');
    expect(nodes.at(-1).textContent).toBe('  ');
    expect(document.querySelector('#t .au-sr-text').textContent).toBe('A B');
  });

  it('preserveSpaces: false では前後の空白も空白だけのテキストも残さない', () => {
    document.body.innerHTML = '<p id="t"> A <b>b</b> </p>';
    new SplittingText('#t', { ...options, preserveSpaces: false });

    const texts = [...document.getElementById('t').childNodes].filter(
      node => node.nodeType === Node.TEXT_NODE
    );
    expect(texts).toHaveLength(0);
  });

  it('preserveStructure: false では子要素をなくしてテキストだけを分割する', () => {
    document.body.innerHTML = '<p id="t">Hi <a href="#">link</a></p>';
    new SplittingText('#t', { ...options, preserveStructure: false });

    const p = document.getElementById('t');
    expect(p.querySelector('a')).toBeNull();
    expect(p.querySelector('.au-sr-text').textContent).toBe('Hi link');
  });

  it('空の要素はそのままにする', () => {
    document.body.innerHTML = '<p id="t"></p><p id="u">   </p>';
    new SplittingText('#t, #u', options);

    expect(document.getElementById('t').innerHTML).toBe('');
    expect(document.getElementById('u').innerHTML).toBe('   ');
  });

  it('追加のクラスも文字に付ける', () => {
    document.body.innerHTML = '<p id="t">A</p>';
    new SplittingText('#t', { ...options, additionalCharClasses: ['char'] });

    expect([...document.querySelector('#t .au-char').classList]).toEqual([
      'au-char',
      'char',
    ]);
  });

  it('要素が見つからなければ警告する (showWarnings: false なら警告しない)', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    new SplittingText('#none', options);
    expect(warn).toHaveBeenCalledTimes(1);

    new SplittingText('#none', { ...options, showWarnings: false });
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('オプションを省略すると既定のクラス名を使う', () => {
    document.body.innerHTML = '<p id="t">Hi</p>';
    new SplittingText('#t');

    expect(document.querySelectorAll('#t .char')).toHaveLength(2);
    expect(document.querySelector('#t .word').textContent).toBe('Hi');
    expect(document.querySelector('#t .sr-text').textContent).toBe('Hi');
  });

  it('入れ子になった対象の要素の文字を二重に分割しない', () => {
    document.body.innerHTML =
      '<p class="t" id="outer">AB <span class="t" id="inner">CD</span> EF</p>';
    new SplittingText('.t', options);

    const outer = document.getElementById('outer');
    const inner = document.getElementById('inner');
    // 文字の span の中に、さらに分割した span や読み上げ用テキストが無い
    expect(outer.querySelector('.au-char .au-char')).toBeNull();
    expect(outer.querySelector('.au-sr-text .au-sr-text')).toBeNull();
    expect(outer.querySelector('[aria-hidden] [aria-hidden]')).toBeNull();
    // 内側の文字は内側の要素で 1 回だけ分割する
    expect(inner.querySelectorAll('.au-char')).toHaveLength(2);
    expect(inner.querySelector('.au-sr-text').textContent).toBe('CD');
    // 読み上げ用テキストは元の文と同じ
    const readable = outer.cloneNode(true);
    readable.querySelectorAll('[aria-hidden]').forEach(el => el.remove());
    expect(readable.textContent).toBe('AB CD EF');
  });

  describe('要素をまたいで続く単語', () => {
    // 単語のまとまりごとの文字(入れ子のまとまりは外側だけ数える)
    const wordTexts = p =>
      [...p.querySelectorAll('.au-word')]
        .filter(word => !word.parentElement.closest('.au-word'))
        .map(word =>
          [...word.querySelectorAll('.au-char')].map(c => c.textContent).join('')
        );
    const readableText = p => {
      const readable = p.cloneNode(true);
      readable.querySelectorAll('[aria-hidden]').forEach(el => el.remove());
      return readable.textContent;
    };

    it.each([
      ['Hello Anima<span>tion</span> is fun', ['Hello', 'Animation', 'is', 'fun']],
      ['<span>Anima</span>tion is', ['Animation', 'is']],
      ['An<b>i</b>ma<i>tion</i>s, ok', ['Animations,', 'ok']],
      ['<em>very</em>, <a href="#">good</a>.', ['very,', 'good.']],
      ['An<b>i<i>m</i></b>ation', ['Animation']],
    ])('%s の単語を 1 つのまとまりにする', (html, expected) => {
      document.body.innerHTML = `<p id="t">${html}</p>`;
      new SplittingText('#t', options);

      const p = document.getElementById('t');
      expect(wordTexts(p)).toEqual(expected);
      // 読み上げ用テキストは元の文と同じ
      const original = document.createElement('p');
      original.innerHTML = html;
      expect(readableText(p)).toBe(original.textContent);
    });

    it('空白や和文で区切られた要素の境目はまとめない', () => {
      document.body.innerHTML =
        '<p id="t">Hi <b>bold</b> text<i>アニメ</i>ok <br>end<img alt="">x</p>';
      new SplittingText('#t', options);

      const p = document.getElementById('t');
      // 要素はまとまりの外にそのまま残る
      expect(p.querySelector('b').parentElement).toBe(p);
      expect(p.querySelector('i').parentElement).toBe(p);
      expect(p.querySelector('img').parentElement).toBe(p);
      expect(wordTexts(p)).toEqual(['Hi', 'bold', 'text', 'ok', 'end', 'x']);
    });

    it('空白を含む要素は囲まず、その中で続く単語をまとめる', () => {
      document.body.innerHTML =
        '<p id="t">x<a href="#">big wor<b>ld</b></a></p>';
      new SplittingText('#t', options);

      const p = document.getElementById('t');
      expect(p.querySelector('a').parentElement).toBe(p);
      expect(wordTexts(p)).toEqual(['x', 'big', 'world']);
    });

    it('入れ子になった対象の要素とはまとめない', () => {
      document.body.innerHTML =
        '<p class="t" id="outer">AB<span class="t" id="inner">CD</span>EF</p>';
      new SplittingText('.t', options);

      const inner = document.getElementById('inner');
      expect(inner.parentElement.id).toBe('outer');
      expect(inner.querySelectorAll('.au-char')).toHaveLength(2);
    });

    it('まとめても子要素は作り直さず、文字の順番も変わらない', () => {
      document.body.innerHTML =
        '<p id="t">Go Anima<a id="link" href="#">tion</a>s now</p>';
      const link = document.getElementById('link');
      new SplittingText('#t', options);

      const p = document.getElementById('t');
      expect(p.contains(link)).toBe(true);
      expect(
        [...p.querySelectorAll('.au-char')].map(c => c.textContent).join('')
      ).toBe('GoAnimationsnow');
    });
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
