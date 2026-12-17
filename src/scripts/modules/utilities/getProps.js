/**
 * 要素のユーティリティ (接頭辞を除いたクラス名) から、GSAP に渡すプロパティを作る
 */
import { createClassNames } from '../classNames';
import { applyUtility, findUtility } from './define';
import { createTriggerStart } from './triggerStart';
import { commonUtilities } from './common';
import { textUtilities } from './text';
import { motionUtilities } from './motion';
import { leaveUtilities } from './leave';

/**
 * テキスト・ボックスのユーティリティの定義の一覧
 * 上から順に調べ、名前に当てはまる最初の定義を使う。
 * 新しいユーティリティは、種類に合ったファイルの一覧に定義を足す。
 * @type {import('./define').UtilityDefinition[]}
 */
export const UTILITIES = [
  ...commonUtilities,
  ...textUtilities,
  ...motionUtilities,
  ...leaveUtilities,
];

/** プロパティの種類 (define.js の UtilityProps) */
const PROP_KEYS = ['fromProps', 'toProps', 'staggerProps', 'triggerProps'];

/**
 * プロパティを種類ごとに重ねる (後のものが優先)
 * @param {import('./define').UtilityProps} base
 * @param {import('./define').UtilityProps} addition
 * @returns {Required<import('./define').UtilityProps>}
 */
const mergeProps = (base, addition) =>
  Object.fromEntries(
    PROP_KEYS.map(key => [key, { ...base[key], ...addition[key] }])
  );

/**
 * 要素のユーティリティからアニメーションのプロパティを作る
 * ユーティリティはクラスに書いた順に重ね、同じ項目は後に書いたものが優先される。
 * 画面幅ごとのもの (sp: / pc:) は最後に重ねるので、書いた順番によらず優先される。
 * 既定値のまとまり (typewriter など preset の定義) は最初に重ねるので、ほかのものに上書きされる。
 * @param {HTMLElement} element アニメーション対象の要素
 * @param {Object} settings 設定オブジェクト
 * @param {{ text?: boolean }} [options]
 *   text: テキストアニメーションか。false (ボックス) ではテキスト専用のもの (typewriter) を無視する
 * @returns {Required<import('./define').UtilityProps>}
 */
export const getProps = (element, settings, { text = true } = {}) => {
  const { textDelayTime, rootMargin, initialTransparency } = settings;
  const defaults = {
    fromProps: { autoAlpha: initialTransparency },
    toProps: {},
    staggerProps: { each: textDelayTime },
    triggerProps: { start: createTriggerStart(rootMargin) },
  };

  const { base, screen } = createClassNames(settings).utilities(element.classList);
  const names = [...base, ...screen].filter(
    name => text || !findUtility(UTILITIES, name)?.textOnly
  );
  const isPreset = name => Boolean(findUtility(UTILITIES, name)?.preset);
  return [
    ...names.filter(isPreset),
    ...names.filter(name => !isPreset(name)),
  ].reduce(
    (props, name) =>
      mergeProps(props, applyUtility(UTILITIES, name, settings) ?? {}),
    defaults
  );
};
