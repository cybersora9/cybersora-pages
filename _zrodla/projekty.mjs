// projekty.mjs — grafiki strony Projekty (wybór 04.12): Pycodemath „Brudnopis”, SalonDesk (nożyczki, kalendarz, grzebień),
// SoraFlux (plik w plik), SoraPDF (spięte kartki), SoraEbookReader (nadpalone strony, wstążka), Sadzonki (pędy z pęknięć).
// Kroje w SVG: klasy .pj-wyd / .pj-mono w kolaz.css (bez atrybutów style). Daty na kartkach to sama ozdoba.
// Użycie: node _zrodla/projekty.mjs, potem node .github/buduj/sklej.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const czesc = (nazwa, w) => writeFileSync(new URL(`./czesci/projekty-${nazwa}.html`, import.meta.url), w + String.fromCharCode(10));

// ================= Pycodemath: Brudnopis =================
{
let z = 1;
const siew = (s) => { z = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; };
const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
const n = (v) => +v.toFixed(1);
const linia = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
const poly = (pts) => linia(pts) + 'Z';
// zawsze ten sam kierunek obiegu, żeby nakładające się kształty w jednej ścieżce nie robiły dziur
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
// gładka krzywa przez punkty (Catmull-Rom), próbkowana gęsto
function krzywa(P, gest = 22) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
    for (let j = 0; j < gest; j++) {
      const t = j / gest, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
const normalna = (s, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
// pociągnięcie pędzlem: wypełniona wstęga o zmiennej grubości
function pedzel(P, grubosc, szum = .09) {
  const s = krzywa(P), L = [], R = [];
  s.forEach((p, i) => {
    const t = i / (s.length - 1), nn = normalna(s, i), w = (typeof grubosc === 'function' ? grubosc(t) : grubosc) / 2;
    const a = w * (1 + los(-szum, szum)), b = w * (1 + los(-szum, szum));
    L.push([p[0] + nn[0] * a, p[1] + nn[1] * a]); R.push([p[0] - nn[0] * b, p[1] - nn[1] * b]);
  });
  return poly(L.concat(R.reverse()));
}
const nacisk = (w) => (t) => w * (.45 + .55 * Math.sin(Math.PI * (.12 + .76 * t)));

const KAR = '#d4132b', KREW = '#8f0f22', KOSC = '#ece4da', TUSZ = '#0b0a0d', AKC = '#ff3550', FIO = '#6d3a8c', FIO2 = '#3f1f55', FIOS = '#9a62c0', WEG = '#16131a';
const svg = (vb, w, cls, par = '') => `<svg class="pj-oz pj-${cls}" viewBox="${vb}"${par && ` preserveAspectRatio="${par}"`} aria-hidden="true" focusable="false">${w}</svg>`;

// pismo tuszem: znaki jako pociągnięcia w polu 60 x 100 (linia bazowa 90)
const ZNAKI = {
  n: { w: 54, s: [[[10, 44], [12, 66], [10, 90]], [[11, 60], [24, 44], [40, 46], [43, 64], [42, 82], [50, 88]]] },
  '(': { w: 30, s: [[[26, 14], [12, 38], [10, 64], [24, 100]]] },
  ')': { w: 30, s: [[[6, 14], [20, 38], [20, 64], [6, 100]]] },
  '+': { w: 50, s: [[[6, 63], [24, 61], [44, 60]], [[25, 41], [24, 62], [25, 82]]] },
  1: { w: 36, s: [[[8, 38], [19, 28], [24, 18]], [[24, 18], [23, 54], [24, 90]]] },
  2: { w: 52, s: [[[10, 34], [22, 19], [40, 22], [41, 40], [24, 62], [9, 87]], [[9, 87], [26, 84], [47, 88]]] },
};
function pismo(tekst, gr = 8.5) {
  let x = 0, d = '';
  for (const c of tekst) {
    if (c === ' ') { x += 16; continue; }
    const g = ZNAKI[c];
    for (const s of g.s) d += pedzel(s.map(([a, b]) => [a + x + los(-1, 1), b + los(-1, 1)]), nacisk(gr), .14);
    x += g.w + 6;
  }
  return { d, w: x };
}

const logoSvg = readFileSync(join(repo, 'assety', 'loga', 'pycodemath.svg'), 'utf8');
const logoTresc = logoSvg.slice(logoSvg.indexOf('<g'), logoSvg.lastIndexOf('</svg>'));

// odbita pieczęć „refuted”
let nrMaski = 0;
function odbitka(w, h, tresc, ile = 90) {
  const id = 'pj-od' + (++nrMaski);
  let dz = '';
  for (let i = 0; i < ile; i++) dz += `<path d="${kropla(los(0, w), los(0, h), los(.35, i % 17 ? 1.5 : 4.5))}"/>`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w + 40}" height="${h + 40}"><rect x="-20" y="-20" width="${w + 40}" height="${h + 40}" fill="#fff"/><g fill="#000">${dz}</g></mask><g mask="url(#${id})">${tresc}</g>`;
}

// ================= A: Brudnopis =================
function kartkaA() {
  siew('kartkaA');
  const brzeg = strzep(26, 24, 268, 196, 3.4);
  let kratka = '';
  for (let x = 30; x <= 300; x += 19) kratka += `M${x} 10V240`;
  for (let y = 28; y <= 236; y += 19) kratka += `M10 ${y}H310`;
  const logo = logoTresc.replace('#f6f2f3', TUSZ);
  return svg('0 0 320 246', `<path fill="${FIO2}" transform="rotate(-6 160 123)" d="${strzep(30, 28, 262, 192, 3)}"/>
<g transform="rotate(2.5 160 123)"><clipPath id="pj-kk"><path d="${brzeg}"/></clipPath><path fill="${KOSC}" d="${brzeg}"/>
<g clip-path="url(#pj-kk)"><path stroke="#8a74a8" stroke-width="1" opacity=".5" fill="none" d="${kratka}"/><path stroke="${KAR}" stroke-width="2" fill="none" d="M66 10V240"/></g></g>
<path fill="#c9bba6" opacity=".85" transform="rotate(-34 52 40)" d="${strzep(6, 28, 92, 26, 2.2)}"/>
<g transform="translate(66 62) scale(1.06) translate(-4 0)">${logo}</g>
<path fill="${KAR}" d="${pedzel([[80, 196], [150, 188], [226, 192], [262, 180]], nacisk(8), .3)}"/>`, 'a-kartka');
}
function wzorA() {
  siew('wzorA');
  const g = pismo('n(n+1)'), d2 = pismo('2', 9), s = pismo('(n+1)', 8);
  const kreska = pedzel([[0, 118], [g.w * .35, 114], [g.w * .7, 116], [g.w + 6, 110]], nacisk(9), .25);
  return svg(`-70 -6 ${g.w + 170} 220`, `<path fill="${FIO}" opacity=".75" d="${plama(g.w - 12, 100, 66, 46)}"/>
<path fill="${KOSC}" d="${g.d}"/><path fill="${AKC}" d="${kreska}"/><g transform="translate(${n(g.w / 2 - 28)} 112)"><path fill="${KOSC}" d="${d2.d}"/></g>
<path fill="${FIOS}" d="${pedzel([[-52, 70], [-36, 60], [-16, 66]], nacisk(6), .2)}${pedzel([[-54, 92], [-34, 86], [-14, 90]], nacisk(6), .2)}"/>
<path fill="${KAR}" d="${kropla(g.w + 66, 40, 7)}${kropla(g.w + 84, 62, 3.4)}${kropla(g.w + 52, 22, 2.6)}"/>`, 'a-wzor');
}
function poprawkaA() {
  siew('popA');
  const plus = pismo('+1', 10);
  return svg('0 0 640 250', `<path fill="${KREW}" transform="rotate(1.6 240 140)" d="${strzep(22, 62, 428, 150, 3.5)}"/>
<path fill="${KOSC}" transform="rotate(-1.4 240 140)" d="${strzep(16, 56, 426, 148, 3.6)}"/>
<text x="46" y="166" fill="#141013" class="pj-mono" font-size="50" textLength="250" lengthAdjust="spacingAndGlyphs">range(n</text>
<text x="368" y="166" fill="#141013" class="pj-mono" font-size="50">)</text>
<path fill="${KAR}" d="${pedzel([[310, 190], [326, 170], [334, 148]], nacisk(8), .2)}${pedzel([[334, 148], [344, 172], [356, 188]], nacisk(8), .2)}"/>
<g transform="translate(282 18) scale(1.02)"><path fill="${KAR}" d="${plus.d}"/></g>
<path fill="${KAR}" d="${pedzel([[44, 186], [110, 181], [180, 187], [292, 178]], nacisk(5), .35)}"/>
<g transform="translate(398 70) rotate(-11 112 56)"><path fill="${TUSZ}" opacity=".93" d="${strzep(-2, 4, 232, 106, 3)}"/>${odbitka(230, 112, `<path fill="none" stroke="${AKC}" stroke-width="6" d="${strzep(10, 16, 208, 82, 1.8)}"/><path fill="none" stroke="${AKC}" stroke-width="2" d="${strzep(18, 24, 192, 66, 1)}"/><text x="114" y="75" text-anchor="middle" fill="${AKC}" class="pj-wyd" font-size="50" letter-spacing="2">refuted</text>`, 120)}</g>`, 'a-poprawka');
}

czesc('brudnopis', kartkaA() + wzorA());
czesc('poprawka', poprawkaA());
}

// ================= pozostałe projekty =================
{
let z = 1;
const siew = (s) => { z = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; };
const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
const n = (v) => +v.toFixed(1);
const linia = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
const poly = (pts) => linia(pts) + 'Z';
const kropla = (x, y, r) => poly(Array.from({ length: 9 }, (_, i) => { const k = r * los(.75, 1.2), t = i / 9 * 6.283; return [x + k * Math.cos(t), y + k * Math.sin(t)]; }));
function plama(cx, cy, r, bryzgi = 24) {
  const f = [los(0, 6), los(0, 6)];
  let d = poly(Array.from({ length: 110 }, (_, i) => { const t = i / 110 * 6.283; let k = 1 + .09 * Math.sin(3 * t + f[0]) + .06 * Math.sin(8 * t + f[1]) + los(-.025, .025); if (i % 11 === 4) k += los(.08, .3); return [cx + r * k * Math.cos(t), cy + r * k * Math.sin(t)]; }));
  for (let i = 0; i < bryzgi; i++) { const t = los(0, 6.283), o = r * los(1.15, 1.8); d += kropla(cx + o * Math.cos(t), cy + o * Math.sin(t), Math.max(.7, r * los(.012, .07) * (2 - o / r))); }
  return d;
}
function brzegi(rogi, m = 3, krok = 5) {
  const out = [];
  rogi.forEach(([a, b], i) => {
    const [c, d] = rogi[(i + 1) % rogi.length], dl = Math.hypot(c - a, d - b), k = Math.max(1, Math.round(dl / krok));
    for (let j = 0; j < k; j++) { const t = j / k, o = los(-m, m) + (los() > .93 ? los(-m, m) * 1.6 : 0); out.push([a + (c - a) * t - (d - b) / dl * o, b + (d - b) * t + (c - a) / dl * o]); }
  });
  return out;
}
const strzep = (x, y, w, h, m = 3) => poly(brzegi([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], m));
function krzywa(P, gest = 20) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
    for (let j = 0; j < gest; j++) { const t = j / gest, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); }
  }
  out.push(P[P.length - 1]);
  return out;
}
function pedzel(P, grubosc, szum = .1) {
  const s = krzywa(P), L = [], R = [];
  s.forEach((p, i) => {
    const t = i / (s.length - 1), a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nn = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    const w = (typeof grubosc === 'function' ? grubosc(t) : grubosc) / 2, u = w * (1 + los(-szum, szum)), v = w * (1 + los(-szum, szum));
    L.push([p[0] + nn[0] * u, p[1] + nn[1] * u]); R.push([p[0] - nn[0] * v, p[1] - nn[1] * v]);
  });
  return poly(L.concat(R.reverse()));
}

const KAR = '#d4132b', KREW = '#8f0f22', KOSC = '#ece4da', TUSZ = '#0b0a0d', AKC = '#ff3550', FIO = '#6d3a8c', FIO2 = '#3f1f55', FIOS = '#9a62c0', STAL = '#cfc6bd';
const svg = (w, h, tresc, cls = '', vb = `0 0 ${w} ${h}`) => `<svg class="pj-oz${cls && ` pj-${cls}`}" viewBox="${vb}" width="${w}" height="${h}" aria-hidden="true" focusable="false">${tresc}</svg>`;

// ---------- SalonDesk: zerwane kartki z kalendarza, nożyczki, grzebień ----------
function kartkaKal(x, y, kat, dzien, nr, pasek, i) {
  siew('kal' + nr);
  const brzeg = strzep(0, 0, 112, 132, 2);
  let zerw = [[0, 6]];
  for (let a = 0; a <= 112; a += 7) zerw.push([a, los(-9, 9)]);
  zerw.push([112, 6], [112, 132], [0, 132]);
  return `<g transform="translate(${x} ${y}) rotate(${kat} 56 66)"><g class="pj-ef pj-ef--spad pj-i${i}"><path fill="#050406" opacity=".6" transform="translate(7 8)" d="${brzeg}"/><path fill="${KOSC}" d="${poly(zerw)}"/><path fill="${pasek}" d="${strzep(-1, 10, 114, 32, 1.6)}"/><text x="56" y="33" text-anchor="middle" fill="${KOSC}" class="pj-mono" font-size="19" letter-spacing="3">${dzien}</text><text x="56" y="112" text-anchor="middle" fill="#141013" class="pj-wyd" font-size="70">${nr}</text></g></g>`;
}
function kalendarz() {
  siew('plamaKal');
  const pl = plama(232, 96, 66, 46);
  return svg(470, 190, `<path fill="${FIO2}" d="${pl}"/>${kartkaKal(40, 38, -13, 'PON', 14, FIO, 0)}${kartkaKal(170, 14, 4, 'WT', 15, KAR, 1)}${kartkaKal(316, 42, 16, 'ŚR', 16, KREW, 2)}`, 'kal');
}
function nozyczki() {
  siew('noz');
  let kreski = '';
  for (let x = 8; x < 222; x += 30) kreski += pedzel([[x, 100 + los(-2, 2)], [x + 16, 100 + los(-2, 2)]], 7, .25);
  const ostrze = (k, kat) => `<g transform="rotate(${kat})"><path fill="${k}" d="M-4 -9L118 -3L128 1L6 13Z"/><path fill="${k}" d="${pedzel([[4, 2], [-34, 8], [-62, 14]], 13, .08)}"/><path fill="none" stroke="${KAR}" stroke-width="13" d="${poly(Array.from({ length: 28 }, (_, i) => { const t = i / 28 * 6.283; return [-88 + (29 + los(-1.5, 1.5)) * Math.cos(t), 18 + (22 + los(-1.5, 1.5)) * Math.sin(t)]; }))}"/></g>`;
  return svg(470, 170, `<path fill="${FIOS}" d="${kreski}"/><g class="pj-ef pj-ef--tnij"><g transform="translate(262 98) scale(-1 1)">${ostrze('#a79d94', -15)}<g transform="scale(1 -1)">${ostrze(KOSC, -13)}</g><circle r="8" fill="${TUSZ}"/><circle r="3" fill="${KOSC}"/></g></g>`, 'noz');
}
function grzebien() {
  siew('grz');
  const P = [[8, 12], [352, 6], [360, 30], [354, 44]];
  for (let x = 344; x >= 24; x -= 16) { const h = x > 190 ? 92 : 84; P.push([x, 42], [x - 2, h + los(-3, 3)], [x - 7, h + 5], [x - 10, 42]); }
  P.push([10, 46], [2, 26]);
  return svg(380, 118, `<g transform="rotate(-4 190 50)"><path fill="${KREW}" transform="translate(7 9)" d="${poly(P)}"/><path fill="${FIOS}" d="${poly(P)}"/><path fill="${FIO}" d="${pedzel([[20, 22], [180, 18], [344, 17]], 8, .3)}"/></g><path fill="${KAR}" d="${kropla(372, 74, 6)}${kropla(358, 98, 3.4)}"/>`, 'grz');
}

// ---------- SoraFlux: strzęp jednego pliku przechodzący w drugi ----------
function przemiana(z1, na, k1, k2, ziarno) {
  siew(ziarno);
  // lewy plik: zagięty róg, prawy bok rwie się na strzępy
  const lewy = [[8, 14], [112, 12], [146, 46]];
  for (let y = 52; y <= 168; y += 9) lewy.push([140 + los(-18, 14), y]);
  lewy.push([10, 172]);
  const prawy = [[380, 14], [448, 12], [482, 46], [486, 172], [382, 170]];
  for (let y = 160; y >= 20; y -= 9) prawy.push([382 + los(-16, 16), y]);
  let strz = '';
  for (let i = 0; i < 30; i++) {
    const t = i / 29, x = 156 + t * 196 + los(-10, 10), y = 90 + Math.sin(t * 5.4) * 30 + los(-34, 34), s = 7 + los(0, 17) * (.5 + Math.abs(t - .5));
    strz += `<path fill="${t < .5 ? (i % 3 ? k1 : FIO2) : (i % 3 ? k2 : KAR)}" d="${poly([[x, y], [x + s, y + los(-6, 6)], [x + s * los(.2, .9), y + s * los(.5, 1)]])}"/>`;
  }
  const rog = (x, k) => `<path fill="${k}" d="M${x} 12L${x} 46L${x + 34} 46Z"/>`;
  const napis = (x, t, k) => `<text x="${x}" y="126" text-anchor="middle" fill="${k}" class="pj-wyd" font-size="46">${t}</text>`;
  const strzalka = (x, k) => `<path fill="${k}" d="${poly(brzegi([[x, 62], [x + 22, 62], [x + 52, 92], [x + 22, 122], [x, 122], [x + 30, 92]], 1.6))}"/>`;
  return svg(496, 186, `<g class="pj-ef pj-ef--zlewej"><path fill="${FIO2}" transform="translate(6 7)" d="${poly(brzegi(lewy, 1.8))}"/><path fill="${k1}" d="${poly(brzegi(lewy, 1.8))}"/>${rog(112, FIO2)}${napis(70, z1, KOSC)}</g>${strz}${strzalka(206, KOSC)}${strzalka(254, AKC)}<g class="pj-ef pj-ef--zprawej"><path fill="${KREW}" transform="translate(6 7)" d="${poly(brzegi(prawy, 1.8))}"/><path fill="${k2}" d="${poly(brzegi(prawy, 1.8))}"/>${rog(448, '#b9ab9c')}${napis(436, na, '#141013')}</g>`, 'zmiana');
}

// ---------- SoraEbookReader: nadpalone strony i zakładka ze wstążki ----------
let nrS = 0;
function strona(w, h, ziarno, ogien = 2) {
  siew(ziarno);
  const rogi = [[0, 0], [w, 0], [w, h], [0, h]];
  const P = [];
  rogi.forEach((r, i) => {
    if (i !== ogien) { P.push(r); return; }
    const przed = rogi[(i + 3) % 4], po = rogi[(i + 1) % 4], R = w * .42;
    const ku = (q) => { const l = Math.hypot(q[0] - r[0], q[1] - r[1]); return [r[0] + (q[0] - r[0]) / l * R, r[1] + (q[1] - r[1]) / l * R]; };
    const a = ku(przed), b = ku(po), c = [r[0] + (a[0] - r[0]) * .55 + (b[0] - r[0]) * .55, r[1] + (a[1] - r[1]) * .55 + (b[1] - r[1]) * .55];
    for (let t = 0; t <= 1.001; t += 1 / 14) P.push([0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * c[k] + t * t * b[k] + los(-6, 6)));
  });
  const d = poly(brzegi(P, 2.2));
  let pismo = '';
  for (let y = 24; y < h - 14; y += 13) { let x = 14; const kon = w - 14 - (los() > .7 ? los(20, 60) : 0); while (x < kon - 8) { const dl = Math.min(los(8, 26), kon - x); pismo += pedzel([[x, y + los(-1, 1)], [x + dl / 2, y + los(-2, 2)], [x + dl, y + los(-1, 1)]], 3.4, .35); x += dl + 6; } }
  const id = 'pj-st' + (++nrS), [rx, ry] = rogi[ogien];
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path fill="#050406" opacity=".55" transform="translate(7 9)" d="${d}"/><path fill="${KOSC}" d="${d}"/><g clip-path="url(#${id})"><path fill="#57464f" d="${pismo}"/><path fill="#b98a5e" opacity=".55" d="${plama(rx, ry, w * .56, 0)}"/><path fill="none" stroke="#6a3418" stroke-width="22" d="${d}" opacity=".0"/><path fill="none" stroke="#5a2a14" stroke-width="30" d="${linia(P.slice(ogien, ogien + 15))}"/><path fill="none" stroke="#170b08" stroke-width="17" d="${linia(P.slice(ogien, ogien + 15))}"/><path fill="none" stroke="${AKC}" stroke-width="4" stroke-dasharray="9 7 3 11" d="${linia(P.slice(ogien, ogien + 15).map(([a, b]) => [a + (rx ? -9 : 9), b + (ry ? -9 : 9)]))}"/></g>`;
}
function strony() {
  const s = (x, y, k, w, h, zi, og, i) => `<g transform="translate(${x} ${y}) rotate(${k} ${w / 2} ${h / 2})"><g class="pj-ef pj-ef--spad pj-i${i}">${strona(w, h, zi, og)}</g></g>`;
  siew('iskry');
  let isk = '';
  for (let i = 0; i < 22; i++) isk += `<path fill="${i % 3 ? KAR : AKC}" d="${kropla(los(20, 520), los(10, 190), los(1.4, 4.6))}"/>`;
  return svg(540, 200, `${isk}${s(34, 40, -17, 122, 150, 's1', 3, 0)}${s(186, 20, 6, 128, 160, 's2', 2, 1)}${s(362, 46, 19, 118, 142, 's3', 1, 2)}`, 'strony');
}
function wstazka() {
  siew('wst');
  const P = [[6, 0], [50, 0], [49, 90], [54, 190], [48, 290], [53, 372], [29, 340], [5, 376], [9, 280], [3, 180], [8, 90]];
  return svg(60, 384, `<path fill="${KREW}" transform="translate(5 6)" d="${poly(brzegi(P, 1, 8))}"/><path fill="${KAR}" d="${poly(brzegi(P, 1, 8))}"/><path fill="${KREW}" d="${pedzel([[18, 4], [16, 110], [22, 220], [16, 336]], 7, .2)}"/><path fill="${KOSC}" d="${strzep(2, 18, 52, 9, 1.2)}"/>`, 'wstazka');
}

// ---------- SoraPDF: spięte spinaczem kartki ----------
const spinacz = (x, y, k, kolor = STAL) => `<g transform="translate(${x} ${y}) rotate(${k}) scale(.68)"><path fill="none" stroke="#050406" stroke-opacity=".45" stroke-width="7" stroke-linecap="round" transform="translate(4 5)" d="M8 22V66a8 8 0 0 0 16 0V10a14 14 0 0 0-28 0V70a21 21 0 0 0 42 0V24"/><path fill="none" stroke="${kolor}" stroke-width="7" stroke-linecap="round" d="M8 22V66a8 8 0 0 0 16 0V10a14 14 0 0 0-28 0V70a21 21 0 0 0 42 0V24"/></g>`;
function pliki() {
  siew('pliki');
  const k = (x, y, kat, slowo, tlo, t, i, dod = '') => `<g transform="translate(${x} ${y}) rotate(${kat} 74 92)"><g class="pj-ef pj-ef--spad pj-i${i}"><path fill="#050406" opacity=".6" transform="translate(7 8)" d="${strzep(0, 0, 148, 184, 2)}"/><path fill="${tlo}" d="${strzep(0, 0, 148, 184, 2)}"/><path fill="${t}" opacity=".35" d="${[140, 156, 172].map((yy) => pedzel([[20, yy], [70, yy + los(-2, 2)], [los(88, 128), yy]], 5, .3)).join('')}"/><text x="74" y="117" text-anchor="middle" fill="${t}" class="pj-wyd" font-size="29">${slowo}</text>${dod}</g></g>`;
  return svg(640, 244, `<path fill="${FIO2}" d="${plama(330, 124, 88, 56)}"/>${k(12, 30, -9, 'łączy', KOSC, '#141013', 0)}${k(168, 22, 4, 'dzieli', KAR, KOSC, 1, `<path fill="${TUSZ}" d="${pedzel([[-4, 84], [40, 78], [86, 86], [152, 78]], 6, .5)}"/>`)}${k(324, 34, -5, 'obraca', FIO, KOSC, 2)}${k(478, 26, 11, 'zmniejsza', KOSC, '#141013', 3)}${spinacz(26, 22, -14)}${spinacz(196, 8, -6, KOSC)}${spinacz(344, 24, -16)}${spinacz(512, 8, 2, AKC)}`, 'pliki');
}

// ---------- Sadzonki: pędy z pęknięć w papierze ----------
function sadzonka(etap, ziarno) {
  siew(ziarno);
  const rys = [[8, 168]];
  for (let x = 26; x < 340; x += 19) rys.push([x, 168 + los(-7, 7) + (Math.abs(x - 112) < 30 ? los(-5, 5) : 0)]);
  rys.push([352, 168]);
  let pek = pedzel(rys, (t) => 1.5 + 11 * Math.sin(Math.PI * t) ** 1.4 * (t < .5 ? 1 : .75), .45);
  pek += pedzel([[108, 170], [96, 182], [100, 192], [86, 202]], (t) => 7 * (1 - t) + 1, .4) + pedzel([[128, 170], [146, 180], [168, 178], [182, 190]], (t) => 5 * (1 - t) + 1, .4) + pedzel([[236, 168], [252, 158], [270, 160]], (t) => 4 * (1 - t) + 1, .4);
  const lisc = (x, y, kat, dl, k) => {
    const g = [], d = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10, w = Math.sin(Math.PI * t ** .8) * dl * .3; g.push([t * dl + los(-1.5, 1.5), -w + los(-1.5, 1.5)]); d.push([t * dl + los(-1.5, 1.5), w * .85 + los(-1.5, 1.5)]); }
    return `<g transform="translate(${x} ${y}) rotate(${kat})"><path fill="${k}" d="${poly(g.concat(d.reverse()))}"/><path fill="${KOSC}" d="${pedzel([[4, 0], [dl * .45, -3], [dl * .84, 0]], 3, .2)}"/></g>`;
  };
  const lodyga = (P, g) => `<path fill="#141013" d="${pedzel(P, (t) => g * (1 - .65 * t), .14)}"/>`;
  let roslina;
  if (etap === 3) roslina = lodyga([[112, 172], [104, 130], [122, 92], [112, 56], [128, 22]], 13) + lisc(108, 128, 196, 62, KREW) + lisc(118, 98, -28, 74, KAR) + lisc(114, 66, 214, 58, FIO) + lisc(116, 48, -52, 52, KREW) + lisc(127, 24, -78, 40, KAR) + `<path fill="${AKC}" d="${plama(196, 40, 7, 12)}"/>`;
  else if (etap === 2) roslina = lodyga([[112, 172], [122, 132], [104, 98], [122, 62], [160, 50], [176, 72], [158, 82]], 12) + lisc(118, 132, -22, 66, FIO) + lisc(108, 104, 204, 68, KAR) + lisc(116, 70, 232, 46, FIO2);
  else roslina = lodyga([[112, 172], [108, 146], [118, 122]], 11) + lisc(116, 124, 212, 40, KAR) + lisc(117, 124, -34, 46, KREW);
  return `<svg class="pj-oz pj-sadz" viewBox="0 0 360 206" aria-hidden="true" focusable="false"><g class="pj-ef pj-ef--rosnij">${roslina}</g><path fill="#141013" d="${pek}"/></svg>`;
}

czesc('salon', nozyczki() + kalendarz());
czesc('grzebien', grzebien());
czesc('flux', przemiana('.mov', '.mp4', FIO, KOSC, 'f1'));
czesc('flux-dol', przemiana('.wav', '.mp3', KREW, KOSC, 'f2'));
czesc('pliki', pliki());
czesc('strony', strony());
czesc('wstazka', wstazka());
for (const [id, etap] of [['meshuga', 3], ['moonsora', 2], ['frostwall', 1]]) czesc(id, sadzonka(etap, id));
}
console.log('fragmenty projekty-* gotowe');
