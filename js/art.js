/* 手繪植物與圖示：首頁和花園練習頁共用 */
(() => {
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
const iconSVG = kind => `<svg viewBox="0 0 72 72" aria-hidden="true">${ICONS[kind] || ICONS.seed}</svg>`;
const G = window.GARDEN = window.GARDEN || {};
G.art = { C, flower, plantSVG, iconSVG };
})();
