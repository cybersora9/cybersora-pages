// ikony.mjs — komplet ikon cybersory: siatka 48 px, cięty brzeg jak z wydartego papieru, 1 kolor (currentColor) + akcent.
// Kształty są wielokątami; skrypt łamie krawędzie w stały (powtarzalny) sposób. Użycie: node _zrodla/ikony.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const tu = (p) => fileURLToPath(new URL(p, import.meta.url));

let ziarno = 1;
const los = () => (ziarno = (ziarno * 16807) % 2147483647) / 2147483647;
const n = (v) => +v.toFixed(1);
function wydarty(pts, moc = 0.55) {
  let d = '';
  pts.forEach(([x, y], i) => {
    const [x2, y2] = pts[(i + 1) % pts.length];
    const dl = Math.hypot(x2 - x, y2 - y), k = Math.max(1, Math.round(dl / 4.2));
    d += `${i ? 'L' : 'M'}${n(x)} ${n(y)}`;
    for (let j = 1; j < k; j++) {
      const t = (j + (los() - .5) * .4) / k, o = (los() - .5) * 2 * moc;
      d += `L${n(x + (x2 - x) * t - ((y2 - y) / dl) * o)} ${n(y + (y2 - y) * t + ((x2 - x) / dl) * o)}`;
    }
  });
  return d + 'Z';
}
const p = (s) => s.trim().split(/\s+/).map((q) => q.split(',').map(Number));
const kolo = (cx, cy, r, k = 14) => Array.from({ length: k }, (_, i) => [cx + r * Math.cos((i / k) * 2 * Math.PI + .2), cy + r * Math.sin((i / k) * 2 * Math.PI + .2)]);

export const IKONY = {
  instagram: { nazwa: 'Instagram', // aparat: ramka, obiektyw, lampka
    m: [p('13,4 35,3 44,12 45,35 36,44 12,45 3,36 4,13'), p('15,9 33,8.5 39,15 39.5,33 33,39 15,39.5 8.5,33 9,15'), kolo(24, 25, 10.5), kolo(24, 25, 5.5, 10)],
    a: [kolo(33.5, 14.5, 3.4, 8)] },
  coverart: { nazwa: 'Digital art',   // okładka-niebo: ramka, sierp księżyca, gwiazda
    m: [p('5,6 43,4 44,43 4,44'), p('9,10 39,9 40,39 8,40'), p('27,13 20,15 15,21 14,28 18,34 25,36 31,34 25,31 22,26 22,19')],
    a: [p('32,13 34,19 39,21 34,23 32,29 30,23 26,21 30,19')] },
  grafika: { nazwa: 'Grafika',     // pędzel i plama tuszu
    m: [p('37,3 45,11 27,31 18,22'), p('17,24 25,32 21,36 13,28')],
    a: [p('11,30 19,38 16,43 9,45 3,44 7,40 6,35'), kolo(27, 42, 2.6, 7)] },
  strona: { nazwa: 'Strona',       // okno przeglądarki
    m: [p('4,7 44,6 45,42 3,43'), p('8,17 40,16 41,38 7,39'), kolo(10, 11.5, 1.9, 6), kolo(16.5, 11.5, 1.9, 6)],
    a: [p('12,21 36,20 36,27 12,28'), p('12,31 23,31 23,35 12,35')] },
  google: { nazwa: 'Widoczność w Google', // lupa
    m: [kolo(20, 20, 16), kolo(20, 20, 10.5, 12), p('29.6,34 34,29.6 45,40 40,45')],
    a: [p('20,13 22,18 27,20 22,22 20,27 18,22 13,20 18,18')] },
  meta: { nazwa: 'Audyt Meta',     // słupki i dymek reakcji
    m: [p('4,29 12,28 13,44 4,44'), p('17,21 25,22 25,44 17,43'), p('30,31 38,30 39,44 30,44')],
    a: [p('25,3 45,4 44,19 36,19 31,25 31,19 25,18')] },
  skrypt: { nazwa: 'Skrypt',       // kartka z zagiętym rogiem i znakiem zachęty
    m: [p('8,3 30,3 41,14 40,45 7,44'), p('11,7 28,7 28,17 37,17 36,41 11,40')],
    a: [p('14,22 18,20 25,27 18,34 14,32 19,27'), p('25,33 34,32 34,36 25,37')] },
  bot: { nazwa: 'Bot',             // głowa z anteną
    m: [p('8,16 40,15 42,43 6,44'), p('13,24 21,23 21,31 13,31'), p('28,23 36,24 35,31 27,31'), p('22,8 26,8 26,16 22,16'), p('1,25 5,24 5,35 1,34'), p('43,24 47,25 47,34 43,35')],
    a: [kolo(24, 6, 4.2, 9), p('15,36 33,35 33,39 15,40')] },
  ikony: { nazwa: 'Ikony',         // zestaw: kółko, kwadrat, serce i wyjęta gwiazda
    m: [kolo(13, 13, 9.5, 12), p('4,28 22,27 23,44 5,45'), p('36,28 40,25 45,27 45,33 36,45 27,33 27,27 32,25')],
    a: [p('35,2 38,10 47,13 38,16 35,24 32,16 24,13 32,10')] },
  layout: { nazwa: 'Layouty',      // makieta: nagłówek, kolumna, dwa pola
    m: [p('4,4 44,3 45,14 3,15'), p('4,19 17,19 18,44 3,45'), p('22,34 44,33 45,44 23,45')],
    a: [p('22,19 45,18 44,29 23,30')] },
  aplikacja: { nazwa: 'Aplikacja', // cztery kafle, jeden wyjęty
    m: [p('5,5 21,6 21,22 4,21'), p('5,27 21,26 22,43 5,44'), p('27,27 43,26 44,43 27,43')],
    a: [p('30,2 46,7 41,23 25,18')] },
};

const dziura = new Set(['instagram:1', 'instagram:3', 'coverart:1', 'strona:1', 'google:1', 'skrypt:1', 'bot:1', 'bot:2']);
const plansza = [];
for (const [id, ik] of Object.entries(IKONY)) {
  ziarno = [...id].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) % 2147483646 + 1;
  const m = ik.m.map((s, i) => wydarty(s, dziura.has(`${id}:${i}`) ? .4 : .55)).join('');
  const a = ik.a.map((s) => wydarty(s, .4)).join('');
  let svg = `<svg class="ik" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false"><path class="ik__m" fill="currentColor" fill-rule="evenodd" d="${m}"/><path class="ik__a" fill="var(--akcent,#e11d33)" d="${a}"/></svg>`;
  // Instagram: jedyny wyjątek od „kość + akcent”, nosi własne kolory serwisu (od żółtego w lewym dole po niebieski w prawym górze)
  if (id === 'instagram') {
    const stopnie = ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5'].map((k, i) => `<stop offset="${i / 4}" stop-color="${k}"/>`).join('');
    svg = svg.replace(/fill="(currentColor|var\(--akcent,#e11d33\))"/g, 'fill="url(#ig-kolory)"')
      .replace('<path', `<defs><linearGradient id="ig-kolory" gradientUnits="userSpaceOnUse" x1="5" y1="45" x2="43" y2="5">${stopnie}</linearGradient></defs><path`);
  }
  writeFileSync(tu(`./czesci/ik-${id}.html`), svg + '\n');
  writeFileSync(tu(`./ikony-svg/${id}.svg`), svg.replace('<svg class="ik"', '<svg xmlns="http://www.w3.org/2000/svg" color="#ece4da"').replace(' aria-hidden="true" focusable="false"', '') + '\n');
  plansza.push([id, ik.nazwa, svg]);
}
console.log(plansza.map((x) => x[0]).join(' '));
