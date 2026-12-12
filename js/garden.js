/* DorDorLand 柔育花園｜互動邏輯
   內容都在 js/data/ 裡；這個檔案只負責把資料畫到頁面上。 */
(() => {
'use strict';
const G = window.GARDEN || {};
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── 安全的 localStorage：無痕模式或被封鎖時不會讓網站壞掉 ── */
const store = {
  ok: (() => { try { const k = '__dd'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch { return false; } })(),
  get(key, fallback) {
    if (!this.ok) return fallback;
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    if (!this.ok) return false;
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  },
  remove(key) { if (this.ok) try { localStorage.removeItem(key); } catch {} }
};
const KEYS = { passport: 'dordorland.passport.v1', saved: 'dordorland.savedTasks.v1', plant: 'dordorland.myPlant.v1' };

const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }
}
const today = () => new Date().toLocaleDateString('zh-TW');

/* ── 連結 ── */
const links = G.links || {};
function linkAttrs(key) {
  const url = links[key];
  return url ? `href="${esc(url)}" target="_blank" rel="noopener"` : 'href="#contact"';
}
function applyLinks(root = document) {
  for (const a of root.querySelectorAll('[data-link]')) {
    const url = links[a.dataset.link];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else if (a.hasAttribute('data-optional')) a.hidden = true;
  }
  const pod = $('#pod-links');
  if (pod && ![...pod.children].some(a => !a.hidden)) { pod.hidden = true; $('#pod-none').hidden = false; }
}

/* ── 手繪植物 SVG ── */
const C = { seed: '#FFFBF2', sprout: '#A9D07A', garden: '#6FA33F', soil: '#D9A441', petal: '#F28B7B', forest: '#24617F', sun: '#F6D57B', petal2: '#F9C3B8' };
const flower = (cx, cy, r, fill = C.petal, center = C.seed) => {
  const p = [0, 72, 144, 216, 288].map(a => {
    const t = (a - 90) * Math.PI / 180;
    return `<circle cx="${(cx + Math.cos(t) * r).toFixed(1)}" cy="${(cy + Math.sin(t) * r).toFixed(1)}" r="${r}" />`;
  }).join('');
  return `<g fill="${fill}">${p}</g><circle cx="${cx}" cy="${cy}" r="${(r * .62).toFixed(1)}" fill="${center}"/>`;
};
const soil = `<ellipse cx="60" cy="104" rx="44" ry="10" fill="${C.soil}" opacity=".55"/><path d="M20 104 C30 92 90 92 100 104Z" fill="${C.soil}"/>`;
const PLANTS = {
  seed: () => `${soil}<g class="grow-in"><ellipse cx="60" cy="92" rx="12" ry="9" fill="#7A5236"/><path d="M58 85 C60 89 62 89 63 86" stroke="${C.seed}" stroke-width="1.5" fill="none"/></g>
    <g class="grow-in d2"><path d="M60 84 C60 76 64 72 68 70" stroke="${C.garden}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M67 71 C70 62 78 60 82 62 C80 70 74 73 67 71Z" fill="${C.sprout}"/></g>`,
  rest: () => `${soil}<g class="grow-in"><path d="M60 100 C60 70 64 52 80 46" stroke="${C.garden}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M60 80 C44 78 36 66 38 56 C52 58 60 68 60 80Z" fill="${C.sprout}"/></g>
    <g class="grow-in d2" transform="rotate(35 84 52)"><path d="M84 52 C74 50 72 64 84 70 C96 64 94 50 84 52Z" fill="${C.petal}"/><path d="M84 54 C80 58 80 64 84 68 C88 64 88 58 84 54Z" fill="${C.petal2}"/></g>
    <g class="grow-in d3"><path d="M28 30 a10 10 0 1 0 12 12 a8 8 0 1 1 -12 -12Z" fill="${C.sun}" opacity=".8"/></g>`,
  season: () => `${soil}<g class="grow-in"><path d="M60 100 V40" stroke="${C.garden}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M60 76 C42 74 34 60 36 50 C52 52 60 64 60 76Z" fill="${C.sprout}"/><path d="M60 58 C78 54 86 40 84 30 C68 34 60 46 60 58Z" fill="${C.garden}"/></g>
    <g class="grow-in d2"><path d="M60 46 C46 40 42 28 46 20 C58 24 62 36 60 46Z" fill="${C.soil}" opacity=".85"/></g>
    <g class="grow-in d3"><path d="M90 66 C84 60 86 50 94 48 C98 56 96 62 90 66Z" fill="${C.soil}" opacity=".7" transform="rotate(25 92 58)"/></g>`,
  sprout: () => `${soil}<g class="grow-in"><path d="M60 100 C60 80 58 66 60 52" stroke="${C.garden}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g class="grow-in d2"><path d="M60 62 C40 62 28 46 30 32 C48 34 60 48 60 62Z" fill="${C.sprout}"/><path d="M60 56 C78 52 90 36 88 22 C70 26 60 40 60 56Z" fill="${C.garden}"/></g>
    <g class="grow-in d3"><circle cx="90" cy="16" r="3" fill="${C.sun}"/><circle cx="100" cy="28" r="2" fill="${C.sun}"/><circle cx="26" cy="22" r="2.5" fill="${C.sun}"/></g>`,
  bloom: () => `${soil}<g class="grow-in"><path d="M60 100 V50" stroke="${C.garden}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M60 84 C40 82 32 68 34 58 C50 60 60 72 60 84Z" fill="${C.sprout}"/><path d="M60 72 C80 68 88 56 86 46 C70 48 60 60 60 72Z" fill="${C.garden}"/></g>
    <g class="grow-in d2">${flower(60, 40, 12)}</g>
    <g class="grow-in d3"><path d="M96 26 C90 18 82 22 86 28 C82 32 88 38 96 30Z M96 26 C102 18 110 22 106 28 C110 32 104 38 96 30Z" fill="${C.petal2}"/></g>`
};
const plantSVG = kind => `<svg viewBox="0 0 120 120" aria-hidden="true">${(PLANTS[kind] || PLANTS.seed)()}</svg>`;

const ICONS = {
  seed: `<ellipse cx="36" cy="54" rx="22" ry="6" fill="${C.soil}" opacity=".5"/><ellipse cx="36" cy="50" rx="9" ry="7" fill="#7A5236"/><path d="M36 44 C36 34 38 28 42 24" stroke="${C.garden}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M41 25 C42 16 50 14 54 16 C52 24 46 27 41 25Z" fill="${C.sprout}"/><path d="M38 32 C30 28 26 22 28 18 C34 20 38 26 38 32Z" fill="${C.garden}"/>`,
  herb: `<path d="M20 36 H50 V44 A15 13 0 0 1 20 44Z" fill="${C.seed}" stroke="${C.soil}" stroke-width="2.5"/><path d="M50 40 C58 40 58 50 49 50" stroke="${C.soil}" stroke-width="2.5" fill="none"/><path d="M30 28 C26 22 34 20 30 14 M40 28 C36 22 44 20 40 14" stroke="${C.sprout}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M50 30 C56 22 64 22 66 26 C60 32 54 32 50 30Z" fill="${C.garden}"/>`,
  candle: `<rect x="26" y="32" width="20" height="26" rx="5" fill="${C.seed}" stroke="${C.soil}" stroke-width="2.5"/><path d="M36 32 V26" stroke="${C.forest}" stroke-width="2"/><path d="M36 12 C42 19 42 23 36 27 C30 23 30 19 36 12Z" fill="#E9B97A"/><circle cx="36" cy="22" r="13" fill="${C.sun}" opacity=".3"/><path d="M48 54 C54 48 60 48 62 50 C58 56 52 58 48 54Z" fill="${C.sprout}"/>`,
  sound: `<path d="M14 38 A22 16 0 0 0 58 38Z" fill="${C.seed}" stroke="${C.soil}" stroke-width="2.5"/><path d="M22 46 H50" stroke="${C.petal}" stroke-width="2.5" stroke-linecap="round"/><path d="M28 28 C24 22 24 16 28 10 M36 26 V10 M44 28 C48 22 48 16 44 10" stroke="${C.garden}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  roots: `<path d="M33 46 V30 H39 V46" fill="#7A5236"/><path d="M33 46 C26 52 20 52 14 58 M39 46 C46 52 52 52 58 58 M36 46 V62" stroke="${C.soil}" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="22" r="16" fill="${C.garden}"/><circle cx="24" cy="28" r="9" fill="#5E8F33"/><circle cx="48" cy="28" r="9" fill="#74A845"/>`,
  birth: `<path d="M36 62 V36" stroke="${C.garden}" stroke-width="3" stroke-linecap="round"/><path d="M36 36 C24 28 26 12 36 6 C46 12 48 28 36 36Z" fill="${C.petal}"/><path d="M36 34 C30 28 31 18 36 14 C41 18 42 28 36 34Z" fill="${C.petal2}"/><path d="M36 52 C24 52 18 44 18 38 C28 38 36 44 36 52Z" fill="${C.sprout}"/><path d="M36 48 C46 46 52 40 52 34 C44 34 36 40 36 48Z" fill="${C.garden}"/>`
};
const iconSVG = (kind, label = '') => `<svg viewBox="0 0 72 72" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${ICONS[kind] || ICONS.seed}</svg>`;

/* ── 1. 內在花園 Check-in ── */
const states = G.states || [];
const zones = G.zones || [];
const programs = G.programs || [];
const statesEl = $('#states');
const resultEl = $('#result');
let current = null;

statesEl.innerHTML = states.map(s => `<li><button class="state sway-host" type="button" aria-pressed="false" data-state="${esc(s.id)}" aria-controls="result">
  <span class="sway" style="display:block">${plantSVG(s.plant)}</span><b>${esc(s.name)}</b><span>${esc(s.feel)}</span></button></li>`).join('');

statesEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-state]');
  if (btn) showState(btn.dataset.state);
});

function showState(id) {
  const s = states.find(x => x.id === id);
  if (!s) return;
  current = s;
  for (const b of statesEl.querySelectorAll('[data-state]')) b.setAttribute('aria-pressed', String(b.dataset.state === id));
  const saved = store.get(KEYS.saved, []);
  const isSaved = saved.some(t => t.task === s.task);
  resultEl.innerHTML = `
    <div class="art">${plantSVG(s.plant)}</div>
    <div>
      <p class="eyebrow">今天的你，像是</p>
      <h3>${esc(s.name)}</h3>
      <p class="words">${esc(s.words)}</p>
      <div class="task"><b>今天的灌溉練習</b><p>${esc(s.task)}</p></div>
      <div class="actions">
        <button class="btn small" type="button" data-act="save" aria-pressed="${isSaved}">${isSaved ? '已收藏' : '收藏這個練習'}</button>
        <button class="btn small" type="button" data-act="copy">複製練習</button>
        <button class="btn small" type="button" data-act="water">做完了，為我的植物澆水</button>
        <button class="btn small soft" type="button" data-act="again">重新選擇</button>
      </div>
      <div class="explore"><b>想多走一點，可以去看看</b><div class="chips">
        ${s.explore.map(x => x.zone
          ? `<button class="chip" type="button" data-zone="${esc(x.zone)}">${esc(x.label)}</button>`
          : `<a class="chip" href="${esc(x.href)}">${esc(x.label)}</a>`).join('')}
      </div><p class="note-s">只是給你參考，不需要報名也可以好好照顧自己。</p></div>
    </div>`;
  resultEl.hidden = false;
  resultEl.focus({ preventScroll: true });
  resultEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
}

resultEl.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b || !current) return;
  if (b.dataset.zone) { openZone(b.dataset.zone, true); return; }
  const act = b.dataset.act;
  if (act === 'copy') {
    const ok = await copyText(`今天的灌溉練習｜${current.task}\n— DorDorLand 柔育花園`);
    toast(ok ? '已複製今天的灌溉練習' : '這個瀏覽器無法自動複製，請手動選取文字');
  } else if (act === 'save') {
    let saved = store.get(KEYS.saved, []);
    const has = saved.some(t => t.task === current.task);
    saved = has ? saved.filter(t => t.task !== current.task) : [...saved, { state: current.name, task: current.task, at: today() }];
    if (!store.set(KEYS.saved, saved)) { toast('這個瀏覽器無法保存收藏，可以先用「複製練習」'); return; }
    b.setAttribute('aria-pressed', String(!has));
    b.textContent = has ? '收藏這個練習' : '已收藏';
    toast(has ? '已取消收藏' : '已收藏到「我收藏的灌溉任務」');
    renderSaved();
  } else if (act === 'water') {
    waterPlant(`今日灌溉練習：${current.task}`);
  } else if (act === 'again') {
    resultEl.hidden = true;
    for (const x of statesEl.querySelectorAll('[data-state]')) x.setAttribute('aria-pressed', 'false');
    current = null;
    statesEl.querySelector('[data-state]')?.focus();
  }
});

function renderSaved() {
  const saved = store.get(KEYS.saved, []);
  const box = $('#saved');
  box.hidden = !saved.length;
  $('#saved-n').textContent = saved.length;
  $('#saved-list').innerHTML = saved.map((t, i) => `<li>${esc(t.task)} <small style="color:var(--ink-soft)">（${esc(t.state)}・${esc(t.at)}）</small><button class="x" type="button" data-rm="${i}">移除</button></li>`).join('');
}
$('#saved-list').addEventListener('click', e => {
  const b = e.target.closest('[data-rm]');
  if (!b) return;
  const saved = store.get(KEYS.saved, []);
  const removed = saved.splice(Number(b.dataset.rm), 1)[0];
  store.set(KEYS.saved, saved);
  renderSaved();
  if (current && removed && removed.task === current.task) {
    const sb = resultEl.querySelector('[data-act=save]');
    if (sb) { sb.setAttribute('aria-pressed', 'false'); sb.textContent = '收藏這個練習'; }
  }
});
renderSaved();

/* ── 2. 花園探索地圖 ── */
const zonesEl = $('#zones');
const panel = $('#zone-panel');
let openId = null;
zonesEl.innerHTML = zones.map(z => `<li><button class="sign" type="button" data-zone="${esc(z.id)}" aria-expanded="false" aria-controls="zone-panel" style="--x:${z.x}%;--y:${z.y}%;--mx:${z.mx ?? z.x}%;--my:${z.my ?? z.y}%">
  <span class="pin">${iconSVG(z.icon)}<span class="pin-name">${esc(z.name)}</span></span></button></li>`).join('');
const listEl = $('#map-list');
if (listEl) listEl.innerHTML = zones.map(z => `<li><button type="button" data-zone="${esc(z.id)}" aria-expanded="false" aria-controls="zone-panel">${iconSVG(z.icon)}<span><b>${esc(z.name)}</b><small>${esc(z.en)}・${esc(z.themes.slice(0, 3).join('、'))}</small></span></button></li>`).join('');

for (const el of [zonesEl, listEl]) el?.addEventListener('click', e => {
  const b = e.target.closest('[data-zone]');
  if (b) openZone(b.dataset.zone, true);
});

const formName = id => (G.forms?.[id]?.name) || '';
const priceText = p => p.price || '籌備中';

function openZone(id, scroll) {
  const z = zones.find(x => x.id === id);
  if (!z) return;
  openId = id;
  for (const b of document.querySelectorAll('.sign[data-zone], .map-list [data-zone]')) b.setAttribute('aria-expanded', String(b.dataset.zone === id));
  const related = programs.filter(p => z.programs.includes(p.id));
  const cat = (G.journal?.categories || []).find(c => c.id === z.journal);
  const posts = (G.journal?.posts || []).filter(p => (p.categories || []).includes(z.journal)).slice(0, 3);
  panel.innerHTML = `
    <div class="head">${iconSVG(z.icon)}<div><span class="en">${esc(z.en)}</span><h3>${esc(z.name)}</h3></div></div>
    <ul class="themes">${z.themes.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <p>${esc(z.intro)}</p>
    <div class="zone-grid">
      <div class="zone-box"><h4>免費 Inner Work 練習｜${esc(z.practice.title)}</h4><ol>${z.practice.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <div class="actions" style="margin-top:14px"><button class="btn small" type="button" data-water>完成練習，為我的植物澆水</button></div></div>
      <div class="zone-box"><h4>相關課程與服務</h4><ul class="links">
        ${related.map(p => `<li><a href="#program-${esc(p.id)}" data-goto="${esc(p.id)}"><span>${esc(p.name)}</span><small>${p.status === 'open' ? esc(priceText(p)) : '籌備中'}</small></a></li>`).join('')}
        ${z.shop ? `<li><a href="candles.html"><span>SOULight Candles 蘊心燭</span><small>花園選物</small></a></li>` : ''}
        ${related.length || z.shop ? '' : '<li>籌備中</li>'}
      </ul>
      <h4 style="margin-top:16px">相關日誌</h4>
      ${posts.length ? `<ul class="links">${posts.map(p => `<li><a href="${esc(p.url)}"><span>${esc(p.title)}</span><small>${esc(p.date)}</small></a></li>`).join('')}</ul>`
        : `<p class="note-s" style="margin:0">「${esc(cat ? cat.name : '花園日誌')}」的文章正在發芽中。</p>`}
      </div>
    </div>
    <div class="back actions"><button class="btn small" type="button" data-back>← 返回花園地圖</button><button class="btn small soft" type="button" data-share>複製這個角落的連結</button></div>`;
  panel.hidden = false;
  try { history.replaceState(null, '', `#zone-${id}`); } catch {}
  if (scroll) { panel.focus({ preventScroll: true }); panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
}
panel.addEventListener('click', e => {
  if (e.target.closest('[data-back]')) {
    const id = openId;
    panel.hidden = true; openId = null;
    for (const b of document.querySelectorAll('[aria-controls="zone-panel"]')) b.setAttribute('aria-expanded', 'false');
    try { history.replaceState(null, '', '#map'); } catch {}
    $('#map').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    const visible = [...document.querySelectorAll(`[data-zone="${id}"]`)].find(b => b.offsetParent);
    visible?.focus({ preventScroll: true });
    return;
  }
  if (e.target.closest('[data-water]')) {
    const z = zones.find(x => x.id === openId);
    if (z) waterPlant(`${z.name}：${z.practice.title}`);
    return;
  }
  if (e.target.closest('[data-share]')) {
    // 給 IG 限動、貼文或個人簡介用：打開網站就直接走進這個角落
    const url = `${location.origin}${location.pathname}#zone-${openId}`;
    copyText(url).then(ok => toast(ok ? '已複製連結，可以貼到 IG 或傳給朋友' : url));
    return;
  }
  const g = e.target.closest('[data-goto]');
  if (g) { e.preventDefault(); goToProgram(g.dataset.goto); }
});

/* ── 3. 灌溉計畫 ── */
const formsEl = $('#forms');
const progEl = $('#programs');
const allBtn = $('#filter-all');
const forms = G.forms || {};
formsEl.innerHTML = Object.entries(forms).map(([id, f]) => `<button class="form-tab" type="button" aria-pressed="false" data-form="${esc(id)}"><b>${esc(f.name)}</b><span>${esc(f.desc)}</span></button>`).join('');
const zoneName = id => zones.find(z => z.id === id)?.name || '';
const zoneIcon = id => zones.find(z => z.id === id)?.icon || 'seed';
const val = (p, v) => v || (p.status === 'open' ? '私訊確認' : '籌備中');

progEl.innerHTML = programs.map(p => `
<article class="program reveal" id="program-${esc(p.id)}" data-form="${esc(p.form)}">
  <div class="ph${p.photo ? "" : " ill"}">${p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy" decoding="async">` : iconSVG(zoneIcon(p.zone))}</div>
  <div class="body">
    <div class="tags"><span class="st ${p.status === 'open' ? '' : 'soon'}">${p.status === 'open' ? '開放預約' : '籌備中'}</span><span>${esc(zoneName(p.zone))}</span><span>${esc(formName(p.form))}</span></div>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.intro)}</p>
    <dl>
      <dt>日期</dt><dd>${esc(val(p, p.when))}</dd>
      <dt>地點</dt><dd>${esc(val(p, p.where))}</dd>
      <dt>費用</dt><dd>${esc(p.price || '籌備中')}${p.priceNote ? `<small>${esc(p.priceNote)}</small>` : ''}</dd>
    </dl>
    ${p.more ? `<details><summary>了解更多</summary>
      ${p.more.who ? `<p style="margin-top:6px"><b>適合你，如果你是：</b>${esc(p.more.who)}</p>` : ''}
      ${p.more.items ? `<b>${esc(p.more.label || '內容')}</b><ul>${p.more.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      ${p.more.note ? `<p class="n">${esc(p.more.note)}</p>` : ''}
    </details>` : ''}
    <div class="go"><a class="btn ${p.status === 'open' ? 'main' : ''}" ${linkAttrs(p.link)}>${esc(p.status === 'open' ? p.btn : (p.link === 'line' ? '私訊詢問' : '想參加，先私訊我'))}</a></div>
  </div>
</article>`).join('');
// 籌備中的課程，或報名連結還沒填的課程：按鈕改成私訊（有 LINE 就連 LINE，沒有就連 IG）
for (const p of programs.filter(x => x.status !== 'open' || !links[x.link])) {
  const a = $(`#program-${CSS.escape(p.id)} .go a`);
  const key = links.line ? 'line' : 'ig';
  if (a && links[key]) {
    a.href = links[key]; a.target = '_blank'; a.rel = 'noopener';
    if (p.status === 'open' && !p.btn.includes('私訊')) a.textContent = '私訊報名';
  }
}

// 手機上課程先收起一部分（CSS 只在窄螢幕生效），按「看更多」或篩選時全部展開
const moreBtn = $('#prog-more');
const FOLD_AT = 4;
moreBtn.textContent = `看更多課程與活動（還有 ${Math.max(programs.length - FOLD_AT, 0)} 個）`;
moreBtn.hidden = programs.length <= FOLD_AT;
function unfold() { progEl.classList.remove('fold'); moreBtn.hidden = true; }
moreBtn.addEventListener('click', () => {
  unfold();
  const h = progEl.children[FOLD_AT]?.querySelector('h3');
  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
});

function filterForm(id) {
  if (id) unfold();
  for (const b of formsEl.querySelectorAll('[data-form]')) b.setAttribute('aria-pressed', String(b.dataset.form === id));
  for (const c of progEl.children) c.hidden = id ? c.dataset.form !== id : false;
  allBtn.hidden = !id;
}
formsEl.addEventListener('click', e => {
  const b = e.target.closest('[data-form]');
  if (!b) return;
  filterForm(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.form);
});
allBtn.addEventListener('click', () => { filterForm(null); formsEl.querySelector('button')?.focus(); });

function goToProgram(id) {
  filterForm(null);
  unfold();
  const card = document.getElementById(`program-${id}`);
  if (!card) return;
  card.classList.add('in');
  card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  card.querySelector('h3')?.setAttribute('tabindex', '-1');
  card.querySelector('h3')?.focus({ preventScroll: true });
}

/* ── 4. 7 日灌溉護照 ── */
const pp = G.passport || { days: [], blessing: '' };
const seedsEl = $('#seeds');
const dayPanel = $('#day-panel');
const petals = ['#F28B7B', '#F6D57B', '#F9C3B8', '#C9B6D9', '#F28B7B', '#F0D9A8', '#F9C3B8'];
let ppData = store.get(KEYS.passport, { done: {} });
if (!ppData || typeof ppData !== 'object' || typeof ppData.done !== 'object' || ppData.done === null) ppData = { done: {} };
let activeDay = pp.days.find(d => !ppData.done[d.id])?.id || pp.days[0]?.id;

const daySVG = i => `<svg viewBox="0 0 80 100" aria-hidden="true">
  <ellipse cx="40" cy="90" rx="30" ry="7" fill="${C.soil}" opacity=".45"/><path d="M12 90 C20 80 60 80 68 90Z" fill="${C.soil}"/>
  <g class="stage-seed"><ellipse cx="40" cy="82" rx="8" ry="6" fill="#7A5236"/><path d="M38 78 C40 81 42 81 43 79" stroke="${C.seed}" stroke-width="1.2" fill="none"/></g>
  <g class="stage-grow"><path d="M40 84 V40" stroke="${C.garden}" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 70 C26 70 18 58 20 48 C32 50 40 58 40 70Z" fill="${C.sprout}"/><path d="M40 60 C54 58 62 46 60 36 C48 38 40 48 40 60Z" fill="${C.garden}"/></g>
  <g class="stage-flower">${flower(40, 30, 9, petals[i % petals.length])}</g></svg>`;

seedsEl.innerHTML = pp.days.map((d, i) => `<li><button class="day" type="button" data-day="${esc(d.id)}" aria-controls="day-panel">${daySVG(i)}<b>Day ${i + 1}</b><span>${esc(d.name)}</span></button></li>`).join('');

function renderPassport() {
  const n = pp.days.filter(d => ppData.done[d.id]).length;
  const total = pp.days.length;
  $('#pp-count').textContent = `已灌溉 ${n} / ${total}`;
  $('#pp-bar').style.width = `${total ? (n / total) * 100 : 0}%`;
  document.querySelector('.bar').setAttribute('aria-valuenow', String(n));
  pp.days.forEach((d, i) => {
    const b = seedsEl.querySelector(`[data-day="${d.id}"]`);
    const done = Boolean(ppData.done[d.id]);
    b.classList.toggle('done', done);
    b.setAttribute('aria-current', String(d.id === activeDay));
    b.setAttribute('aria-label', `Day ${i + 1} ${d.name}，${done ? '已完成' : '還沒完成'}`);
  });
  const i = pp.days.findIndex(d => d.id === activeDay);
  const d = pp.days[i];
  if (d) {
    const done = ppData.done[d.id];
    dayPanel.innerHTML = `<div class="txt"><p class="eyebrow" style="margin:0">Day ${i + 1}｜${esc(d.name)}</p><p>${esc(d.task)}</p>
      ${done ? `<p class="note-s" style="margin-top:6px">🌸 已在 ${esc(done)} 完成</p>` : ''}</div>
      <button class="btn ${done ? '' : 'main'}" type="button" data-toggle="${esc(d.id)}">${done ? '取消完成' : '我完成了這個練習'}</button>`;
  }
  const allDone = total > 0 && n === total;
  $('#blessing').hidden = !allDone;
  if (allDone) renderBlessing();
}
seedsEl.addEventListener('click', e => {
  const b = e.target.closest('[data-day]');
  if (!b) return;
  activeDay = b.dataset.day;
  renderPassport();
});
dayPanel.addEventListener('click', e => {
  const b = e.target.closest('[data-toggle]');
  if (!b) return;
  const id = b.dataset.toggle;
  const wasDone = Boolean(ppData.done[id]);
  if (wasDone) delete ppData.done[id]; else ppData.done[id] = today();
  const saved = store.set(KEYS.passport, ppData);
  if (!wasDone) {
    const next = pp.days.find(d => !ppData.done[d.id]);
    const n = pp.days.findIndex(d => d.id === id) + 1;
    waterPlant(`7 日灌溉護照 Day ${n}｜${pp.days[n - 1]?.name || ''}`, { quiet: true });
    toast(next ? '種子發芽了 🌱 你的植物也喝到一次水' : '七朵花都開了，祝福卡在下面 🌸');
  }
  if (!saved && store.ok === false) toast('這個瀏覽器無法保存紀錄，關掉頁面後會重新開始');
  renderPassport();
  dayPanel.querySelector('[data-toggle]')?.focus();
});
if (!store.ok) $('#pp-store').textContent = '這個瀏覽器目前無法保存紀錄（可能是無痕模式），關掉頁面後會重新開始。';

const confirmEl = $('#pp-confirm');
$('#pp-reset').addEventListener('click', () => { confirmEl.hidden = false; $('#pp-reset').hidden = true; $('#pp-no').focus(); });
$('#pp-no').addEventListener('click', () => { confirmEl.hidden = true; $('#pp-reset').hidden = false; $('#pp-reset').focus(); });
$('#pp-yes').addEventListener('click', () => {
  ppData = { done: {} };
  store.remove(KEYS.passport);
  activeDay = pp.days[0]?.id;
  confirmEl.hidden = true; $('#pp-reset').hidden = false;
  renderPassport();
  toast('已重新開始，七顆新的種子等著你');
  seedsEl.querySelector('[data-day]')?.focus();
});

function renderBlessing() {
  $('#bcard-text').textContent = pp.blessing;
  $('#bcard-art').innerHTML = pp.days.map((_, i) => {
    const x = 18 + i * 24, y = 36 + (i % 2 ? 6 : -4);
    return `<path d="M${x} ${y + 30} V${y}" stroke="${C.garden}" stroke-width="2"/>${flower(x, y, 6, petals[i % petals.length])}`;
  }).join('');
}

/* 祝福卡：畫成圖片 */
async function blessingBlob() {
  const W = 1080, H = 1350;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  try { await Promise.all([document.fonts.load('700 56px "LXGW WenKai TC"'), document.fonts.load('400 40px "LXGW WenKai TC"')]); } catch {}
  x.fillStyle = C.seed; x.fillRect(0, 0, W, H);
  x.fillStyle = '#FFFEFA';
  roundRect(x, 70, 70, W - 140, H - 140, 48); x.fill();
  x.strokeStyle = '#F0E1C2'; x.lineWidth = 3; x.stroke();
  // 七朵花
  pp.days.forEach((_, i) => {
    const cx = 200 + i * 113, cy = 330 + (i % 2 ? 26 : -10);
    x.strokeStyle = C.garden; x.lineWidth = 6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(cx, cy + 130); x.lineTo(cx, cy); x.stroke();
    x.fillStyle = C.sprout;
    x.beginPath(); x.ellipse(cx - 18, cy + 80, 22, 10, -0.6, 0, Math.PI * 2); x.fill();
    x.fillStyle = petals[i % petals.length];
    for (let k = 0; k < 5; k++) { const t = (k * 72 - 90) * Math.PI / 180; x.beginPath(); x.arc(cx + Math.cos(t) * 24, cy + Math.sin(t) * 24, 24, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = C.seed; x.beginPath(); x.arc(cx, cy, 15, 0, Math.PI * 2); x.fill();
  });
  x.fillStyle = C.soil; x.beginPath(); x.ellipse(W / 2, 500, 430, 26, 0, 0, Math.PI * 2); x.globalAlpha = .45; x.fill(); x.globalAlpha = 1;
  x.textAlign = 'center';
  x.fillStyle = C.forest; x.font = '700 64px "LXGW WenKai TC", serif';
  x.fillText('小園丁祝福卡', W / 2, 650);
  x.font = '400 42px "LXGW WenKai TC", serif';
  wrap(x, pp.blessing, W / 2, 760, W - 300, 74);
  x.fillStyle = '#566873'; x.font = '500 30px "Noto Sans TC", sans-serif';
  x.fillText(`完成 7 日灌溉護照・${today()}`, W / 2, H - 210);
  x.fillStyle = C.garden; x.font = '700 34px "LXGW WenKai TC", serif';
  x.fillText('DorDorLand 柔育花園 × Inner Work', W / 2, H - 150);
  return new Promise(r => cv.toBlob(r, 'image/png'));
}
function roundRect(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); }
function wrap(x, text, cx, y, max, lh) {
  let line = '';
  for (const ch of text) {
    if (x.measureText(line + ch).width > max && line) { x.fillText(line, cx, y); line = ch; y += lh; }
    else line += ch;
  }
  if (line) x.fillText(line, cx, y);
}
$('#b-save').addEventListener('click', async () => {
  const blob = await blessingBlob();
  if (!blob) { toast('圖片產生失敗，可以直接截圖保存'); return; }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = '小園丁祝福卡.png';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast('祝福卡已儲存');
});
$('#b-share').addEventListener('click', async () => {
  const text = `${pp.blessing}\n— DorDorLand 柔育花園 7 日灌溉護照`;
  try {
    const blob = await blessingBlob();
    const file = blob && new File([blob], '小園丁祝福卡.png', { type: 'image/png' });
    if (file && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text, url: location.origin + location.pathname }); return; }
    if (navigator.share) { await navigator.share({ title: '小園丁祝福卡', text, url: location.origin + location.pathname }); return; }
  } catch (err) { if (err?.name === 'AbortError') return; }
  const ok = await copyText(`${text}\n${location.origin}${location.pathname}`);
  toast(ok ? '已複製祝福文字，可以貼給想分享的人' : '可以用「儲存成圖片」再分享');
});

/* ── 5. 我的一株植物 ──
   澆水次數決定生長階段；植物永遠不會枯萎，也沒有懲罰機制。
   名字、紀錄、日記都只存在這個瀏覽器（localStorage），不上傳。 */
const PL = G.plants || { species: [], stages: [{ min: 0, name: '種子' }], directions: [], welcome: '' };
const potArt = $('#pot-art');
const speciesOf = id => PL.species.find(s => s.id === id) || PL.species[0] || { id: 'daisy', name: '植物', shape: 'daisy', petal: C.petal, center: C.sun };
let plant = store.get(KEYS.plant, null);
if (!plant || typeof plant !== 'object' || typeof plant.count !== 'number') plant = null;
const plantFresh = () => ({ name: '', species: PL.species[0]?.id || 'daisy', dir: 0, count: 0, log: [], diary: [], lastVisit: today() });
const pData = () => plant || (plant = plantFresh());
const stageIndex = n => PL.stages.reduce((idx, s, i) => (n >= s.min ? i : idx), 0);
const plantLabel = () => (plant?.name ? `「${plant.name}」` : '你的植物');
const savePlant = () => store.set(KEYS.plant, plant);

function bloomSVG(sp, cx, cy, k = 1) {
  if (sp.shape === 'lavender') {
    let s = `<path d="M${cx} ${cy + 14 * k} V${cy - 30 * k}" stroke="${C.garden}" stroke-width="${2 * k}"/>`;
    for (let i = 0; i < 8; i++) s += `<ellipse cx="${cx + (i % 2 ? 3.5 : -3.5) * k}" cy="${cy + 8 * k - i * 5.2 * k}" rx="${(4.6 - i * .3) * k}" ry="${(5.4 - i * .3) * k}" fill="${i % 3 ? sp.petal : sp.center}"/>`;
    return s;
  }
  if (sp.shape === 'rose') {
    let s = '';
    for (let i = 0; i < 5; i++) { const t = (i * 72 - 90) * Math.PI / 180; s += `<circle cx="${(cx + Math.cos(t) * 8 * k).toFixed(1)}" cy="${(cy + Math.sin(t) * 8 * k).toFixed(1)}" r="${9 * k}" fill="${sp.petal}"/>`; }
    return s + `<circle cx="${cx}" cy="${cy}" r="${8.5 * k}" fill="${sp.center}"/><path d="M${cx - 4 * k} ${cy} a${4 * k} ${4 * k} 0 1 1 ${5 * k} ${4 * k} a${2.6 * k} ${2.6 * k} 0 1 1 ${-2 * k} ${-5 * k}" fill="none" stroke="${sp.petal}" stroke-width="${1.6 * k}" stroke-linecap="round"/>`;
  }
  let s = '';
  for (let i = 0; i < 12; i++) s += `<ellipse cx="${cx}" cy="${cy - 11 * k}" rx="${4 * k}" ry="${10 * k}" fill="${sp.petal}" stroke="#F0E1C2" stroke-width="1" transform="rotate(${i * 30} ${cx} ${cy})"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${6.5 * k}" fill="${sp.center}"/>`;
}
function budSVG(sp, cx, cy) {
  const col = sp.shape === 'daisy' ? C.sprout : sp.petal;
  return `<path d="M${cx} ${cy + 8} C${cx - 9} ${cy} ${cx - 7} ${cy - 12} ${cx} ${cy - 17} C${cx + 7} ${cy - 12} ${cx + 9} ${cy} ${cx} ${cy + 8}Z" fill="${col}"/>
    <path d="M${cx} ${cy - 2} C${cx - 3} ${cy - 7} ${cx - 2} ${cy - 12} ${cx} ${cy - 15} C${cx + 2} ${cy - 12} ${cx + 3} ${cy - 7} ${cx} ${cy - 2}Z" fill="${sp.center}" opacity=".8"/>`;
}
const leaf = (y, side, s = 1) => side < 0
  ? `<path d="M100 ${y} C${100 - 16 * s} ${y - 2} ${100 - 26 * s} ${y - 14} ${100 - 24 * s} ${y - 24 * s} C${100 - 10 * s} ${y - 22 * s} 100 ${y - 12} 100 ${y}Z" fill="${C.sprout}"/>`
  : `<path d="M100 ${y} C${100 + 16 * s} ${y - 2} ${100 + 26 * s} ${y - 14} ${100 + 24 * s} ${y - 24 * s} C${100 + 10 * s} ${y - 22 * s} 100 ${y - 12} 100 ${y}Z" fill="${C.garden}"/>`;
function plantArt(sp, st) {
  const tops = [200, 166, 140, 112, 88, 78];
  const top = tops[Math.min(st, 5)];
  let s = `<ellipse cx="100" cy="208" rx="74" ry="12" fill="${C.soil}" opacity=".45"/><path d="M36 208 C56 186 144 186 164 208Z" fill="${C.soil}"/>`;
  if (st === 0) return s + `<g class="p-grow"><ellipse cx="100" cy="194" rx="11" ry="8" fill="#7A5236"/><path d="M97 189 C100 193 103 193 105 190" stroke="${C.seed}" stroke-width="1.5" fill="none"/></g>`;
  s += `<g class="p-grow"><path d="M100 202 C97 ${(202 + top) / 2 + 10} 104 ${(202 + top) / 2 - 10} 100 ${top}" stroke="${C.garden}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if (st === 1) s += leaf(top + 2, -1, .7) + leaf(top + 2, 1, .7);
  else {
    const ys = st === 2 ? [180, 160] : st === 3 ? [184, 164, 142] : [186, 166, 146, 124];
    ys.forEach((y, i) => { s += leaf(y, i % 2 ? 1 : -1, 1 - i * .06); });
  }
  if (st >= 5) {
    s += `<path d="M100 150 C88 140 78 128 70 112" stroke="${C.garden}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M100 136 C112 126 122 114 132 102" stroke="${C.garden}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  }
  s += '</g><g class="p-flower">';
  if (st === 3) s += budSVG(sp, 100, top);
  if (st >= 4) s += bloomSVG(sp, 100, top, 1.15);
  if (st >= 5) s += bloomSVG(sp, 70, 108, .8) + bloomSVG(sp, 132, 98, .85);
  return s + '</g>';
}
const canSVG = `<g class="can" aria-hidden="true"><path d="M150 40 h30 v24 a6 6 0 0 1 -6 6 h-18 a6 6 0 0 1 -6 -6Z" fill="${C.sprout}" stroke="${C.garden}" stroke-width="2"/><path d="M150 48 L124 34" stroke="${C.garden}" stroke-width="5" stroke-linecap="round"/><path d="M180 46 c10 0 10 16 0 16" fill="none" stroke="${C.garden}" stroke-width="2.5"/>
  <g class="drops" fill="#8FCBEB"><ellipse cx="120" cy="50" rx="2.4" ry="4"/><ellipse cx="112" cy="58" rx="2.4" ry="4"/><ellipse cx="124" cy="66" rx="2.4" ry="4"/></g></g>`;

function renderPlant() {
  const p = plant || plantFresh();
  const sp = speciesOf(p.species);
  const st = stageIndex(p.count);
  potArt.innerHTML = `<svg viewBox="0 0 200 230" role="img" aria-label="${esc(`${sp.name}，${PL.stages[st]?.name || ''}`)}">${plantArt(sp, st)}${canSVG}</svg>`;
  $('#plant-title').textContent = p.name ? `${p.name}` : `我的${sp.name}`;
  $('#plant-stage').textContent = PL.stages[st]?.name || '';
  $('#plant-count').textContent = `已灌溉 ${p.count} 次`;
  for (const r of document.querySelectorAll('#plant-species input')) r.checked = r.value === sp.id;
  for (const r of document.querySelectorAll('#plant-dirs input')) r.checked = Number(r.value) === (p.dir || 0);
  $('#plant-log-n').textContent = p.count;
  $('#plant-log-list').innerHTML = p.log.length
    ? p.log.map(l => `<li><time>${esc(l.at)}</time>${esc(l.what)}</li>`).join('') + (p.count > p.log.length ? `<li class="more">（只顯示最近 ${p.log.length} 次）</li>` : '')
    : '<li class="more">還沒有灌溉紀錄。完成一個小練習，就來澆第一次水吧。</li>';
  $('#diary-list').innerHTML = p.diary.map((d, i) => `<li><time>${esc(d.at)}</time><p>${esc(d.text)}</p><button class="x" type="button" data-del="${i}">刪除</button></li>`).join('');
}
$('#plant-species').innerHTML = PL.species.map(s => `<label class="opt"><input type="radio" name="plant-species" value="${esc(s.id)}"><span>${esc(s.name)}<small>${esc(s.note || '')}</small></span></label>`).join('');
$('#plant-dirs').innerHTML = PL.directions.map((d, i) => `<label class="opt"><input type="radio" name="plant-dir" value="${i}"><span>${esc(d)}</span></label>`).join('');
$('#plant-name').value = plant?.name || '';

function waterPlant(what, { quiet = false } = {}) {
  const p = pData();
  const before = stageIndex(p.count);
  p.count += 1;
  p.log.unshift({ at: today(), what });
  p.log = p.log.slice(0, 60);
  p.lastVisit = today();
  const ok = savePlant();
  renderPlant();
  const after = stageIndex(p.count);
  if (!reduced) {
    const pot = $('#pot');
    pot.classList.remove('watering'); void pot.offsetWidth; pot.classList.add('watering');
    setTimeout(() => pot.classList.remove('watering'), 1900);
  }
  const msg = after > before ? `${plantLabel()}${PL.stages[after].name} 🌱` : `為${plantLabel()}澆了一次水 💧`;
  if (!quiet) toast(ok ? msg : `${msg}（這個瀏覽器無法保存紀錄）`);
  return { msg, grew: after > before };
}
$('#plant-water').addEventListener('click', () => {
  const p = pData();
  waterPlant(PL.directions[p.dir || 0] || '照顧自己');
});
$('#plant-name').addEventListener('input', e => {
  pData().name = e.target.value.trim().slice(0, 12);
  savePlant();
  $('#plant-title').textContent = plant.name || `我的${speciesOf(plant.species).name}`;
});
$('#plant-species').addEventListener('change', e => { pData().species = e.target.value; savePlant(); renderPlant(); });
$('#plant-dirs').addEventListener('change', e => { pData().dir = Number(e.target.value) || 0; savePlant(); });
const diaryText = $('#diary-text');
diaryText.addEventListener('input', () => { $('#diary-left').textContent = `還可以寫 ${300 - diaryText.value.length} 字`; });
$('#diary-save').addEventListener('click', () => {
  const text = diaryText.value.trim();
  if (!text) { toast('先寫下一兩句話吧'); diaryText.focus(); return; }
  pData().diary.unshift({ at: today(), text: text.slice(0, 300) });
  const ok = savePlant();
  diaryText.value = ''; diaryText.dispatchEvent(new Event('input'));
  renderPlant();
  toast(ok ? '收進園丁日記了' : '這個瀏覽器無法保存日記，可以先複製下來');
});
$('#diary-list').addEventListener('click', e => {
  const b = e.target.closest('[data-del]');
  if (!b || !plant) return;
  plant.diary.splice(Number(b.dataset.del), 1);
  savePlant(); renderPlant();
  toast('已刪除這則日記');
  diaryText.focus();
});
$('#plant-export').addEventListener('click', () => {
  const p = plant || plantFresh();
  const sp = speciesOf(p.species);
  const lines = [
    'DorDorLand 柔育花園｜我的一株植物', '',
    `名字：${p.name || '（還沒取名）'}`, `植物：${sp.name}`, `生長：${PL.stages[stageIndex(p.count)]?.name || ''}`, `已灌溉：${p.count} 次`, `匯出日期：${today()}`, '',
    '— 灌溉紀錄 —', ...(p.log.length ? p.log.map(l => `${l.at}　${l.what}`) : ['（還沒有）']), '',
    '— 園丁日記 —', ...(p.diary.length ? p.diary.flatMap(d => [`${d.at}`, d.text, '']) : ['（還沒有）'])
  ];
  const url = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = '我的植物紀錄.txt';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast('已匯出成文字檔');
});
const plantConfirm = $('#plant-confirm');
$('#plant-reset').addEventListener('click', () => { plantConfirm.hidden = false; $('#plant-reset').hidden = true; $('#plant-no').focus(); });
$('#plant-no').addEventListener('click', () => { plantConfirm.hidden = true; $('#plant-reset').hidden = false; $('#plant-reset').focus(); });
$('#plant-yes').addEventListener('click', () => {
  plant = null; store.remove(KEYS.plant);
  $('#plant-name').value = '';
  plantConfirm.hidden = true; $('#plant-reset').hidden = false;
  $('#plant-welcome').hidden = true;
  renderPlant();
  toast('重新播下一顆種子 🌰');
  $('#plant-name').focus();
});
if (!store.ok) $('#plant-store').textContent = '這個瀏覽器目前無法保存（可能是無痕模式），關掉頁面後植物會回到種子。';
// 歡迎回來：不管離開多久，植物都還在
if (plant) {
  if (plant.lastVisit && plant.lastVisit !== today() && PL.welcome) {
    const w = $('#plant-welcome');
    w.textContent = PL.welcome; w.hidden = false;
  }
  plant.lastVisit = today(); savePlant();
}
renderPlant();

/* ── 6. 日誌分類 ── */
$('#cats').innerHTML = (G.journal?.categories || []).map(c => `<li><b>${esc(c.name)}</b><span>${esc(c.desc)}</span></li>`).join('');

/* ── 導覽列 ── */
const top = $('.top');
const menuBtn = $('.menu-btn');
const closeMenu = () => { top.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
menuBtn.addEventListener('click', () => {
  const open = !top.classList.contains('open');
  top.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});
const navDetails = [...document.querySelectorAll('.menu details')];
for (const d of navDetails) d.addEventListener('toggle', () => { if (d.open) navDetails.forEach(o => { if (o !== d) o.open = false; }); });
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) { closeMenu(); navDetails.forEach(d => d.open = false); } });
document.addEventListener('click', e => { if (!e.target.closest('.menu details')) navDetails.forEach(d => d.open = false); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const openD = navDetails.find(d => d.open);
  if (openD) { openD.open = false; openD.querySelector('summary').focus(); return; }
  if (top.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
});

/* ── 捲動淡入 ── */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(el => io.observe(el));
} else reveals.forEach(el => el.classList.add('in'));

/* ── 啟動 ── */
applyLinks();
renderPassport();
/* 從 IG 或其他地方帶連結進來：
   #zone-seed    直接打開花園地圖的種子園（其他區：herb / candle / sound / roots / birth）
   #checkin-rest 直接選好 Check-in 的某個狀態（seed / rest / season / sprout / bloom） */
function followHash() {
  const z = location.hash.match(/^#zone-([\w-]+)$/);
  if (z) { openZone(z[1], true); return; }
  const c = location.hash.match(/^#checkin-([\w-]+)$/);
  if (c && states.some(s => s.id === c[1])) {
    showState(c[1]);
    $('#checkin').scrollIntoView({ behavior: 'auto' });
  }
}
followHash();
addEventListener('hashchange', followHash);
})();
