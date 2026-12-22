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

const { C, flower, plantSVG, iconSVG } = G.art;

/* ── 1. 今天的我 ── */
const states = G.states || [];
const zones = G.zones || [];
const programs = G.programs || [];
const statesEl = $('#states');
const resultEl = $('#result');
let current = null;

statesEl.innerHTML = states.map(s => `<button type="button" aria-pressed="false" data-state="${esc(s.id)}" aria-controls="result">${plantSVG(s.plant)}<span><b>${esc(s.name)}</b>${esc(s.feel)}</span></button>`).join('');
resultEl.innerHTML = `<div class="mood-wait">${plantSVG('sprout')}<p class="w">先感受一下此刻的自己，<span class="nb">選一個最像的。</span></p></div>`;

statesEl.addEventListener('click', e => {
  const btn = e.target.closest('[data-state]');
  if (btn) showState(btn.dataset.state);
});

function showState(id) {
  const s = states.find(x => x.id === id);
  if (!s) return;
  current = s;
  for (const b of statesEl.children) b.setAttribute('aria-pressed', String(b.dataset.state === id));
  resultEl.innerHTML = `<p class="w">${esc(s.words)}</p>
    <p class="over">今天的小練習</p><p class="do">${esc(s.task)}</p>
    <div class="row"><button class="btn main" type="button" data-act="water">做完了，去澆水</button><button class="btn" type="button" data-act="copy">複製練習</button></div>
    <p class="over">想多走一點</p><ul class="lines">${s.explore.map(x => `<li><a href="${x.zone ? `#zone-${esc(x.zone)}` : esc(x.href)}"${x.zone ? ` data-zone="${esc(x.zone)}"` : ''}><b>${esc(x.label)}</b></a></li>`).join('')}</ul>`;
  resultEl.focus({ preventScroll: true });
  // 手機上結果在選項下面，帶過去看；電腦上就在旁邊，不用捲動
  if (matchMedia('(max-width:760px)').matches) resultEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

resultEl.addEventListener('click', async e => {
  const b = e.target.closest('[data-zone],[data-act]');
  if (!b || !current) return;
  if (b.dataset.zone) { e.preventDefault(); openZone(b.dataset.zone, true); return; }
  if (b.dataset.act === 'copy') {
    const ok = await copyText(`今天的小練習｜${current.task}\n— DorDorLand 朵嶼｜柔育花園 x Inner Work`);
    toast(ok ? '已複製今天的小練習' : '這個瀏覽器無法自動複製，請手動選取文字');
  } else waterAndLook(`今天的我：${current.task}`);
});

/* 以前收藏過練習的人，還是看得到自己的收藏 */
function renderSaved() {
  const saved = store.get(KEYS.saved, []);
  $('#saved').hidden = !saved.length;
  $('#saved-n').textContent = saved.length;
  $('#saved-list').innerHTML = saved.map((t, i) => `<li>${esc(t.task)} <button class="link-btn" type="button" data-rm="${i}">移除</button></li>`).join('');
}
$('#saved-list').addEventListener('click', e => {
  const b = e.target.closest('[data-rm]');
  if (!b) return;
  const saved = store.get(KEYS.saved, []);
  saved.splice(Number(b.dataset.rm), 1);
  store.set(KEYS.saved, saved);
  renderSaved();
});
renderSaved();

/* ── 2. 花園地圖 ── */
const zonesEl = $('#zones');
const panel = $('#zone-panel');
let openId = null;
zonesEl.innerHTML = zones.map(z => `<li><button class="sign" type="button" data-zone="${esc(z.id)}" aria-expanded="false" aria-controls="zone-panel" style="--x:${z.x}%;--y:${z.y}%;--mx:${z.mx ?? z.x}%;--my:${z.my ?? z.y}%">
  <span class="pin">${iconSVG(z.icon)}<span class="pin-name">${esc(z.name)}</span></span></button></li>`).join('');
zonesEl.addEventListener('click', e => {
  const b = e.target.closest('[data-zone]');
  if (b) openZone(b.dataset.zone, true);
});
const markZone = id => { for (const b of zonesEl.querySelectorAll('[data-zone]')) b.setAttribute('aria-expanded', String(b.dataset.zone === id)); };

function openZone(id, scroll) {
  const z = zones.find(x => x.id === id);
  if (!z) return;
  openId = id;
  markZone(id);
  const related = programs.filter(p => z.programs.includes(p.id));
  panel.innerHTML = `
    <div><div class="g-head">${iconSVG(z.icon)}<div><h3>${esc(z.name)}</h3><p>${esc(z.themes.slice(0, 3).join('、'))}</p></div></div><p>${esc(z.intro)}</p>
      <p class="over">可以一起走的課程</p><ul class="lines">${related.map(p => `<li><a href="courses.html#program-${esc(p.id)}"><b>${esc(p.name)}</b><span>${p.status === 'open' && p.price ? esc(p.price) : '籌備中'}</span></a></li>`).join('')}${z.shop ? '<li><a href="candles.html"><b>蘊心燭</b><span>150 元起</span></a></li>' : ''}</ul></div>
    <div class="zone-do"><p class="over">帶走一個小練習</p><h3>${esc(z.practice.title)}</h3><ol>${z.practice.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="row"><button class="btn main" type="button" data-water>做完了，去澆水</button><button class="btn" type="button" data-back>回到地圖</button></div></div>`;
  panel.hidden = false;
  // 網址會變成這個角落的連結，可以直接複製去貼 IG
  try { history.replaceState(null, '', `#zone-${id}`); } catch {}
  if (scroll) { panel.focus({ preventScroll: true }); panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }
}
panel.addEventListener('click', e => {
  if (e.target.closest('[data-back]')) {
    const id = openId;
    panel.hidden = true; openId = null;
    markZone(null);
    try { history.replaceState(null, '', '#map'); } catch {}
    $('#map').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    zonesEl.querySelector(`[data-zone="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (e.target.closest('[data-water]')) {
    const z = zones.find(x => x.id === openId);
    if (z) waterAndLook(`${z.name}：${z.practice.title}`);
  }
});

/* 澆水，並走到植物旁邊看它長大 */
function waterAndLook(what) {
  $('#my-plant').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => waterPlant(what), reduced ? 0 : 700);
}

/* ── 3. 七天養一株植物：7 日灌溉護照 ── */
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

seedsEl.innerHTML = pp.days.map((d, i) => `<li><button class="day" type="button" data-day="${esc(d.id)}" aria-controls="day-panel">${daySVG(i)}<b>${i + 1}</b><span>${esc(d.name)}</span></button></li>`).join('');

function renderPassport() {
  const n = pp.days.filter(d => ppData.done[d.id]).length;
  const total = pp.days.length;

  pp.days.forEach((d, i) => {
    const b = seedsEl.querySelector(`[data-day="${d.id}"]`);
    const done = Boolean(ppData.done[d.id]);
    b.classList.toggle('done', done);
    b.setAttribute('aria-current', String(d.id === activeDay));
    b.setAttribute('aria-label', `第 ${i + 1} 天 ${d.name}，${done ? '已完成' : '還沒完成'}`);
  });
  const i = pp.days.findIndex(d => d.id === activeDay);
  const d = pp.days[i];
  if (d) {
    const done = ppData.done[d.id];
    dayPanel.innerHTML = `<div class="txt"><p class="over">第 ${i + 1} 天・${esc(d.name)}</p><p>${esc(d.task)}</p>
      ${done ? `<p class="note-s" style="margin-top:6px">🌸 已在 ${esc(done)} 完成</p>` : ''}</div>
      <button class="btn ${done ? '' : 'main'}" type="button" data-toggle="${esc(d.id)}">${done ? '取消完成' : '做完了，去澆水'}</button>`;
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
    waterPlant(`7 日灌溉護照 第 ${n} 天｜${pp.days[n - 1]?.name || ''}`, { quiet: true });
    toast(next ? '種子發芽了 🌱 你的植物也喝到一次水' : '七朵花都開了，祝福卡在下面 🌸');
  }
  if (!saved && store.ok === false) toast('這個瀏覽器無法保存紀錄，關掉頁面後會重新開始');
  renderPassport();
  dayPanel.querySelector('[data-toggle]')?.focus();
});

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
  x.fillText('DorDorLand 朵嶼｜柔育花園 x Inner Work', W / 2, H - 150);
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
  const text = `${pp.blessing}\n— DorDorLand 朵嶼｜柔育花園 x Inner Work・7 日灌溉護照`;
  try {
    const blob = await blessingBlob();
    const file = blob && new File([blob], '小園丁祝福卡.png', { type: 'image/png' });
    if (file && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text, url: location.origin + location.pathname }); return; }
    if (navigator.share) { await navigator.share({ title: '小園丁祝福卡', text, url: location.origin + location.pathname }); return; }
  } catch (err) { if (err?.name === 'AbortError') return; }
  const ok = await copyText(`${text}\n${location.origin}${location.pathname}`);
  toast(ok ? '已複製祝福文字，可以貼給想分享的人' : '可以用「儲存成圖片」再分享');
});

/* ── 我的一株植物 ──
   澆水次數決定生長階段；植物永遠不會枯萎，也沒有懲罰機制。
   名字、紀錄、日記都只存在這個瀏覽器（localStorage），不上傳。 */
const PL = G.plants || { species: [], stages: [{ min: 0, name: '種子' }], welcome: '' };
const potArt = $('#pot-art');
const speciesOf = id => PL.species.find(s => s.id === id) || PL.species[0] || { id: 'daisy', name: '植物', shape: 'daisy', petal: C.petal, center: C.sun };
let plant = store.get(KEYS.plant, null);
if (!plant || typeof plant !== 'object' || typeof plant.count !== 'number') plant = null;
const plantFresh = () => ({ name: '', species: PL.species[0]?.id || 'daisy', count: 0, log: [], diary: [], lastVisit: today() });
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
  potArt.innerHTML = `<svg viewBox="${st < 2 ? '0 100 200 130' : '0 0 200 230'}" role="img" aria-label="${esc(`${sp.name}，${PL.stages[st]?.name || ''}`)}">${plantArt(sp, st)}${canSVG}</svg>`;
  $('#plant-title').textContent = p.name ? `${p.name}` : `我的${sp.name}`;
  $('#plant-stage').textContent = PL.stages[st]?.name || '';
  $('#plant-count').textContent = `已灌溉 ${p.count} 次`;
  for (const r of document.querySelectorAll('#plant-species input')) r.checked = r.value === sp.id;
  $('#plant-log-n').textContent = p.count;
  $('#plant-log-list').innerHTML = p.log.length
    ? p.log.map(l => `<li><time>${esc(l.at)}</time>${esc(l.what)}</li>`).join('') + (p.count > p.log.length ? `<li class="more">（只顯示最近 ${p.log.length} 次）</li>` : '')
    : '<li class="more">還沒有灌溉紀錄。完成一個小練習，就來澆第一次水吧。</li>';
  $('#diary-list').innerHTML = p.diary.map((d, i) => `<li><time>${esc(d.at)}</time><p>${esc(d.text)}</p><button class="x" type="button" data-del="${i}">刪除</button></li>`).join('');
}
$('#plant-species').innerHTML = PL.species.map(s => `<label class="opt"><input type="radio" name="plant-species" value="${esc(s.id)}"><span>${esc(s.name)}<small>${esc(s.note || '')}</small></span></label>`).join('');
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
$('#plant-name').addEventListener('input', e => {
  pData().name = e.target.value.trim().slice(0, 12);
  savePlant();
  $('#plant-title').textContent = plant.name || `我的${speciesOf(plant.species).name}`;
});
$('#plant-species').addEventListener('change', e => { pData().species = e.target.value; savePlant(); renderPlant(); });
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
    'DorDorLand 朵嶼｜柔育花園 x Inner Work・我的一株植物', '',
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
  renderPlant();
  toast('重新播下一顆種子 🌰');
  $('#plant-name').focus();
});
if (!store.ok) $('#plant-store').textContent = '這個瀏覽器目前無法保存（可能是無痕模式），關掉頁面後植物會回到種子。';
// 歡迎回來：不管離開多久，植物都還在
if (plant) {
  if (plant.lastVisit && plant.lastVisit !== today() && PL.welcome) {
    $('#week-say').textContent = PL.welcome;
  }
  plant.lastVisit = today(); savePlant();
}
renderPlant();

/* ── 啟動 ── */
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
