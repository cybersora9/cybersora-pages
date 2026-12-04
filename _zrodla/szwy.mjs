// szwy.mjs — oddzielenia sekcji (04.12, wariant C): wydarta czerń na karmazynowej smudze, ta sama gramatyka co pod paskiem,
// plus drobny motyw kategorii. Style: „szwy” na końcu kolaz.css. Użycie: node _zrodla/szwy.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
const cel = new URL('../assety/szwy/', import.meta.url);
mkdirSync(cel, { recursive: true });
const KARM = '#d4132b', KREW = '#8f0f22', FIOL = '#6d3a8c', KOSC = '#ece4da';
const CZERN = '#050406', TUSZ = '#121015', SZTUKA = '#070609';
const los = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const f = (n) => +n.toFixed(1);
const plik = (nazwa, w, h, tresc) => writeFileSync(new URL(nazwa + '.svg', cel), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${tresc}</svg>\n`);

// postrzępiony pas 1920 px, końce na tej samej wysokości, więc powtórzenie na szerszych ekranach nie robi uskoku
function rwij(R, a, b, min) {
  const y = () => f(Math.max(min, a + R() * b));
  const brzeg = f(a + b / 2);
  let d = `M0 0H1920V${brzeg}`;
  for (let x = 1920 - (7 + R() * 14); x > 7; x -= 7 + R() * 14) d += `L${f(x)} ${f(Math.max(min, +y() + Math.sin(x / 130) * 2))}`;
  return d + `L0 ${brzeg}Z`;
}
function szew(nazwa, gorny, smuga, ziarno) {
  const R = los(ziarno);
  plik(nazwa, 1920, 24, `<path fill="${smuga}" d="${rwij(R, 8, 12, 8)}"/><path fill="${gorny}" d="${rwij(R, 3, 9, 3)}"/>`);
}
szew('nad-czern', CZERN, KARM, 311);   // nad szwem czerń
szew('nad-tusz', TUSZ, KARM, 408);     // nad szwem jaśniejszy tusz
szew('stopka-tusz', TUSZ, KREW, 699);  // nad czerwoną stopką smuga w winie
szew('stopka-czern', CZERN, KREW, 796);
szew('stopka-sztuka', SZTUKA, KREW, 893);

// raster gasnący elipsą wokół (sx, sy): wszystkie punkty mieszczą się w ramce, więc nie ma uciętej krawędzi
function raster(sx, sy, rx, ry, rmax, skok = 10, rzad = 9) {
  let k = '';
  for (let r = 0, y = 4; y < sy + ry; y = 4 + ++r * rzad)
    for (let x = sx - rx + (r % 2) * (skok / 2); x < sx + rx; x += skok) {
      const o = rmax * (1 - Math.hypot((x - sx) / rx, (y - sy) / ry));
      if (o > .5) k += `<circle cx="${f(x)}" cy="${y}" r="${f(o)}"/>`;
    }
  return k;
}

// motywy kategorii 300×84, zwisają ze szwu po prawej
{
  const d = [[190, 46, 5], [206, 70, 7], [232, 30, 4], [262, 58, 6], [284, 24, 3]]
    .map(([x, l, g]) => `M${x - g} 0Q${f(x - g / 3)} 6 ${f(x - g / 3)} ${l}a${f(g / 2.4)} ${f(g / 2.4)} 0 1 0 ${f(g / 1.5)} 0Q${f(x + g / 3)} 6 ${x + g} 0Z`).join('');
  plik('m-sztuka', 300, 84, `<path fill="${FIOL}" d="${d}"/>`);
}
plik('m-kod', 300, 84, `<linearGradient id="k" gradientUnits="userSpaceOnUse" x1="0" x2="300" y1="0" y2="0"><stop stop-color="#8d8288" stop-opacity="0"/><stop offset=".3" stop-color="#8d8288"/><stop offset=".82" stop-color="#8d8288"/><stop offset="1" stop-color="#8d8288" stop-opacity="0"/></linearGradient><g stroke="url(#k)" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M0 34C60 26 110 42 170 33S260 28 300 36"/><path d="M0 38C60 34 110 36 170 39S260 36 300 31"/>${[42, 104, 168, 232, 282].map((x) => `<path d="M${x - 7} 26L${x + 6} 47M${x + 7} 25L${x - 5} 46M${x - 2} 24L${x + 1} 49"/>`).join('')}</g><circle cx="168" cy="36" r="3.5" fill="${KARM}"/>`);
plik('m-google', 300, 84, `<g fill="${KARM}" opacity=".85">${raster(188, 6, 112, 76, 4.2)}</g>`);
plik('m-strony', 300, 84, `<path fill="${FIOL}" opacity=".75" d="M150 6L286 0L292 56L272 52L255 62L231 55L206 66L182 57L160 63L146 54Z"/><path fill="${KOSC}" opacity=".85" d="M168 14H262V22H168ZM168 30H206V46H168ZM214 31H266V34H214ZM214 39H252V42H214Z"/><path fill="#b9ada0" opacity=".8" d="M236 0L270 -2L268 12L234 13Z"/>`);

// ramka „Napisz do mnie”: wydarty karmazynowy bok i raster w rogu
{
  const R = los(977); let a = 'M0 0H9', b = 'M0 0H5';
  for (let y = 6; y < 400; y += 5 + R() * 9) a += `L${f(7 + R() * 7)} ${f(y)}`;
  for (let y = 6; y < 400; y += 5 + R() * 9) b += `L${f(3 + R() * 5)} ${f(y)}`;
  plik('pas-bok', 16, 400, `<path fill="${KARM}" d="${a}L9 400H0Z"/><path fill="${KREW}" d="${b}L5 400H0Z"/>`);
  plik('pas-raster', 200, 110, `<g fill="${FIOL}" opacity=".8">${raster(128, 46, 70, 50, 3.8)}</g>`);
}
console.log('assety/szwy gotowe');
