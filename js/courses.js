(() => {
'use strict';
const G = window.GARDEN, { iconSVG } = G.art, P = G.programs, links = G.links;
const zone = id => G.zones.find(z => z.id === id);
const card = p => {
  const url = links[p.link], href = url || links.line || links.ig;
  return `<article class="course" id="program-${p.id}">
  <div class="c-ph${p.photo ? '' : ' ill'}">${p.photo ? `<img src="${p.photo}" alt="" loading="lazy" width="960" height="720">` : iconSVG(zone(p.zone)?.icon)}</div>
  <div class="c-body"><h3>${p.name}</h3><p>${p.intro}</p>
  <dl><dt>時間</dt><dd>${p.when || '私訊確認'}</dd><dt>地點</dt><dd>${p.where || '私訊確認'}</dd><dt>費用</dt><dd><b>${p.price}</b>${p.priceNote ? `<small>${p.priceNote}</small>` : ''}</dd></dl>
  ${p.more ? `<details class="acc"><summary>適合誰、會做什麼</summary><div>${p.more.who ? `<p>${p.more.who}</p>` : ''}${p.more.items ? `<ul class="plain">${p.more.items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}${p.more.note ? `<p class="fine">${p.more.note}</p>` : ''}</div></details>` : ''}
  <a class="btn main" href="${href}" target="_blank" rel="noopener">${url ? p.btn : '私訊預約'}</a></div></article>`;
};
const soon = P.filter(p => p.status !== 'open');
document.getElementById('jump').innerHTML = G.groups.map(g => `<a href="#${g.id}">${g.name}</a>`).join('') + (soon.length ? '<a href="#sprouting">正在發芽</a>' : '');
document.getElementById('courses').innerHTML = G.groups.map((g, i) => `<section class="sec tight ${i % 2 ? 'sand' : ''}" id="${g.id}"><div class="wrap"><div class="g-head">${iconSVG(g.icon)}<div><h2>${g.name}</h2><p>${g.say}</p></div></div>
${P.filter(p => g.programs.includes(p.id) && p.status === 'open').sort((a, b) => g.programs.indexOf(a.id) - g.programs.indexOf(b.id)).map(card).join('')}
${g.extra ? `<ul class="extra">${g.extra.map(x => `<li><a href="${x.href}"><b>${x.name}</b><span>${x.info}</span></a></li>`).join('')}</ul>` : ''}</div></section>`).join('')
+ (soon.length ? `<section class="sec tight sand" id="sprouting"><div class="wrap"><div class="g-head">${iconSVG('sound')}<div><h2>正在發芽</h2><p>日期還在安排。有興趣的話先私訊我，開放時會告訴你。</p></div></div>
<ul class="buds">${soon.map(p => `<li id="program-${p.id}"><h3>${p.name}</h3><p>${p.intro}</p>${p.price ? `<p class="fine">${p.price}${p.priceNote ? `（${p.priceNote}）` : ''}</p>` : ''}</li>`).join('')}</ul><p><a class="btn" href="${links.line || links.ig}" target="_blank" rel="noopener">私訊朵朵</a></p></div></section>` : '');
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
