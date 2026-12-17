import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { staggerOffsets } from '../src/scripts/modules/animations/boxGroupAnimation';
import { getProps } from '../src/scripts/modules/utilities/getProps';
import { getSettings } from '../src/scripts/modules/settings';

const html = `
<ul class="box-group au-move-y" id="group">
  <li id="a">A</li>
  <li id="b">B</li>
  <li id="c">C</li>
  <li class="box-animation" id="own">own</li>
</ul>
<ul class="box-group au-move-y au-center au-delay1" id="center">
  <li>1</li><li>2</li><li>3</li>
</ul>
<ul class="box-group au-leave-y" id="scrub">
  <li>1</li><li>2</li>
</ul>
`;

let ScrollTrigger;

const createInstance = async (settings = {}) => {
  vi.resetModules();
  ({ ScrollTrigger } = await import('gsap/ScrollTrigger.js'));
  const { AnimationUtils } = await import('../src/scripts/animation.utils');
  const instance = new AnimationUtils({ useLoading: false, ...settings });
  instance.triggerAnimations();
  return instance;
};

/** 子要素の ScrollTrigger */
const triggerOf = element =>
  ScrollTrigger.getAll().find(trigger => trigger.trigger === element);

/** 子要素のタイムラインの中で、動きが始まる時刻 */
const startOf = element => triggerOf(element).animation.getChildren()[0].startTime();

/** 同じ描画で子要素が発火したことにする */
const enterAll = async elements => {
  elements.forEach(element => triggerOf(element).vars.onEnter());
  await Promise.resolve();
};

describe('staggerOffsets', () => {
  it.each([
    ['start', [0, 0.1, 0.2, 0.3]],
    ['end', [0.3, 0.2, 0.1, 0]],
    ['center', [0.15, 0.05, 0.05, 0.15]],
    ['edges', [0, 0.1, 0.1, 0]],
  ])('from: %s', (from, expected) => {
    staggerOffsets(4, { each: 0.1, from }).forEach((offset, i) =>
      expect(offset).toBeCloseTo(expected[i])
    );
  });

  it('amount は全体の時間に収める', () => {
    expect(staggerOffsets(3, { amount: 1 })).toEqual([0, 0.5, 1]);
    expect(staggerOffsets(1, { amount: 1 })).toEqual([0]);
  });

  it('random は順番を入れ替える (同じ遅れを 1 つずつ使う)', () => {
    const offsets = staggerOffsets(4, { each: 1, from: 'random' }, () => 0);
    expect([...offsets].sort()).toEqual([0, 1, 2, 3]);
    expect(offsets).not.toEqual([0, 1, 2, 3]);
  });
});

describe('typewriter はボックスでは効かない', () => {
  const propsOf = (className, options) => {
    const element = document.createElement('div');
    element.className = className;
    return getProps(element, getSettings({}), options);
  };

  it('テキストでは効く', () => {
    expect(propsOf('au-typewriter').fromProps.scale).toBe(5);
  });

  it('ボックスでは無視し、ほかのユーティリティは効く', () => {
    const props = propsOf('au-typewriter au-move-y', { text: false });
    expect(props.fromProps.scale).toBeUndefined();
    expect(props.toProps.ease).toBeUndefined();
    expect(props.fromProps.y).toBe(100);
  });

  it('boxDelayTime はミリ秒で間隔を指定する', () => {
    expect(propsOf('au-boxDelayTime200').staggerProps.each).toBeCloseTo(0.2);
  });
});

describe('ボックスグループ', () => {
  let instance;

  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.className = '';
    document.body.innerHTML = html;
    globalThis.__reducedMotion = false;
  });

  afterEach(() => {
    instance?.destroy();
    instance = null;
  });

  it('子要素ごとに発火し、ボックスアニメーションの子要素は対象にしない', async () => {
    instance = await createInstance();
    const [a, b, c, own] = ['a', 'b', 'c', 'own'].map(id => document.getElementById(id));
    for (const child of [a, b, c]) {
      expect(triggerOf(child)).toBeDefined();
      expect(child.style.opacity).toBe('0'); // 動き出す前の姿
    }
    // .box-animation の子要素は、自分のアニメーションで動く (包まれて別の要素が発火地点になる)
    expect(triggerOf(own)).toBeUndefined();
    expect(instance.get(own)).toBeDefined();
  });

  it('発火地点は、動きの開始位置へずらす前の位置から求める (スクロール量の数値)', async () => {
    instance = await createInstance({ rootMargin: 80 });
    const a = document.getElementById('a');
    const start = triggerOf(a).vars.start;
    expect(typeof start).toBe('function');
    expect(typeof start(triggerOf(a))).toBe('number');
  });

  it('同時に発火した子要素を、boxDelayTime の間隔で順番に動かす', async () => {
    instance = await createInstance();
    const [a, b, c] = ['a', 'b', 'c'].map(id => document.getElementById(id));
    await enterAll([c, a, b]); // 発火した順によらず、並び順で動かす
    expect(startOf(a)).toBeCloseTo(0);
    expect(startOf(b)).toBeCloseTo(0.15);
    expect(startOf(c)).toBeCloseTo(0.3);

    // 別の描画で発火したものは、それだけで動き出す
    instance.get(a).restart(); // 動き出した後は順番を決め直さない
    await enterAll([a]);
    expect(startOf(a)).toBeCloseTo(0);
  });

  it('順番のユーティリティと delay は、同時に発火した子要素の中で効く', async () => {
    instance = await createInstance({ boxDelayTime: 0.2 });
    const items = [...document.querySelectorAll('#center li')];
    await enterAll(items);
    // delay1 (duration 0.6 秒) に、中央からの遅れを足す
    expect(items.map(startOf).map(t => +t.toFixed(2))).toEqual([0.8, 0.6, 0.8]);
  });

  it('scrub (leave-) では順番にずらさない', async () => {
    instance = await createInstance();
    const items = [...document.querySelectorAll('#scrub li')];
    expect(triggerOf(items[0]).vars.scrub).toBeTruthy();
    await enterAll(items);
    expect(items.map(startOf)).toEqual([0, 0]);
  });

  it('グループの要素でまとめて操作し、子要素でも 1 つずつ操作できる', async () => {
    instance = await createInstance();
    await instance.ready;
    const group = instance.get('#group');
    const a = document.getElementById('a');
    expect(group.element).toBe(document.getElementById('group'));
    expect(group.members).toHaveLength(3);
    expect(instance.get(a)).toBe(group.members[0]);

    expect(group.pause()).toBe(group);
    expect(group.paused).toBe(true);
    expect(group.members.every(member => member.paused)).toBe(true);
    group.play();
    expect(group.paused).toBe(false);

    group.destroy();
    expect(group.destroyed).toBe(true);
    expect(instance.get('#group')).toBeUndefined();
    expect(instance.get(a)).toBeUndefined();
    expect(a.style.opacity).toBe('1'); // 終わった姿
  });

  it('発火前の子要素にフォーカスが移ったら、その子要素だけ表示する', async () => {
    document.getElementById('a').innerHTML = '<a href="#" id="link">link</a>';
    instance = await createInstance();
    await instance.ready;
    document.getElementById('link').focus();
    expect(instance.get('#a').progress).toBe(1);
    expect(instance.get('#b').progress).toBe(0);
  });

  it('子要素を発火まで隠す CSS を出力する', async () => {
    instance = await createInstance();
    const css = [...document.head.querySelectorAll('style')]
      .map(style => style.textContent)
      .join('');
    // .box-animation を包んだ要素は隠さない (中のボックスが見えなくなるため)
    expect(css).toContain(
      '.box-group>:not(.box-animation):not(.box-group):not(.text-animation):not(.wipe):not(.au-animation-target)'
    );
    expect(document.getElementById('own').parentElement.matches('.box-group>.au-animation-target')).toBe(true);
    expect(instance.get('#group').members).toHaveLength(3);
  });
});
