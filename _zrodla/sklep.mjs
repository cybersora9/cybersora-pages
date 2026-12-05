// sklep.mjs: gotowe pliki dla sklepu. Użycie: node _zrodla/sklep.mjs
//   sklep-ikony.js                    ścieżki ikon z _zrodla/ikony-svg (katalog _zrodla nie trafia na stronę)
//   _zrodla/czesci/sklep-wystawa.html wejście do sklepu na starcie: papierowa metka na tle tuszu
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const tu = (p) => fileURLToPath(new URL(p, import.meta.url));
const ikona = (n) => [...readFileSync(tu(`./ikony-svg/${n}.svg`), 'utf8').matchAll(/ d="([^"]+)"/g)].map((x) => x[1]);

// kolejność ma znaczenie: sklep.js wybiera ikony po numerze
const IKONY = ['coverart', 'grafika', 'strona', 'google', 'meta', 'skrypt', 'bot', 'ikony', 'layout', 'aplikacja'];
writeFileSync(tu('../sklep-ikony.js'), `// z _zrodla/sklep.mjs: nie poprawiać ręcznie\nwindow.SK_IKONY = ${JSON.stringify(IKONY.map(ikona))};\n`);

// kleks i pędzel: ten sam sposób co plamy w _zrodla/kontakt.mjs, stały zasiew
let z = 4127;
const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
const poly = (p) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
const kropla = (x, y, r) => poly(Array.from({ length: 9 }, (_, i) => { const k = r * los(.75, 1.2), t = i / 9 * 6.283; return [x + k * Math.cos(t), y + k * Math.sin(t)]; }));
const f = [los(0, 6), los(0, 6)];
let kleks = poly(Array.from({ length: 150 }, (_, i) => { const t = i / 150 * 6.283; let k = 1 + .1 * Math.sin(3 * t + f[0]) + .07 * Math.sin(7 * t + f[1]) + los(-.03, .03); if (i % 13 === 5) k += los(.1, .34); return [250 + 168 * k * Math.cos(t), 200 + 150 * k * Math.sin(t)]; }));
for (let i = 0; i < 34; i++) { const t = los(0, 6.283), o = los(1.15, 1.65); kleks += kropla(250 + 168 * o * Math.cos(t), 200 + 150 * o * Math.sin(t), los(1.5, 11) * (2 - o)); }
const gora = [], dol = [];
for (let x = 0; x <= 1000; x += 12) { const s = 13 * Math.sin(Math.PI * (x / 1180 + .08)) + 2, y = 30 + Math.sin(x / 150) * 5; gora.push([x, y - s + los(-2.5, 2.5)]); dol.unshift([x, y + s * .8 + los(-3, 3)]); }
let pedzel = poly([...gora, ...dol]);
for (let i = 0; i < 6; i++) { const y = 16 + i * 6 + los(-2, 2), x = los(780, 900); pedzel += poly([[x, y], [x + los(90, 200), y + los(-3, 3)], [x, y + los(2, 4)]]); }
for (let i = 0; i < 12; i++) pedzel += kropla(los(60, 1100), los(i % 2 ? 2 : 50, i % 2 ? 10 : 60), los(1, 4));

const kafel = (nr, n) => { const [m, a] = ikona(n); return `<span class="wys__k wys__k--${nr}"><svg viewBox="0 0 48 48"><path d="${m}" fill="#ece4da" fill-rule="evenodd"/><path d="${a}" fill="#d4132b"/></svg></span>`; };
writeFileSync(tu('./czesci/sklep-wystawa.html'), `<a class="wys" href="/sklep/">
      <span class="wys__tlo" aria-hidden="true"></span>
      <svg class="wys__pedzel" viewBox="0 0 1130 62" preserveAspectRatio="none" aria-hidden="true"><path fill="#d4132b" d="${pedzel}"/></svg>
      <span class="wys__tekst"><svg class="wys__sznur" viewBox="0 0 86 190" preserveAspectRatio="none" aria-hidden="true"><path d="M-30 20C10 40 -14 150 34 190" fill="none" stroke="#b3a9ab" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><span class="wys__h">Sklep</span><span class="wys__p">Kursory, ikony, layouty i grafiki. Obejrzyj z bliska i wypróbuj.</span><span class="wys__dol"><span class="wys__btn">Zajrzyj</span><span class="wys__kiedy">sprzedaż wkrótce</span></span></span>
      <span class="wys__rzeczy" aria-hidden="true"><svg class="wys__kleks" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet"><path fill="#6d3a8c" d="${kleks}"/></svg><svg class="wys__strz" viewBox="0 0 48 52"><path d="M8 3L40 30L26 31L34 44L26 49L19 35L8 44Z" fill="#ece4da" stroke="#050406" stroke-width="3" stroke-linejoin="round"/></svg>${kafel(1, 'ikony')}${kafel(2, 'layout')}${kafel(3, 'coverart')}</span>
    </a>
`);
console.log('sklep-ikony.js, czesci/sklep-wystawa.html');
