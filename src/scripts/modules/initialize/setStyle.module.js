export const setStyle = () => {
  const head = document.querySelector('head');
  const style = document.createElement('style');
  const styleText = `
body{opacity:0}.pace-done,.pace-running{transition:opacity 1s;opacity:1}.pace-running{background-color:#070f26}.box-animation,.char,.wipe-item,.pace-running .container,.pace-running header,.pace-running footer,.text-animation{opacity:0}.pace-done .container{transition:opacity 1s;opacity:1}.pace{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2000;margin:auto;width:200px;height:50px}.cover{position:absolute;top:0;left:0;right:0;bottom:0}.char{display:inline-block}.pace{pointer-events:none;user-select:none;box-sizing:border-box;border-radius:10px;background-clip:padding-box}.pace .pace-progress{transform:none!important;text-align:center;font-weight:100;font-size:3em;font-family:'Helvetica Neue','Yu Gothic',Meiryo,sans-serif;color:#fff}.pace .pace-progress:after{content:attr(data-progress-text);display:block}.pace-progress-inner{background-color:#0072bc;width:10px;height:10px;margin:0 auto;transform-origin:center 500%;translate:0 -500%;animation:1.5s linear infinite loading}.pace.pace-inactive{display:none}@keyframes loading{0%{scale:0;background-color:#0072bc;border-radius:0}50%{scale:5;translate:0 -100px;background-color:#fff;rotate:180deg;border-radius:100%}100%{scale:0;background-color:#0072bc;rotate:360deg;border-radius:0}}.wipe-wrapper{position:relative;overflow:hidden;width:fit-content;height:fit-content;display:inline-block}.wipe-wrapper ul,.wipe-wrapper ol{padding-left:20px}.wipe-wrapper>*:not(ul):not(ol){padding-left:0}
`;
  style.innerHTML = styleText;
  head.append(style);
};
