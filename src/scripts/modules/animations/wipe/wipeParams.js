/**
 * wipe のユーティリティ (接頭辞を除いたクラス名) からアニメーションのパラメータを読み取る
 */
import {
  parseDelayMultiplier,
  parseDurationMultiplier,
  parseRootMargin,
} from '../../utilities/parsers';
import { fubukiWipeTypes } from './fubuki';

/**
 * 最初に値を読み取れたユーティリティの値を返す
 * @param {string[]} utilities ユーティリティ名の一覧
 * @param {(name: string) => (number|null)} parse 読み取り関数
 * @returns {number|null}
 */
const findValue = (utilities, parse) => {
  for (const name of utilities) {
    const value = parse(name);
    if (value !== null) return value;
  }
  return null;
};

/**
 * 角度 ([number]deg) を読む。カバーが走る向きに合わせて 90 度足した値にする
 * (90 度足して 180 度になる場合は -180 度とする)
 * @param {string[]} utilities
 * @param {number} defaultAngle 設定の angle
 * @returns {number}
 */
const parseAngle = (utilities, defaultAngle) => {
  const name = utilities.find(item => /deg$/.test(item));
  const value = name === undefined ? NaN : parseInt(name.replace('deg', ''), 10);
  const angle = (Number.isNaN(value) ? defaultAngle : value) + 90;
  return angle === 180 ? -180 : angle;
};

/**
 * カバーの形のワイプの種類。上から順に判定し、最初に該当したものを使う
 * count: ユーティリティ末尾の数値 (無ければ設定の既定値)
 */
const COVER_TYPES = [
  {
    pattern: /^stripe(\d+)?$/,
    defaultCount: settings => settings.lines,
    create: count => ({ type: 'stripe', lines: count, step: 100 / count }),
  },
  {
    pattern: /^windmill(\d+)?$/,
    defaultCount: settings => settings.division,
    create: count => ({ type: 'windmill', division: count }),
  },
  {
    pattern: /^ripple(\d+)?$/,
    defaultCount: settings => settings.rings,
    create: count => ({ type: 'ripple', rings: count }),
  },
];

/**
 * ワイプの種類 (カバーの形 → 吹雪の順。吹雪は設定 blizzards で登録したものも含む)
 * @param {Object} settings
 */
const wipeTypes = settings => [...COVER_TYPES, ...fubukiWipeTypes(settings)];

/** 種類のユーティリティが無いときは 1 本のストライプにする */
const DEFAULT_TYPE = { type: 'stripe', lines: 1, step: 100 };

/**
 * 帯・扇・輪の数。0 以下ではカバーが出なくなるため、1 以上にする
 * @param {number} count
 * @returns {number}
 */
const atLeastOne = count => (count >= 1 ? count : 1);

/**
 * ワイプの種類と、種類ごとのパラメータを読む
 * @param {string[]} utilities
 * @param {Object} settings
 * @returns {Object|null} 種類のユーティリティが無ければ null
 */
const parseType = (utilities, settings) => {
  for (const { pattern, defaultCount, create } of wipeTypes(settings)) {
    for (const name of utilities) {
      const match = name.match(pattern);
      if (match) {
        const count =
          match[1] === undefined ? defaultCount(settings) : parseInt(match[1], 10);
        return create(atLeastOne(count));
      }
    }
  }
  return null;
};

/**
 * wipe のアニメーションのパラメータを読み取る
 * @param {string[]} baseUtilities ユーティリティ名の一覧
 * @param {Object} settings 設定
 * @param {string[]} [screenUtilities] 今の画面幅で効くもの (sp: / pc:)。baseUtilities より優先する
 * @returns {{
 *   type: string, // 'stripe'|'windmill'|'ripple'|'sakura'|'icho'|'momiji'|'chidori'|'gyogun' か、blizzards の名前
 *   lines?: number, step?: number, division?: number, rings?: number,
 *   particles?: number,
 *   angle: number, rootMargin: number|'auto', delay: number, duration: number,
 *   replay: boolean
 * }}
 */
export const parseWipeParams = (
  baseUtilities,
  settings,
  screenUtilities = []
) => {
  // 最初に読み取れた値を使うので、優先するものを前に置く
  const utilities = [...screenUtilities, ...baseUtilities];
  const delayMultiplier = findValue(utilities, parseDelayMultiplier);
  const durationMultiplier = findValue(utilities, parseDurationMultiplier);

  return {
    ...(parseType(screenUtilities, settings) ??
      parseType(baseUtilities, settings) ??
      DEFAULT_TYPE),
    angle: parseAngle(utilities, settings.angle),
    rootMargin: findValue(utilities, parseRootMargin) ?? settings.rootMargin,
    // delayN は duration の N 倍。無ければ設定の delay (秒) をそのまま使う
    delay:
      delayMultiplier === null
        ? settings.delay
        : delayMultiplier * settings.duration,
    // durationN は duration の N 倍
    duration:
      durationMultiplier === null
        ? settings.duration
        : durationMultiplier * settings.duration,
    // 発火地点より上に戻ったら最初の状態に戻し、もう一度入ったら再生し直す
    replay: utilities.includes('replay'),
  };
};
