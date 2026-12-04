// kontakt.mjs — grafiki strony Kontakt „poczta tuszem” (wybór 04.12): koperta ze znaczkiem i kasownikiem,
// stemple kroków 1–3, pieczęć „wysłane”. SVG idzie wprost do HTML (napisy w Deadsorze), więc powstają
// fragmenty _zrodla/czesci/kontakt-*.html. Użycie: node _zrodla/kontakt.mjs, potem node .github/buduj/sklej.mjs
import { writeFileSync } from 'node:fs';

let z = 1;
const siew = (s) => { z = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; };
const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
const n = (v) => +v.toFixed(1);
const poly = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';
const kropla = (x, y, r) => poly(Array.from({ length: 9 }, (_, i) => { const k = r * los(.75, 1.2), t = i / 9 * 6.283; return [x + k * Math.cos(t), y + k * Math.sin(t)]; }));
function plama(cx, cy, r, bryzgi = 24) {
  const f = [los(0, 6), los(0, 6)];
  let d = poly(Array.from({ length: 110 }, (_, i) => { const t = i / 110 * 6.283; let k = 1 + .09 * Math.sin(3 * t + f[0]) + .06 * Math.sin(8 * t + f[1]) + los(-.025, .025); if (i % 11 === 4) k += los(.08, .3); return [cx + r * k * Math.cos(t), cy + r * k * Math.sin(t)]; }));
  for (let i = 0; i < bryzgi; i++) { const t = los(0, 6.283), o = r * los(1.15, 1.8); d += kropla(cx + o * Math.cos(t), cy + o * Math.sin(t), Math.max(.7, r * los(.012, .07) * (2 - o / r))); }
  return d;
}
function strzep(x, y, w, h, m = 3) {
  const rogi = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], out = [];
  rogi.forEach(([a, b], i) => {
    const [c, d] = rogi[(i + 1) % 4], dl = Math.hypot(c - a, d - b), k = Math.max(1, Math.round(dl / 5));
    for (let j = 0; j < k; j++) { const t = j / k, o = los(-m, m) + (los() > .93 ? los(-m, m) * 1.6 : 0); out.push([a + (c - a) * t - (d - b) / dl * o, b + (d - b) * t + (c - a) / dl * o]); }
  });
  return poly(out);
}

const KAR = '#d4132b', KREW = '#8f0f22', KOSC = '#ece4da', TUSZ = '#0b0a0d', AKC = '#ff3550', FIO = '#6d3a8c', FIO2 = '#3f1f55', FIOS = '#9a62c0';
const svg = (vb, w, par = '', cls = '') => `<svg${cls && ` class="${cls}"`} viewBox="${vb}"${par && ` preserveAspectRatio="${par}"`} aria-hidden="true" focusable="false">${w}</svg>`;

// przetarcia gumowej pieczątki: dziury w masce, bez filtrów
let nrMaski = 0;
function odbitka(w, h, tresc, ile = 90) {
  const id = 'od' + (++nrMaski);
  let dz = '';
  for (let i = 0; i < ile; i++) dz += `<path d="${kropla(los(0, w), los(0, h), los(.35, i % 17 ? 1.5 : 5))}"/>`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w + 40}" height="${h + 40}"><rect x="-20" y="-20" width="${w + 40}" height="${h + 40}" fill="#fff"/><g fill="#000">${dz}</g></mask><g mask="url(#${id})">${tresc}</g>`;
}

// czarny kotek: ta sama sylwetka i czerwone oczy co w znaku
const glowa = 'M20 92C11 76 12 56 22 42L17 6L41 26C47 24.5 55 24.5 61 26L85 6L80 42C90 56 91 76 82 92Z';
const oczy = (k = AKC) => `<path fill="${k}" d="M28 56Q37 50 46 60Q35 65 28 56ZM74 56Q65 50 56 60Q67 65 74 56Z"/>`;
const wasy = (k) => `<path fill="none" stroke="${k}" stroke-width="1.3" stroke-linecap="round" d="M24 68L-2 63M24 74L0 76M25 80L5 88M78 68L104 63M78 74L102 76M77 80L97 88"/>`;

// ---------- A: Poczta tuszem ----------
siew('koperta');
function koperta() {
  let pasy = '';
  const pas = (x, y, i) => `<path fill="${i % 2 ? FIO : KAR}" d="${poly([[x, y], [x + 17, y + los(-.8, .8)], [x + 9, y + 11], [x - 8, y + 11 + los(-.8, .8)]])}"/>`;
  for (let x = 24, i = 0; x < 535; x += 30, i++) pasy += pas(x, 17, i) + pas(x, 302, i + 1);
  // rozdarte prawe oko koperty: poszarpany bok
  const brzeg = [[8, 9]];
  for (let x = 8; x <= 550; x += 9) brzeg.push([x, 9 + los(-1.6, 1.6)]);
  for (let y = 9; y <= 322; y += 8) brzeg.push([546 + los(-9, 7), y]);
  for (let x = 546; x >= 8; x -= 9) brzeg.push([x, 322 + los(-1.6, 1.6)]);
  for (let y = 322; y >= 9; y -= 12) brzeg.push([8 + los(-1.4, 1.4), y]);
  return svg('0 0 560 332', `<path fill="${FIO2}" d="${strzep(18, 18, 536, 312, 3)}"/><path fill="${KOSC}" d="${poly(brzeg)}"/>${pasy}`, 'none', 'koperta__papier');
}
siew('znaczek');
function znaczek() {
  let zeby = '';
  for (let x = 12; x <= 108; x += 12) zeby += `<circle cx="${x}" cy="4" r="4.2"/><circle cx="${x}" cy="136" r="4.2"/>`;
  for (let y = 16; y <= 126; y += 12) zeby += `<circle cx="4" cy="${y}" r="4.2"/><circle cx="116" cy="${y}" r="4.2"/>`;
  return svg('0 0 120 140', `<mask id="zeby"><rect x="4" y="4" width="112" height="132" fill="#fff"/><g fill="#000">${zeby}</g></mask><g mask="url(#zeby)"><rect width="120" height="140" fill="#fbf7f0"/><rect x="13" y="13" width="94" height="114" fill="${KAR}"/><image href="/assety/kot-320.webp" x="14" y="24" width="92" height="92"/></g>`, '', 'znaczek');
}
siew('kasownik');
function kasownik() {
  let fale = '';
  for (let i = 0; i < 4; i++) { let d = ''; for (let x = 150; x <= 262; x += 4) d += `${x > 150 ? 'L' : 'M'}${x} ${n(47 + i * 17 + Math.sin(x / 11) * 5)}`; fale += `<path d="${d}"/>`; }
  return svg('0 0 270 150', odbitka(270, 150, `<g fill="none" stroke="${FIO2}"><circle cx="75" cy="75" r="68" stroke-width="4.5"/><circle cx="75" cy="75" r="43" stroke-width="2.5"/><g stroke-width="4">${fale}</g></g><path id="luk-g" fill="none" d="M21 75A54 54 0 0 1 129 75"/><path id="luk-d" fill="none" d="M10 75A65 65 0 0 0 140 75"/><g fill="${FIO2}" class="wyd" font-size="21" letter-spacing="2" text-anchor="middle"><text><textPath href="#luk-g" startOffset="50%">cybersora</textPath></text><text><textPath href="#luk-d" startOffset="50%">cybersora</textPath></text></g><g transform="translate(49 49) scale(.51)"><path fill="${FIO2}" d="${glowa}"/>${oczy(KOSC)}</g>`, 150), '', 'kasownik');
}
const stempelNr = (nr, kat, kolor) => { siew('nr' + nr); return svg('0 0 64 64', odbitka(64, 64, `<g transform="rotate(${kat} 32 32)"><path fill="none" stroke="${kolor}" stroke-width="4" d="${strzep(7, 7, 50, 50, 1.4)}"/><path fill="none" stroke="${kolor}" stroke-width="1.6" d="${strzep(13, 13, 38, 38, .8)}"/><text x="32" y="43" text-anchor="middle" fill="${kolor}" class="wyd" font-size="33">${nr}</text></g>`, 34), '', 'nr'); };
function pieczecWyslane(kolor) {
  siew('pieczeca');
  return svg('0 0 320 130', odbitka(320, 130, `<g fill="none" stroke="${kolor}"><path stroke-width="7" d="${strzep(10, 10, 300, 110, 2)}"/><path stroke-width="2.5" d="${strzep(22, 22, 276, 86, 1.2)}"/></g><text x="160" y="87" text-anchor="middle" fill="${kolor}" class="wyd" font-size="62" letter-spacing="3">wysłane</text>`, 230), '', 'pieczec');
}

const czesc = (nazwa, w) => writeFileSync(new URL(`./czesci/kontakt-${nazwa}.html`, import.meta.url), w + String.fromCharCode(10));
czesc('koperta', koperta() + znaczek() + kasownik());
[[-7, KAR], [5, FIOS], [-3, KAR]].forEach(([kat, kolor], i) => czesc(`nr${i + 1}`, stempelNr(i + 1, kat, kolor)));
czesc('wyslane', pieczecWyslane(AKC));
console.log('fragmenty kontakt-* gotowe');
