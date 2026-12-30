const menu = document.querySelector('.menu'), nav = document.getElementById('nav');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
const tower = document.querySelector('.tower');
if (tower) new IntersectionObserver((e, o) => {
  if (e[0].isIntersecting) { tower.classList.add('lit'); o.disconnect(); }
}, { threshold: 0.4 }).observe(tower);
