export const setStyle = () => {
  const head = document.querySelector('head');
  const style = document.createElement('style');
  const styleText = `
.pace-running .container {
  opacity: 0;
}
.pace-done .container {
  transition: opacity 1s;
  opacity: 1;
}

.text-animation {
  opacity: 0;
}

.char {
  opacity: 0;
  display: inline-block;
}

.box-animation {
  opacity: 0;
}

.thumbnail-animation {
  position: relative;
  overflow: hidden;
  opacity: 1;
  width: fit-content;
}

.thumbnail-animation img {
  opacity: 0;
}

.cover {
  position: absolute;
  top: 0;
  left: 0;
  background-color: #0072bc;
  width: 100%;
  height: 100%;
}

.thumbnail-target {
  opacity: 0;
}

.pace {
  -webkit-pointer-events: none;
  pointer-events: none;

  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;

  -webkit-box-sizing: border-box;
  -moz-box-sizing: border-box;
  -ms-box-sizing: border-box;
  -o-box-sizing: border-box;
  box-sizing: border-box;

  -webkit-border-radius: 10px;
  -moz-border-radius: 10px;
  border-radius: 10px;

  -webkit-background-clip: padding-box;
  -moz-background-clip: padding;
  background-clip: padding-box;

  z-index: 2000;
  position: fixed;
  margin: auto;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 200px;
  height: 50px;
}

.pace .pace-progress {
  transform: none !important;
  text-align: center;
  font-weight: 100;
  font-size: 3em;
  font-family: 'Helvetica Neue', 'Yu Gothic', 'Meiryo', sans-serif;
  color: #fff;
}

.pace .pace-progress:after {
  content: attr(data-progress-text);
  display: block;
}

.pace-progress-inner {
  background-color: #0072bc;
  width: 10px;
  height: 10px;
  margin: 0 auto;
  transform-origin: center 500%;
  translate: 0 -750%;

  animation: loading 3s infinite linear;
}

.pace.pace-inactive {
  display: none;
}

@keyframes loading {
  0% {
    scale: 0;
    background-color: #0072bc;
    border-radius: 0%;
  }
  50% {
    scale: 5;
    translate: 0 -100px;
    background-color: #fff;
    rotate: 180deg;
    border-radius: 100%;
  }
  100% {
    scale: 0;
    background-color: #0072bc;
    rotate: 360deg;
    border-radius: 0%;
  }
}
      `;
  style.innerHTML = styleText;
  head.append(style);
};
