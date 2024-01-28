export const setStyle = () => {
  const head = document.querySelector('head');
  const style = document.createElement('style');
  const styleText = `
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
      `;
  style.innerHTML = styleText;
  head.append(style);
};
