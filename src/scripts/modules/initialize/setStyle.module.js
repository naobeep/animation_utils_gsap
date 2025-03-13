export const setStyle = (options = {}) => {
  // アニメーションのデフォルト設定
  const animationDefaults = {
    loading: {
      duration: 1.5,
      timing: 'linear',
      iterations: 'infinite',
      keyframes: {
        0: {
          scale: 0,
          backgroundColor: '#0072bc',
          borderRadius: '0',
          rotate: '0deg',
        },
        50: {
          scale: 5,
          translate: '0 -100px',
          backgroundColor: '#fff',
          rotate: '180deg',
          borderRadius: '100%',
        },
        100: {
          scale: 0,
          backgroundColor: '#0072bc',
          rotate: '360deg',
          borderRadius: '0',
        },
      },
    },
    // 他のアニメーションの設定をここに追加できます
  };

  // ユーザーオプションでデフォルト設定をオーバーライド
  const mergedOptions = {
    backgroundColor: options.backgroundColor || '#070f26',
    progressColor: options.progressColor || '#fff',
    progressBarColor: options.progressBarColor || '#0072bc',
    animations: {},
  };

  // アニメーション設定をマージ
  for (const animName in animationDefaults) {
    mergedOptions.animations[animName] = {
      ...animationDefaults[animName],
      ...(options.animations?.[animName] || {}),
    };
  }

  // キーフレームアニメーションを生成する関数
  const generateKeyframes = (animName, keyframesObj) => {
    let keyframesStr = `@keyframes ${animName} {`;

    for (const percent in keyframesObj) {
      keyframesStr += `${percent}% {`;
      for (const prop in keyframesObj[percent]) {
        keyframesStr += `${kebabCase(prop)}: ${keyframesObj[percent][prop]};`;
      }
      keyframesStr += '}';
    }

    keyframesStr += '}';
    return keyframesStr;
  };

  // CamelCase を kebab-case に変換
  const kebabCase = str => {
    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  };

  // アニメーション設定からCSSを生成
  const generateAnimationCSS = (animName, animSettings) => {
    const { duration, timing, iterations, keyframes, ...restProps } =
      animSettings;

    // アニメーションプロパティを生成
    let animationProps = `animation: ${duration}s ${timing} ${iterations} ${animName}`;

    // その他のプロパティを追加
    for (const prop in restProps) {
      animationProps += `; ${kebabCase(prop)}: ${restProps[prop]}`;
    }

    return animationProps;
  };

  // スタイルを生成
  const generateStyleText = () => {
    const loadingAnim = mergedOptions.animations.loading;
    const loadingKeyframes = generateKeyframes(
      'loading',
      loadingAnim.keyframes
    );
    const loadingAnimation = generateAnimationCSS('loading', loadingAnim);

    return `
.cover,.pace{top:0;left:0;right:0;bottom:0}.char,.wipe-wrapper{display:inline-block}.box-animation,.char,.pace-running .container,.pace-running footer,.pace-running header,.pace-running main,.text-animation,.wipe-item,body{opacity:0}.pace-done,.pace-done .container,.pace-running{transition:opacity 1s;opacity:1}.pace-running{background-color:${mergedOptions.backgroundColor}}.pace{position:fixed;z-index:2000;margin:auto;width:200px;height:50px;pointer-events:none;user-select:none;box-sizing:border-box;border-radius:10px;background-clip:padding-box}.pace.pace-inactive{display:none}.pace .pace-progress{transform:none!important;text-align:center;font-weight:100;font-size:3em;font-family:'Helvetica Neue','Yu Gothic',Meiryo,sans-serif;color:${mergedOptions.progressColor}}.pace .pace-progress:after{content:attr(data-progress-text);display:block}.pace-progress-inner{background-color:${mergedOptions.progressBarColor};width:10px;height:10px;margin:0 auto;transform-origin:center 500%;translate:0 -500%;${loadingAnimation}}${loadingKeyframes}.cover{position:absolute}.wipe-wrapper{position:relative;overflow:hidden;width:fit-content;height:fit-content}.wipe-wrapper ol,.wipe-wrapper ul{padding-left:20px}.wipe-wrapper>:not(ul):not(ol){padding-left:0}
`;
  };

  // スタイルを適用
  const head = document.querySelector('head');
  const style = document.createElement('style');
  style.innerHTML = generateStyleText();
  head.append(style);
};
