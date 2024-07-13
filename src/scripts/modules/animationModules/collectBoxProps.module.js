const ONE_ROTATION = 360;
const _getInt = (name, str) => parseInt(name.replace(str, ''));
const _getFloat = (name, str) => parseFloat(name.replace(str, ''));

/**
 * クラス名に対応するプロパティを収集し、オブジェクトとして返却します。
 * @param {string} name クラス名です。
 * @returns { fromProps, toProps, staggerProps, triggerProps }
 */
export const collectBoxProps = (name, settings) => {
  const fromProps = {};
  const toProps = {};
  const staggerProps = {};
  const triggerProps = {};
  const {
    moveDistance,
  } = settings;

  switch (true) {
    // rotate-radius
    case /^rotate-radius.*$/.test(name): {
      const radius = _getInt(name, 'rotate-radius');
      fromProps.transformOrigin = `${radius}px center`;
      break;
    }
    // rotate
    case /^rotateX.*$/.test(name): {
      const rotateX = _getInt(name, 'rotateX') || ONE_ROTATION;
      fromProps.rotationX = rotateX;
      break;
    }
    case /^rotateY.*$/.test(name): {
      const rotateY = _getInt(name, 'rotateY') || ONE_ROTATION;
      fromProps.rotationY = rotateY;
      break;
    }
    case /^rotate.*$/.test(name): {
      const rotate = _getInt(name, 'rotate') || ONE_ROTATION;
      fromProps.rotation = rotate;
      break;
    }

    // move
    case /^move-y.*$/.test(name): {
      const moveY = _getInt(name, 'move-y') || moveDistance;
      fromProps.y = moveY;
      break;
    }
    case /^move-x.*$/.test(name): {
      const moveX = _getInt(name, 'move-x') || moveDistance;
      fromProps.x = moveX;
      break;
    }
    case /^box-move-y.*$/.test(name): {
      const boxMoveY = _getFloat(name, 'box-move-y') || 1;
      fromProps.y = boxMoveY * 100 + '%';
      break;
    }
    case /^box-move-x.*$/.test(name): {
      const boxMoveX = _getFloat(name, 'box-move-x') || 1;
      fromProps.x = boxMoveX * 100 + '%';
      break;
    }

    // leave
    case /^leave-.*$/.test(name): {
      fromProps.autoAlpha = 100;
      triggerProps.scrub = settings.scrub;
      const suffix = name.replace('leave-', '');
      switch (true) {
        case /^y.*$/.test(suffix): {
          const moveY = _getInt(suffix, 'y') || moveDistance;
          toProps.y = moveY;
          break;
        }
        case /^x.*$/.test(suffix): {
          const moveX = _getInt(suffix, 'x') || moveDistance;
          toProps.x = moveX;
          break;
        }
        case /^box-y.*$/.test(suffix): {
          const boxMoveY = _getFloat(suffix, 'box-y') || 1;
          toProps.y = boxMoveY * 100 + '%';
          break;
        }
        case /^box-x.*$/.test(suffix): {
          const boxMoveX = _getFloat(suffix, 'box-x') || 1;
          toProps.x = boxMoveX * 100 + '%';
          break;
        }
        case /^horizontal-left.*$/.test(suffix): {
          toProps.x = '-100vw';
          break;
        }
        case /^horizontal.*$/.test(suffix): {
          toProps.x = '100vw';
          break;
        }
        case /^vertical-down.*$/.test(suffix): {
          toProps.y = '100vh';
          break;
        }
        case /^vertical.*$/.test(suffix): {
          toProps.y = '-100vh';
          break;
        }

        default:
          break;
      }
      break;
    }

    // scale
    case /^scale.*$/.test(name): {
      const scale = _getFloat(name, 'scale') || settings.scaleDownFrom;
      fromProps.scale = scale;
      break;
    }

    case /.*/.test(name): {
      switch (name) {
        // direction
        case 'vertical':
          fromProps.y = '-100vh';
          break;
        case 'vertical-down':
          fromProps.y = '-100vh';
          break;
        case 'vertical-up':
          fromProps.y = '100vh';
          break;
        case 'horizontal':
          fromProps.x = '100vw';
          break;
        case 'horizontal-left':
          fromProps.x = '100vw';
          break;
        case 'horizontal-right':
          fromProps.x = '-100vw';
          break;

        // special
        case 'standup':
          fromProps.rotationX = 90;
          fromProps.transformOrigin = 'bottom';
          toProps.rotationX = 0;
          break;
        case 'hang-down':
          fromProps.rotationX = 90;
          fromProps.transformOrigin = 'top';
          toProps.rotationX = 0;
          break;
        case 'blur':
          fromProps.autoAlpha = 100;
          fromProps.filter = 'blur(4px)';
          toProps.filter = 'blur(0)';
          break;

        default:
          break;
      }
      break;
    }

    default:
      break;
  }

  return { fromProps, toProps, staggerProps, triggerProps };
};
