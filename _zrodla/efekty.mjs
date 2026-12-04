// efekty.mjs — tła i znaczki ośmiu kategorii na stronie głównej (assety/efekty/*.svg). Wybór 04.12:
// jasna karta Google = ikona na wydartym kafelku, siedem ciemnych = ikona na plamie tuszu. Każda ma własny motyw
// i kolor z jednej rodziny (karmazyn → wino → fiolet). Ikony zostają bez zmian (ikony.mjs). Użycie: node _zrodla/efekty.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
const cel = new URL('../assety/efekty/', import.meta.url);

let z = 1;
const siew = (s) => { z = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; };
const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
const n = (v) => +v.toFixed(1);
const poly = (pts) => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';
const kropla = (x, y, r) => poly(Array.from({ length: 9 }, (_, i) => { const k = r * los(.75, 1.2), t = i / 9 * 6.283; return [x + k * Math.cos(t), y + k * Math.sin(t)]; }));

// plama tuszu: nierówny brzeg, wypustki, bryzgi, opcjonalne zacieki
function plama(cx, cy, r, { bryzgi = 38, zacieki = [] } = {}) {
  const f = [los(0, 6), los(0, 6), los(0, 6)];
  const pts = [];
  for (let i = 0; i < 130; i++) {
    const t = i / 130 * 6.283;
    let k = 1 + .09 * Math.sin(3 * t + f[0]) + .07 * Math.sin(7 * t + f[1]) + .04 * Math.sin(17 * t + f[2]) + los(-.025, .025);
    if (i % 11 === 4) k += los(.08, .34);
    pts.push([cx + r * k * Math.cos(t), cy + r * k * Math.sin(t)]);
  }
  let d = poly(pts);
  for (let i = 0; i < bryzgi; i++) {
    const t = los(0, 6.283), o = r * los(1.15, 1.85), w = r * los(.012, .075) * (2 - o / r);
    d += kropla(cx + o * Math.cos(t), cy + o * Math.sin(t), Math.max(.7, w));
  }
  for (const [dx, dl, w] of zacieki) {
    const x = cx + dx * r, y = cy + r * .7;
    d += poly([[x - w, y], [x + w, y], [x + w * .45, y + dl * .6], [x + w * .4, y + dl], [x - w * .4, y + dl], [x - w * .5, y + dl * .55]]) + kropla(x, y + dl, w * .95);
  }
  return d;
}
// wydarty prostokąt
function strzep(x, y, w, h, m = 3) {
  const rogi = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], out = [];
  rogi.forEach(([a, b], i) => {
    const [c, d] = rogi[(i + 1) % 4], dl = Math.hypot(c - a, d - b), k = Math.round(dl / 5);
    for (let j = 0; j < k; j++) {
      const t = j / k, o = los(-m, m) + (los() > .93 ? los(-m, m) * 1.6 : 0);
      out.push([a + (c - a) * t - (d - b) / dl * o, b + (d - b) * t + (c - a) / dl * o]);
    }
  });
  return poly(out);
}
// raster: kropki gasnące od środka
function raster(cx, cy, R_, krok, rmax, fill) {
  let s = '';
  for (let y = -R_, w = 0; y <= R_; y += krok * .866, w++) for (let x = -R_ + (w % 2) * krok / 2; x <= R_; x += krok) {
    const k = 1 - Math.hypot(x, y) / R_;
    if (k > .06) s += `<circle cx="${n(cx + x)}" cy="${n(cy + y)}" r="${n(rmax * Math.min(1, k * 1.25))}"/>`;
  }
  return `<g fill="${fill}">${s}</g>`;
}
// drut kolczasty: dwa skręcone włókna i kolce
function drut(x1, y1, x2, y2, kolor) {
  const dl = Math.hypot(x2 - x1, y2 - y1), kat = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const wlokno = (f) => { let d = ''; for (let x = 0; x <= dl; x += 4) d += `${x ? 'L' : 'M'}${n(x)} ${n(Math.sin(x / 13 + f) * 2.6 + Math.sin(x / 90) * 4)}`; return d; };
  let k = '';
  for (let x = 24; x < dl - 10; x += los(46, 66)) {
    const y = Math.sin(x / 90) * 4;
    k += `M${n(x - 7)} ${n(y - 9)}L${n(x + 6)} ${n(y + 8)}M${n(x + 5)} ${n(y - 9)}L${n(x - 6)} ${n(y + 9)}M${n(x - 3)} ${n(y - 3)}l7 2l-6 3l7 2`;
  }
  return `<g transform="translate(${x1} ${y1}) rotate(${n(kat)})" fill="none" stroke="${kolor}" stroke-width="1.7"><path d="${wlokno(0)}"/><path d="${wlokno(3.14)}"/><path d="${k}"/></g>`;
}
// suchy pędzel: wiązka włosków wzdłuż łuku
function luk(cx, cy, r, od, doo, szer, kolor) {
  let s = '';
  for (let i = 0; i < 26; i++) {
    const o = (i / 25 - .5) * szer, a = od + los(-.12, .22), b = doo - los(0, .6) * Math.abs(i / 25 - .5) * 2 - los(0, .15);
    let d = '';
    for (let j = 0; j <= 30; j++) { const t = a + (b - a) * j / 30, rr = r + o + los(-.8, .8); d += `${j ? 'L' : 'M'}${n(cx + rr * Math.cos(t))} ${n(cy + rr * Math.sin(t))}`; }
    s += `<path d="${d}" stroke-width="${n(los(.8, szer / 13))}" opacity="${n(los(.55, 1))}"/>`;
  }
  return `<g fill="none" stroke="${kolor}" stroke-linecap="round">${s}</g>`;
}
const ziarno = (id, op) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 ${op}"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter>`;

const KAR = '#d4132b', KREW = '#8f0f22', KOSC = '#ece4da', TUSZ = '#0b0a0d', AKC = '#ff3550';
const FIO = '#6d3a8c', FIO2 = '#3f1f55';
const plik = (nazwa, vb, w, par = '') => writeFileSync(new URL(`${nazwa}.svg`, cel), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${par && ` preserveAspectRatio="${par}"`}>${w}</svg>\n`);
mkdirSync(cel, { recursive: true });

// ---- Widoczność w Google: karmazynowy wydarty kafel, raster, drut, wydarty brzeg u dołu ----
{
  siew('Bgoogle');
  const tasma = `<path fill="#b9ad9d" opacity=".78" d="${strzep(40, 3, 40, 15, 1.2)}" transform="rotate(5 60 10)"/>`;
  plik('google-pod', '0 0 120 120', `<defs>${ziarno('z', '.55')}<clipPath id="c"><path d="${strzep(17, 15, 86, 90, 2)}"/></clipPath></defs><g transform="rotate(-5 60 60)"><path fill="${TUSZ}" d="${strzep(20, 19, 90, 92, 3)}"/><path fill="#f6f0e7" d="${strzep(13, 11, 94, 98, 2.6)}"/><g filter="url(#z)"><path fill="${KAR}" d="${strzep(17, 15, 86, 90, 2)}"/></g><g clip-path="url(#c)" opacity=".8">${raster(92, 92, 52, 6.5, 2.6, TUSZ)}</g>${tasma}</g>`);
  siew('tBgoogle');
  plik('google-tlo', '0 0 300 300', `<g opacity=".85">${raster(318, 50, 150, 9, 3.4, KREW)}</g>${drut(112, -6, 322, 108, TUSZ)}`, 'xMaxYMin meet');
  plik('google-dol', '0 0 600 40', `<path fill="${TUSZ}" d="${strzep(-30, 27, 660, 40, 4)}"/><path fill="${KAR}" d="${strzep(382, 22, 240, 9, 2.2)}"/>`, 'xMaxYMax slice');
}

// ---- siedem ciemnych: plama pod ikoną + własny motyw w prawym górnym rogu ----
const pod = (id, kolor, zacieki, iskra = KAR) => {
  siew('A' + id);
  plik(`${id}-pod`, '-12 -12 144 144', `<path fill="${kolor}" d="${plama(60, 57, 37, { zacieki })}"/><path fill="${iskra}" d="${kropla(101, 22, 4.5)}${kropla(111, 34, 2)}"/>`);
};
// tło: 300×180 przyklejone do prawego górnego rogu; na szerszych kartach widać też to, co leży na lewo od zera
const tlo = (id, fn) => { siew('tA' + id); plik(`${id}-tlo`, '0 0 300 180', fn(), 'xMaxYMin meet'); };
const pas = (x, y, kat, dl, szer, kolor) => { // proste pociągnięcie suchym pędzlem
  let s = '';
  for (let i = 0; i < 22; i++) {
    const o = (i / 21 - .5) * szer, a = los(0, 18), b = dl - los(0, dl * .35) * Math.abs(i / 21 - .5) * 2 - los(0, 9);
    s += `<path d="M${n(a)} ${n(o)}Q${n((a + b) / 2)} ${n(o + los(-3, 3))} ${n(b)} ${n(o + los(-1.5, 1.5))}" stroke-width="${n(los(.8, szer / 11))}" opacity="${n(los(.55, 1))}"/>`;
  }
  return `<g transform="translate(${x} ${y}) rotate(${kat})" fill="none" stroke="${kolor}" stroke-linecap="round">${s}</g>`;
};

pod('coverart', FIO, [[-.5, 24, 3.8], [.05, 34, 3], [.55, 13, 2.6]]);
tlo('coverart', () => `<path opacity=".5" fill="${FIO2}" d="${plama(292, 14, 74, { bryzgi: 46, zacieki: [[-.6, 80, 4], [.1, 105, 3], [.4, 50, 3]] })}"/>${drut(-520, 126, 330, 62, '#8d8290')}`);

pod('grafika', KREW, [[-.35, 14, 3], [.4, 28, 3.4]], '#8a4fb0');
tlo('grafika', () => `${pas(120, 112, -34, 230, 24, KREW)}${pas(178, 128, -34, 180, 15, FIO)}${pas(108, 76, -34, 210, 6, KAR)}<path fill="${KAR}" d="${plama(262, 100, 9, { bryzgi: 26 })}"/>`);

pod('strona', '#54306f', [[-.55, 12, 2.6], [.2, 22, 3.2]]);
tlo('strona', () => `<g transform="rotate(6 235 70)"><path fill="${FIO2}" d="${strzep(150, 8, 170, 130, 4)}"/><path fill="${KOSC}" opacity=".85" d="${strzep(164, 22, 142, 15, 1.8)}"/><path fill="${FIO}" d="${strzep(164, 46, 80, 52, 2.4)}"/><path fill="${KAR}" d="${strzep(254, 46, 52, 24, 2)}"/><path fill="#8a8091" d="${strzep(254, 78, 52, 6, 1)}${strzep(254, 90, 40, 6, 1)}${strzep(164, 108, 118, 6, 1)}"/>${raster(204, 72, 36, 6, 2.2, TUSZ)}</g><path fill="#cfc4b6" opacity=".7" d="${strzep(200, 0, 46, 15, 1.2)}" transform="rotate(-8 223 8)"/>`);

pod('meta', '#8e1750', [[-.15, 30, 3], [.5, 15, 2.8]], '#8a4fb0');
tlo('meta', () => {
  const slupy = strzep(168, 92, 24, 80, 2.4) + strzep(206, 62, 24, 110, 2.4) + strzep(244, 28, 24, 144, 2.4) + strzep(282, -8, 24, 180, 2.4);
  let kr = '';
  for (let y = -8, w = 0; y < 150; y += 6.5, w++) for (let x = 160 + (w % 2) * 3.5; x < 312; x += 7) { const k = 1 - y / 160; kr += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(3.4 * Math.max(.1, k))}"/>`; }
  return `<clipPath id="s"><path d="${slupy}"/></clipPath><g clip-path="url(#s)" fill="#a81d62" opacity=".75">${kr}</g><path fill="${KAR}" d="${plama(196, 40, 12, { bryzgi: 18 })}"/><path fill="${KOSC}" d="${kropla(190, 40, 2)}${kropla(196, 40, 2)}${kropla(202, 40, 2)}"/>`;
});

pod('skrypt', '#6a2272', [[-.45, 30, 3.4], [.3, 12, 2.4]]);
tlo('skrypt', () => {
  let l = '';
  for (let i = 0; i < 9; i++) { const y = 16 + i * 14, x = 166 + (i % 3) * 12; l += `<path fill="${i === 2 || i === 6 ? KAR : '#8a8091'}" d="${strzep(x, y, los(46, 112), i === 2 || i === 6 ? 8 : 4, .9)}"/>`; }
  return `<g transform="rotate(-7 240 70)"><path fill="${FIO2}" d="${strzep(150, -26, 180, 172, 4.5)}"/>${l}</g>${pas(112, 118, -16, 110, 7, KOSC)}<path fill="#6a2272" d="${plama(296, 138, 14, { bryzgi: 24, zacieki: [[0, 28, 2.4]] })}"/>`;
});

pod('bot', '#7a0c1e', [[-.4, 18, 3], [.15, 32, 3]], '#8a4fb0');
tlo('bot', () => `${luk(252, 52, 62, -1.2, 4.2, 12, KREW)}${luk(252, 52, 40, 1.4, 6.4, 7, FIO)}<path fill="${KAR}" d="${plama(252, 52, 12, { bryzgi: 14 })}"/>${drut(-520, 150, 330, 108, '#8d8290')}`);

pod('aplikacja', '#5e1d4e', [[-.2, 16, 3.2], [.55, 24, 2.8]]);
tlo('aplikacja', () => `<path fill="${FIO2}" d="${strzep(176, 18, 52, 52, 2.6)}${strzep(176, 78, 52, 52, 2.6)}${strzep(236, 78, 52, 52, 2.6)}"/><g opacity=".8">${raster(202, 104, 34, 6, 2.2, FIO)}</g><g transform="rotate(14 268 34)"><path fill="${TUSZ}" d="${strzep(248, 18, 52, 52, 2.6)}"/><path fill="${KAR}" d="${strzep(242, 10, 52, 52, 2.6)}"/>${raster(282, 50, 40, 6, 2.4, KREW)}<path fill="#cfc4b6" opacity=".75" d="${strzep(246, 2, 40, 14, 1.2)}"/></g>${pas(96, 146, -8, 130, 5, FIO)}`);
pod('ikony', '#4a2468', [[-.3, 20, 3], [.45, 12, 2.4]]);
tlo('ikony', () => { let k = ''; for (let w = 0; w < 3; w++) for (let i = 0; i < 3; i++) k += `<path fill="${(i + w * 2) % 5 === 1 ? KAR : (i + w) % 2 ? FIO : FIO2}" d="${(i + w) % 2 ? plama(180 + i * 48, 26 + w * 48, 16, { bryzgi: 6 }) : strzep(163 + i * 48, 9 + w * 48, 34, 34, 2)}"/>`; return `<g transform="translate(0 -8) rotate(9 228 74)">${k}</g>${pas(100, 128, -14, 130, 6, KREW)}`; });

pod('layout', '#80142f', [[-.5, 16, 2.8], [.2, 28, 3.2]], '#8a4fb0');
tlo('layout', () => `<g transform="translate(0 -18) rotate(-6 236 72)"><path fill="${FIO2}" d="${strzep(154, -14, 168, 162, 4)}"/><path fill="${KOSC}" opacity=".85" d="${strzep(168, 8, 140, 22, 1.8)}"/><path fill="${KAR}" d="${strzep(168, 40, 42, 94, 2)}"/><path fill="${FIO}" d="${strzep(220, 40, 88, 44, 2)}"/><path fill="#8a8091" d="${strzep(220, 96, 88, 6, 1)}${strzep(220, 110, 66, 6, 1)}${strzep(220, 124, 76, 6, 1)}"/>${raster(264, 62, 38, 6, 2.2, TUSZ)}</g>${pas(106, 108, -20, 120, 6, FIO)}`);
console.log('assety/efekty gotowe');

// ---- manifest na starcie (04.12): ozdobne brzegi i kolaż po bokach, ten sam język co pasek u góry ----
const FIOJ = '#8a4fb0';
function jag(y0, amp, krok) { const p = []; for (let x = -20; x <= 2440; x += los(krok * .6, krok * 1.4)) p.push([x, y0 + los(-amp, amp)]); return p; }
const doDolu = (p, y) => poly([...p, [2460, y], [-40, y]]);
const wstega = (p, g) => poly([...p, ...p.slice().reverse().map(([x, y]) => [x, y + g + los(-4, 4)])]);
// brzeg 2400×120: u góry przezroczysto (ciemna sekcja), u dołu kość; pomiędzy fiolet, karmazynowa smuga, kleksy, drut
function brzegMan(nazwa) {
  siew(nazwa);
  const kosc = jag(66, 9, 46), fio = jag(46, 11, 62);
  let s = `<path fill="${FIO2}" d="${doDolu(jag(37, 13, 80), 92)}"/><path fill="${FIO}" d="${doDolu(fio, 92)}"/>`;
  for (let x = 90; x < 2400; x += los(330, 520)) s += pas(n(x), n(los(46, 62)), n(los(-5, 5)), n(los(190, 330)), n(los(9, 17)), KAR);
  s += `<path fill="${KOSC}" d="${doDolu(kosc, 122)}"/>`;
  for (let x = 40; x < 2400; x += los(250, 390)) {
    const k = los() > .5 ? KAR : FIO, y = los(60, 82);
    s += `<path fill="${k}" d="${plama(x, y, los(6, 14), { bryzgi: 20, zacieki: los() > .55 ? [[los(-.4, .4), los(12, 22), 2]] : [] })}"/>`;
    s += `<path fill="${FIOJ}" d="${kropla(x + los(50, 130), los(14, 30), los(2, 5))}${kropla(x + los(130, 200), los(20, 34), los(1, 3))}"/>`;
  }
  for (const [x, kat] of [[180, -3], [980, 4], [1760, -4]]) s += drut(x, n(los(40, 56)), x + 400, n(los(40, 56) + kat * 4), '#8d8290');
  for (const x of [640, 1520, 2180]) s += `<g transform="rotate(${n(los(-12, 12))} ${x} 52)"><path fill="#cfc4b6" d="${strzep(x, 38, 74, 22, 1.8)}"/><g opacity=".85">${raster(x + 98, 54, 34, 6.5, 2.6, FIOJ)}</g></g>`;
  plik(nazwa, '0 0 2400 120', s, 'xMidYMid slice');
}
brzegMan('man-gora');
brzegMan('man-dol');

// boki manifestu: kolaż na kości
siew('man-lewy');
plik('man-lewy', '0 0 300 420', `<g opacity=".92"><g transform="rotate(-9 110 150)"><path fill="${FIO}" d="${strzep(28, 66, 150, 176, 5)}"/><g opacity=".8">${raster(70, 200, 70, 8, 3.2, FIO2)}</g></g><path fill="${KAR}" d="${plama(150, 108, 34, { bryzgi: 42, zacieki: [[-.3, 62, 3.4], [.35, 34, 2.6]] })}"/>${pas(14, 300, -24, 230, 22, FIO)}${pas(50, 330, -24, 150, 7, KAR)}${drut(-10, 252, 280, 196, TUSZ)}<path fill="#b9ad9d" opacity=".8" d="${strzep(30, 58, 70, 20, 1.5)}" transform="rotate(-28 65 68)"/></g>`);
siew('man-prawy');
plik('man-prawy', '0 0 300 420', `<g transform="rotate(7 180 190)"><path fill="${TUSZ}" d="${strzep(104, 74, 148, 220, 5)}"/><path fill="${FIO}" d="${strzep(92, 62, 148, 220, 5)}"/><g opacity=".85">${raster(210, 96, 78, 8, 3.3, TUSZ)}</g><path fill="${KAR}" d="${strzep(130, 244, 140, 40, 3)}"/></g><path fill="${FIO2}" d="${plama(84, 300, 27, { bryzgi: 34, zacieki: [[.1, 54, 3]] })}"/><path fill="${KAR}" d="${plama(252, 58, 19, { bryzgi: 28 })}"/>${pas(36, 118, 18, 200, 12, KAR)}${drut(24, 356, 310, 288, TUSZ)}<path fill="#b9ad9d" opacity=".8" d="${strzep(126, 50, 76, 20, 1.5)}" transform="rotate(5 164 60)"/>`);
console.log('manifest gotowy');
