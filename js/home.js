(() => {
'use strict';
const G = window.GARDEN, { iconSVG, plantSVG } = G.art, $ = id => document.getElementById(id);
const byId = id => G.programs.find(p => p.id === id);
const line = p => `<li><a href="courses.html#program-${p.id}"><b>${p.name}</b><span>${p.price}</span></a></li>`;

/* 看看自己的日常：來自客人最常說的煩惱 */
const NEEDS = [
  { t: '正在轉換跑道，想更認識自己', w: '不用急著找到答案。先看看自己原本的樣子，再決定往哪裡走。', p: ['hd-reading', 'hd-nav'] },
  { t: '在孩子和自己之間找不到平衡', w: '育兒也是育己。孩子從 0 歲開始長大，我們也從 0 歲開始學當爸媽。', p: ['hd-reading'], tip: '親子解讀可以和主要照顧者一起來，看懂孩子，也看懂自己。' },
  { t: '懷孕了，對生產有點不安', w: '不安很正常，新的角色本來就需要時間適應。你不用一個人準備。', p: ['birth-trial', 'birth-care', 'birth-blessing'] },
  { t: '同樣的關係，好像一直重複', w: '有些反應來自很久以前。慢慢看見它，就多了一點選擇。', p: ['hypnosis', 'hd-reading'] },
  { t: '想靜下來，動手做點什麼', w: '把手機放遠一點，讓手先忙，心就會慢下來。', p: ['candle-class'], x: { name: '蘊心燭', info: '150 元起', href: 'candles.html' } }
];
$('need-list').innerHTML = NEEDS.map((n, i) => `<button type="button" aria-pressed="${!i}" aria-controls="need-out" data-n="${i}">${n.t}</button>`).join('');
const showNeed = i => { const n = NEEDS[i]; $('need-out').innerHTML = `<p class="w">${n.w}</p>${n.tip ? `<p>${n.tip}</p>` : ''}<p class="over">可以先看看</p><ul class="lines">${n.p.map(id => line(byId(id))).join('')}${n.x ? `<li><a href="${n.x.href}"><b>${n.x.name}</b><span>${n.x.info}</span></a></li>` : ''}</ul>`; };
$('need-list').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; for (const x of $('need-list').children) x.setAttribute('aria-pressed', String(x === b)); showNeed(b.dataset.n); });
showNeed(0);

/* 今天的種子 */
const fan = $('fan'), say = $('seed-say'), first = say.innerHTML;
let order = [];
function deal() {
  order = [...G.states].map(s => [Math.random(), s]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  say.innerHTML = first;
  fan.innerHTML = order.map((_, i) => `<button type="button" data-i="${i}" style="--i:${i - 2}" aria-label="第 ${i + 1} 包種子"><span class="pk"><img src="logo-icon.png" alt="" width="72" height="72"><i>DorDorLand</i></span></button>`).join('');
}
fan.addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const s = order[b.dataset.i];
  for (const x of fan.children) x.classList.toggle('on', x === b);
  b.querySelector('.pk').innerHTML = `${plantSVG(s.plant)}<i>${s.name}</i>`; b.classList.add('open'); b.setAttribute('aria-label', s.name);
  say.innerHTML = `<h2>${s.name}</h2><p>${s.words}</p><p class="todo"><b>今天的小練習</b>${s.task}</p>`;
});
$('reseed').addEventListener('click', deal);
deal();

/* 三條小徑 */
$('ways3').innerHTML = G.groups.map(g => `<article class="way3 ${g.id}"><header>${iconSVG(g.icon)}<h3>${g.name}</h3><p>${g.say}</p></header><ul class="lines">${g.programs.map(byId).filter(p => p?.status === 'open').map(line).join('')}${(g.extra || []).map(x => `<li><a href="${x.href}"><b>${x.name}</b><span>${x.info}</span></a></li>`).join('')}</ul><a class="btn" href="courses.html#${g.id}">${g.btn}</a></article>`).join('');
const soon = G.programs.filter(p => p.status !== 'open' && !p.id.startsWith('hd-')).map(p => p.name);
$('sprouting').innerHTML = `${soon.join('、')}和人類圖工作坊正在準備中，<a href="courses.html#sprouting">先看看有什麼</a>。`;

/* 近期活動：過期自動收起 */
const now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const ev = G.events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
if (ev.length) { $('soon').hidden = false; $('events').innerHTML = ev.map(e => `<article class="event"><p class="d"><b>${e.day}</b>${e.week}</p><div><h3>${e.name}</h3><p>${e.info}</p>${e.note ? `<p class="fine">${e.note}</p>` : ''}</div><a class="btn" data-link="${e.link}" href="#contact">${e.btn}</a></article>`).join(''); }

/* 蘊心燭 */
$('goods').innerHTML = G.shop.filter(s => s.id !== 'custom').map(s => `<li><a href="candles.html#${s.id}"><img src="${s.img}" alt="${s.name}蠟燭" width="1100" height="1100" loading="lazy"><b>${s.name}</b><span>${s.mood}</span></a><div class="buy">${Object.entries(s.sizes).map(([z, p]) => `<button type="button" data-add="${s.id}" data-size="${z}" aria-label="把${s.name} ${z} 放進購物籃，${p} 元"><span>${z.split(' ')[0]}</span><span>${p} 元</span><i aria-hidden="true">＋</i></button>`).join('')}</div></li>`).join('');
})();
