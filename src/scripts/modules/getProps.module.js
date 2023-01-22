import { settings } from './getSettings.module';
import { collectProps } from './collectProps.module';
const { textDelayTime, rootMargin } = settings;

const getProps = item => {
  let fromProps = { autoAlpha: 0 },
    toProps,
    staggerProps = { each: textDelayTime },
    triggerProps = { start: rootMargin };

  // ユーティリティに対応するプロパティの取得
  Array.from(item.classList).map(name => {
    // console.log(name);
    const props = collectProps(name);

    // プロパティのマージ
    fromProps = { ...fromProps, ...props.fromProps };
    toProps = { ...toProps, ...props.toProps };
    staggerProps = { ...staggerProps, ...props.staggerProps };
    triggerProps = { ...triggerProps, ...props.triggerProps };
    return props;
  });

  return { fromProps, toProps, staggerProps, triggerProps };
};

export { getProps, settings };
