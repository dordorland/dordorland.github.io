(() => {
'use strict';
const G = window.GARDEN, el = document.getElementById('cart');
const orderText = ls => `朵朵你好，我想訂購蘊心燭：\n${ls.map(l => `・${l.name}（${l.size}）× ${l.qty}　${G.money(l.price * l.qty)} 元`).join('\n')}\n商品小計：${G.money(ls.reduce((s, l) => s + l.price * l.qty, 0))} 元\n再請你告訴我運費和付款方式，謝謝～`;
function render() {
  const ls = G.cart.lines();
  if (!ls.length) { el.innerHTML = '<div class="cart-empty"><img src="logo-icon.png" alt="" width="96" height="96"><h2>籃子還是空的</h2><p>去看看哪一款蠟燭，像你現在的心情。</p><a class="btn main" href="candles.html">逛逛蘊心燭</a></div>'; return; }
  const total = ls.reduce((s, l) => s + l.price * l.qty, 0);
  el.innerHTML = `<div class="cart-grid"><ul class="cart-list">${ls.map(l => `<li><img src="${l.img}" alt="" width="96" height="96"><div><b>${l.name}</b><span>${l.size}・${G.money(l.price)} 元</span>${l.note ? `<small>${l.note}</small>` : ''}</div>
  <div class="qty" role="group" aria-label="${l.name} ${l.size} 的數量"><button type="button" data-id="${l.id}" data-size="${l.size}" data-q="${l.qty - 1}" aria-label="${l.qty > 1 ? '減少一個' : '移除'}">−</button><span>${l.qty}</span><button type="button" data-id="${l.id}" data-size="${l.size}" data-q="${Math.min(l.qty + 1, 20)}" aria-label="增加一個">＋</button></div><strong>${G.money(l.price * l.qty)} 元</strong></li>`).join('')}</ul>
  <aside class="order"><p class="sum"><span>商品小計</span><strong>${G.money(total)} 元</strong></p><p class="fine">運費和付款方式，朵朵會在私訊裡跟你確認。</p>
  <label for="order-text">訂單內容</label><textarea id="order-text" rows="8" readonly></textarea>
  <button class="btn main" type="button" id="copy">複製訂單</button><a class="btn" href="${G.links.ig}" target="_blank" rel="noopener">到 IG 貼給朵朵</a><button class="link-btn" type="button" id="clear">清空購物籃</button></aside></div>`;
  document.getElementById('order-text').value = orderText(ls);
}
el.addEventListener('click', async e => {
  const q = e.target.closest('[data-q]');
  if (q) { const { id, size } = q.dataset, i = [...q.parentNode.children].indexOf(q); G.cart.set(id, size, Number(q.dataset.q)); render();
    [...el.querySelectorAll('[data-q]')].filter(b => b.dataset.id === id && b.dataset.size === size)[i ? 1 : 0]?.focus(); return; }
  if (e.target.id === 'clear') { G.cart.clear(); render(); return; }
  if (e.target.id === 'copy') { const t = document.getElementById('order-text'); let ok = true;
    try { await navigator.clipboard.writeText(t.value); } catch { t.select(); ok = document.execCommand('copy'); }
    G.toast(ok ? '訂單複製好了，到 IG 貼給朵朵吧' : '這個瀏覽器無法自動複製，請長按文字複製'); }
});
render();
})();
