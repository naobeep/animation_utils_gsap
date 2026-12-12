// デフォルトのスタイル設定を定義
export const defaultStyles = {
  common: {
    cover: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    wipeWrapper: {
      position: 'relative',
      display: 'inline-block',
      overflow: 'hidden',
      width: 'fit-content',
      height: 'fit-content',
    },
    wipeWrapperLists: {
      paddingLeft: '20px',
    },
    wipeWrapperNonLists: {
      paddingLeft: 0,
    },
    // テキストアニメーションで、途中で改行させない単語のまとまり
    word: {
      display: 'inline-block',
      whiteSpace: 'nowrap',
    },
    // テキストアニメーションの読み上げ用テキスト(視覚的にのみ隠す)
    screenReaderText: {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: 0,
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      clipPath: 'inset(50%)',
      whiteSpace: 'nowrap',
      border: 0,
    },
  },

  animationTypes: {
    boxAnimation: { opacity: 0 },
    char: { display: 'inline-block', opacity: 0 },
    textAnimation: { opacity: 0 },
    wipeItem: { opacity: 0 },
  },

  pace: {
    base: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 2000,
      margin: 'auto',
      width: '200px',
      height: '50px',
      pointerEvents: 'none',
      userSelect: 'none',
      boxSizing: 'border-box',
      borderRadius: '10px',
      backgroundClip: 'padding-box',
    },
    inactive: {
      display: 'none',
    },
    progress: {
      transform: 'none!important',
      textAlign: 'center',
      fontWeight: 100,
      fontSize: '3em',
      fontFamily: "'Helvetica Neue','Yu Gothic',Meiryo,sans-serif",
    },
    progressAfter: {
      content: 'attr(data-progress-text)',
      display: 'block',
    },
    progressInner: {
      width: '10px',
      height: '10px',
      margin: '0 auto',
      transformOrigin: 'center 500%',
      translate: '0 -500%',
    },
    running: {
      transition: 'opacity 1s',
      opacity: 1,
    },
    runningContainer: {
      opacity: 0,
    },
    done: {
      transition: 'opacity 1s',
      opacity: 1,
    },
    // ローディング後、body 直下の要素をフェードインさせる
    // (フェードが終わると外れるので、要素自身の transition を上書きし続けない)
    doneContainer: {
      transition: 'opacity 1s',
    },
  },
};
