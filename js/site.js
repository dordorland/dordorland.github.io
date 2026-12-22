/* 每一頁共用：對外連結、手機選單、捲動淡入。放在最後載入。 */
(() => {
'use strict';
const links = window.GARDEN?.links || {};
for (const a of document.querySelectorAll('[data-link]')) {
  const url = links[a.dataset.link];
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else if (a.hasAttribute('data-optional')) a.hidden = true;
}
const top = document.querySelector('.top'), btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
const open = v => { top.classList.toggle('open', v); btn.setAttribute('aria-expanded', String(v)); };
btn.addEventListener('click', () => open(!top.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { open(false); btn.focus(); } });
const here = location.pathname.split('/').pop() || 'index.html';
for (const a of menu.querySelectorAll('a')) if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
const rv = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(el => io.observe(el));
} else rv.forEach(el => el.classList.add('in'));
})();
