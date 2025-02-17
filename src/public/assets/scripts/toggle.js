const toggleIcon = document.querySelector('#nav_toggle');
const globalNav = document.querySelector('nav.global-nav');

toggleIcon.addEventListener('click',()=>{
  toggleIcon.classList.toggle('open')
  globalNav.classList.toggle('open')
})
