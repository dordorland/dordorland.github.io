/* 購物籃：只存在訪客自己的瀏覽器（localStorage），不上傳。
   目前的結帳方式是「複製訂單 → IG 私訊」。之後接金流時，只要改 cart-page.js 的結帳區。 */
(() => {
'use strict';
const G = window.GARDEN = window.GARDEN || {};
const KEY = 'dordorland.cart.v1';
const shop = G.shop || [];
let mem = [];
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : mem; } catch { return mem; } };
const paint = () => { const n = read().reduce((s, x) => s + x.qty, 0);
  for (const b of document.querySelectorAll('[data-cart-count]')) { b.textContent = n; b.hidden = !n; b.closest('a')?.setAttribute('aria-label', n ? `購物籃，${n} 件` : '購物籃'); } };
const write = v => { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} paint(); };
G.toast = msg => { const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(G.toastTimer); G.toastTimer = setTimeout(() => t.classList.remove('show'), 2600); };
G.money = n => n.toLocaleString('en-US');
G.cart = {
  // 價格一律用 shop.js 目前的，不用瀏覽器裡存的
  lines: () => read().map(x => { const p = shop.find(s => s.id === x.id); const price = p?.sizes[x.size]; return price ? { ...x, name: p.name, img: p.img, note: p.note, price } : null; }).filter(Boolean),
  add(id, size) { const v = read(); const hit = v.find(x => x.id === id && x.size === size); if (hit) hit.qty = Math.min(hit.qty + 1, 20); else v.push({ id, size, qty: 1 }); write(v); },
  set(id, size, qty) { write(read().map(x => x.id === id && x.size === size ? { ...x, qty } : x).filter(x => x.qty > 0)); },
  clear() { write([]); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  G.cart.add(b.dataset.add, b.dataset.size);
  G.toast(`${shop.find(s => s.id === b.dataset.add)?.name}（${b.dataset.size}）放進購物籃了`);
});
addEventListener('storage', paint);
paint();
})();
