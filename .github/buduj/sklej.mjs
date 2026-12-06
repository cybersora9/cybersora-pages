// sklej.mjs — składa strony cybersora.pl ze źródeł w _zrodla/ (katalog z podkreśleniem nie trafia na stronę).
//
//   _zrodla/szablon.html      wspólna głowa, pasek, okienko „Szybkie pytania”, stopka (jeden dla obu języków)
//   _zrodla/jezyki.mjs        napisy szablonu po polsku i angielsku: {{i:klucz}}
//   _zrodla/strony/*.html     treść jednej strony po polsku; pierwsza linia to komentarz z ustawieniami w JSON:
//                             <!--{"wyjscie":"oferta/index.html","tytul":"…","opis":"…","kanon":"/oferta/","menu":"oferta"}-->
//   _zrodla/en/strony/*.html  angielskie odpowiedniki (ta sama nazwa pliku = ta sama strona; wyjscie i kanon bez /pl/)
//   _zrodla/en/czesci/*.html  angielskie wersje fragmentów {{>nazwa}}; _zrodla/en/dane-en.mjs = angielski cennik i pytania
//   _zrodla/dane.mjs          cennik i gotowe fragmenty ({{>nazwa}})
//
// Języki: angielski jest główny i leży w katalogu głównym (/), polski pod /pl/. Polska strona bez angielskiego
// odpowiednika zostawia na starym adresie krótkie przekierowanie do /pl/…, a angielskie strony linkują do niej przez /pl/….
//
// Znaczniki: {{klucz}} = ustawienie strony, {{>nazwa}} = fragment z dane.mjs, {{v:plik}} = skrót treści pliku
// (do ?v=, żeby pamięć podręczna puszczała plik po każdej zmianie), {{menu:nazwa}} = aria-current dla aktywnej pozycji,
// {{i:klucz}} = napis z jezyki.mjs w języku strony.
//
// Użycie: node .github/buduj/sklej.mjs            zapisuje strony do repo (podgląd lokalny działa bez budowania)
//         node .github/buduj/sklej.mjs --sprawdz  kod 1, gdy strony w repo różnią się od źródeł (pilnuje tego Actions)

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const zr = join(repo, '_zrodla');
const sprawdz = process.argv.includes('--sprawdz');
const import_ = (p) => import(pathToFileURL(join(zr, p)).href);
const { fragmenty: fragmentyPl } = await import_('dane.mjs');
const { napisy } = await import_('jezyki.mjs');
const czytaj = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const szablon = czytaj(join(zr, 'szablon.html'));
const ORIGIN = 'https://cybersora.pl';

// fragmenty: _zrodla/czesci/nazwa.html = fragment {{>nazwa}} używany na kilku stronach (np. formularz);
// angielskie: te same, nadpisane plikami z _zrodla/en/czesci/ i polami z dane-en.mjs
const wczytajCzesci = (fr, kat) => {
  if (!existsSync(kat)) return;
  for (const n of readdirSync(kat).filter((x) => x.endsWith('.html'))) {
    fr[n.replace(/\.html$/, '')] = czytaj(join(kat, n)).trim().replace(/\{\{>([\w-]+)\}\}/g, (m, k) => fr[k]);
  }
};
const frPl = { ...fragmentyPl };
wczytajCzesci(frPl, join(zr, 'czesci'));
const frEn = { ...fragmentyPl };
wczytajCzesci(frEn, join(zr, 'czesci'));
if (existsSync(join(zr, 'en', 'dane-en.mjs'))) Object.assign(frEn, (await import_('en/dane-en.mjs')).fragmentyEn);
wczytajCzesci(frEn, join(zr, 'en', 'czesci'));

const skroty = new Map();
const skrot = (plik) => {
  // tekst liczony z końcami linii LF: ten sam skrót na Windowsie (CRLF po pobraniu) i w Actions
  if (!skroty.has(plik)) {
    const tekst = /\.(js|mjs|css|json|html|svg)$/.test(plik);
    skroty.set(plik, createHash('sha1').update(tekst ? czytaj(join(repo, plik)) : readFileSync(join(repo, plik))).digest('hex').slice(0, 8));
  }
  return skroty.get(plik);
};

function wypelnij(tekst, ust) {
  const fragmenty = ust.jezyk === 'en' ? frEn : frPl;
  const nap = napisy[ust.jezyk];
  return tekst
    .replace(/\{\{>([\w-]+)\}\}/g, (m, n) => { if (!(n in fragmenty)) throw new Error('brak fragmentu ' + n); return fragmenty[n]; })
    .replace(/\{\{v:([\w./-]+)\}\}/g, (m, p) => skrot(p))
    .replace(/\{\{i:([\w-]+)\}\}/g, (m, k) => { if (!(k in nap)) throw new Error(`brak napisu ${ust.jezyk}:${k}`); return nap[k]; })
    .replace(/\{\{menu:([\w-]+)\}\}/g, (m, n) => (ust.menu === n ? ' aria-current="page"' : ''))
    .replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in ust)) throw new Error(`${ust.wyjscie}: brak ustawienia ${k}`); return ust[k]; });
}

// ---- wczytanie źródeł obu języków ----
const ZRODLA = { pl: join(zr, 'strony'), en: join(zr, 'en', 'strony') };
const strony = { pl: new Map(), en: new Map() };
for (const jez of ['pl', 'en']) {
  if (!existsSync(ZRODLA[jez])) continue;
  for (const n of readdirSync(ZRODLA[jez]).filter((x) => x.endsWith('.html')).sort()) {
    const surowe = czytaj(join(ZRODLA[jez], n));
    const m = /^<!--(\{[\s\S]*?\})-->\n/.exec(surowe);
    if (!m) throw new Error(`${jez}/${n}: brak ustawień w pierwszej linii`);
    strony[jez].set(n, { surowe, m, ust: JSON.parse(m[1]) });
  }
}

// adres strony w danym języku: polskie wychodzą pod /pl/, angielskie w katalogu głównym
const adresPl = (kanon) => (kanon === '/' ? '/pl/' : '/pl' + kanon);
const trasa = (wyjscie) => (wyjscie === 'index.html' ? '/' : '/' + wyjscie.replace(/index\.html$/, ''));
// trasy polskich stron bez angielskiego odpowiednika: linki do nich z angielskich stron idą na /pl/…
const bezAngielskiego = new Set();
const trasyPolskie = [];
for (const [n, { ust }] of strony.pl) {
  const t = trasa(ust.wyjscie);
  if (n === '404.html') continue;
  trasyPolskie.push(t);
  if (!strony.en.has(n)) bezAngielskiego.add(t);
}
const rePrefiks = (trasy) => {
  // /oferta/…  →  /pl/oferta/… ; sama „/” i „/#…” tylko dla strony głównej
  const nazwy = trasy.filter((t) => t !== '/').map((t) => t.slice(1, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return nazwy.length ? new RegExp(`(href|action)="/(${nazwy.join('|')})/`, 'g') : null;
};
function przepisz(html, jez) {
  if (jez === 'pl') {
    // atrybuty data-* z adresem podstrony też przechodzą (np. data-href)
    const re = rePrefiks(trasyPolskie);
    if (re) html = html.replace(re, '$1="/pl/$2/');
    return html.replace(/href="\/"/g, 'href="/pl/"').replace(/href="\/#/g, 'href="/pl/#').replace(/href="\/\?/g, 'href="/pl/?');
  }
  const re = rePrefiks([...bezAngielskiego]);
  if (re) html = html.replace(re, '$1="/pl/$2/');
  if (bezAngielskiego.has('/')) html = html.replace(/href="\/"/g, 'href="/pl/"').replace(/href="\/#/g, 'href="/pl/#');
  return html;
}

function zloz(n, jez) {
  const { surowe, m, ust: jsonUst } = strony[jez].get(n);
  const ust = Object.assign({ glowa: '', skrypty: '', robots: 'index,follow', menu: '', cialo: '', typ: 'website' }, jsonUst);
  ust.jezyk = jez;
  ust.lang = jez;
  ust.locale = jez === 'en' ? 'en_US' : 'pl_PL';
  const wyjscieBazowe = ust.wyjscie;
  if (jez === 'pl') { ust.kanon = adresPl(ust.kanon); ust.wyjscie = 'pl/' + ust.wyjscie; }
  // pary językowe: ta sama nazwa pliku źródłowego po drugiej stronie
  const drugi = jez === 'pl' ? 'en' : 'pl';
  const para = strony[drugi].get(n);
  const kanonDrugiego = para ? (drugi === 'pl' ? adresPl(para.ust.kanon) : para.ust.kanon) : null;
  const mojKanon = ust.kanon;
  ust.hreflang = para
    ? [['pl', jez === 'pl' ? mojKanon : kanonDrugiego], ['en-US', jez === 'en' ? mojKanon : kanonDrugiego], ['x-default', jez === 'en' ? mojKanon : kanonDrugiego]]
        .map(([l, k]) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${k}">`).join('\n')
    : `<link rel="alternate" hreflang="${jez === 'en' ? 'en-US' : 'pl'}" href="${ORIGIN}${mojKanon}">`;
  const domDrugiego = drugi === 'pl' ? '/pl/' : '/';
  ust.przelacznik = kanonDrugiego || domDrugiego;
  ust.przelacznikJezyk = drugi;
  ust.przelacznikNapis = drugi === 'pl' ? 'PL' : 'EN';
  ust.przelacznikOpis = napisy[jez][drugi === 'pl' ? 'przelacznik-pl' : 'przelacznik-en'];
  // bloki <!--GLOWA-->…<!--/GLOWA--> i <!--SKRYPTY-->…<!--/SKRYPTY--> ze strony trafiają do <head> i przed app.js
  let cialo = surowe.slice(m[0].length);
  for (const [znak, klucz] of [['GLOWA', 'glowa'], ['SKRYPTY', 'skrypty']]) {
    cialo = cialo.replace(new RegExp(`<!--${znak}-->\\n?([\\s\\S]*?)<!--/${znak}-->\\n?`), (x, w) => { ust[klucz] = w.trim(); return ''; });
  }
  // krój Deadsora wczytywany z wyprzedzeniem tylko tam, gdzie działa kolaz.css
  ust.krojWydarty = ust.cialo.startsWith('kolaz') ? '<link rel="preload" href="/fonts/deadsora-wydarty.woff2" as="font" type="font/woff2" crossorigin>\n' : '';
  ust.skryptPaska = ust.cialo.startsWith('kolaz') ? wypelnij('<script src="/pasek.js?v={{v:pasek.js}}" defer></script>\n', ust) : '';
  ust.tresc = wypelnij(cialo.trim(), ust);
  ust.glowa = wypelnij(ust.glowa, ust);
  ust.skrypty = wypelnij(ust.skrypty, ust);
  const html = przepisz(wypelnij(szablon, ust), jez).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
  // przepisz() dopisuje /pl/ do każdego linku, także do przełącznika na angielski: przywracamy jego prawdziwy cel
  const htmlZPrzelacznikiem = html.replace(/(class="nav__lang" href=")[^"]*"/, `$1${ust.przelacznik}"`);
  return { wyjscie: ust.wyjscie, html: htmlZPrzelacznikiem, wyjscieBazowe };
}

// przekierowanie na starym adresie polskiej strony, której angielska wersja jeszcze nie powstała
function stub(wyjscieBazowe, kanonPl) {
  const cel = ORIGIN + adresPl(kanonPl);
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>cybersora</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${cel}">
<meta http-equiv="refresh" content="0;url=${adresPl(kanonPl)}">
<script src="/przenos.js?v={{v:przenos.js}}"></script>
</head>
<body>
<!--PRZENIESIONA-->
<p><a href="${adresPl(kanonPl)}">Ta strona jest teraz pod adresem ${adresPl(kanonPl)} / This page now lives at ${adresPl(kanonPl)}</a></p>
</body>
</html>
`.replace(/\{\{v:([\w./-]+)\}\}/g, (x, p) => skrot(p));
}

let roznice = 0;
const lista = [];
const zapisz = (wyjscie, html) => {
  const cel = join(repo, wyjscie);
  const stary = existsSync(cel) ? czytaj(cel) : null;
  if (stary !== html) {
    roznice++;
    if (!sprawdz) { mkdirSync(dirname(cel), { recursive: true }); writeFileSync(cel, html); }
  }
  lista.push(`${stary === html ? '  ' : sprawdz ? '≠ ' : '→ '}${wyjscie}`);
};
for (const jez of ['en', 'pl']) {
  for (const n of strony[jez].keys()) {
    if (jez === 'pl' && n === '404.html') continue;   // błąd 404 podaje GitHub Pages tylko z katalogu głównego
    const r = zloz(n, jez); zapisz(r.wyjscie, r.html);
  }
}
for (const [n, { ust }] of strony.pl) {
  if (!strony.en.has(n) && n !== '404.html') zapisz(ust.wyjscie, stub(ust.wyjscie, ust.kanon));
}
console.log(lista.join('\n'));
if (sprawdz && roznice) { console.error(`\n${roznice} stron różni się od źródeł w _zrodla/. Uruchom: node .github/buduj/sklej.mjs`); process.exit(1); }
