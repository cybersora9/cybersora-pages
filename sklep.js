// sklep.js: /sklep/. Lista paczek w sklep-produkty.js, ikony w sklep-ikony.js (z _zrodla/sklep.mjs).
// Wstawiany HTML pochodzi tylko z tych plików; wpisany tekst szukania nigdy nie trafia do HTML.
// Opisy i rysunki podglądów paczek: zaślepki rysowane w locie, gotowe paczki mają obrazy w assety/sklep/.
window.SK = (() => {
  // język z <html lang>: en = główna wersja, pl = /pl/ (jak w app.js)
  const PL = document.documentElement.lang === 'pl';
  const t = (pl, en) => (PL ? pl : en);
  const KAT = [['wszystko', t('Wszystko', 'All')], ['kursory', t('Kursory', 'Cursors')], ['fonty', t('Fonty', 'Fonts')], ['ikony', t('Ikony', 'Icons')], ['layouty', t('Layouty', 'Layouts')], ['grafiki', t('Grafiki', 'Graphics')]];
  const OPIS = {
    fonty: { paczka: [], formaty: [] },
    kursory: { paczka: t(['strzałka, rączka, tekst', 'czekanie i praca w tle', 'zmiana rozmiaru i przenoszenie', 'plik instalacyjny'], ['arrow, hand, text', 'busy and working in background', 'resize and move', 'install file']), formaty: ['CUR', 'ANI', 'INF'] },
    ikony: { paczka: t(['komplet ikon w jednym stylu', 'wersja jasna i ciemna', 'kilka rozmiarów', 'plansza z podglądem'], ['a full icon set in one style', 'light and dark versions', 'several sizes', 'preview sheet']), formaty: ['SVG', 'PNG', 'ICO'] },
    layouty: { paczka: t(['strona główna', 'podstrony', 'widok na telefon', 'krótka instrukcja'], ['home page', 'inner pages', 'phone layout', 'short guide']), formaty: ['HTML', 'CSS', 'JS'] },
    grafiki: { paczka: t(['plansze w pełnym rozmiarze', 'kadry na telefon i monitor', 'wersje bez napisów'], ['full-size boards', 'phone and desktop crops', 'versions without lettering']), formaty: ['PNG', 'JPG'] },
  };
  const PRODUKTY = window.SK_PRODUKTY.map(([id, kat, nazwa, ton, wlasne]) => ({ id, kat, nazwa, ton, ...OPIS[kat], ...wlasne, ...(PL ? {} : window.SK_EN?.[id]) }));
  const plik = (p, n) => `/assety/sklep/${p.gotowa}/${n}`;
  const obraz = (href, w, h) => `<svg class="rys" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="${href}" width="${w}" height="${h}"/></svg>`;
  // tło, plama, znak, akcent
  const TONY = {
    krew: ['#16090d', '#8f0f22', '#ece4da', '#ff3550'], wegiel: ['#16131a', '#050406', '#ece4da', '#d4132b'],
    kosc: ['#ece4da', '#d8ccbe', '#141013', '#d4132b'], fiolet: ['#120c18', '#4a2860', '#ece4da', '#ff3550'],
  };

  let ziarno = 1, nr = 0;
  const los = () => (ziarno = (ziarno * 16807) % 2147483647) / 2147483647;
  const siej = (s) => { ziarno = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; for (let i = 0; i < 5; i++) los(); };
  function wydarty(pts, moc, krok) {
    let d = '';
    pts.forEach(([x, y], i) => {
      const [x2, y2] = pts[(i + 1) % pts.length], dl = Math.hypot(x2 - x, y2 - y), k = Math.max(1, Math.round(dl / krok));
      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      for (let j = 1; j < k; j++) { const t = (j + (los() - .5) * .4) / k, o = (los() - .5) * 2 * moc; d += `L${(x + (x2 - x) * t - (y2 - y) / dl * o).toFixed(1)} ${(y + (y2 - y) * t + (x2 - x) / dl * o).toFixed(1)}`; }
    });
    return d + 'Z';
  }
  const ksztalt = (s) => wydarty(s.split(' ').map((q) => q.split(',').map(Number)), .5, 4);
  const KURSORY = [
    ['8,3 40,30 26,31 34,44 26,47 19,34 8,43'],
    ['18,4 25,4 25,21 40,24 38,40 33,46 18,46 7,30 12,26 18,31'],
    ['14,4 34,4 34,10 27,10 27,38 34,38 34,44 14,44 14,38 21,38 21,10 14,10'],
    ['11,3 37,3 37,10 28,24 37,38 37,45 11,45 11,38 20,24 11,10'],
    ['24,2 32,12 27,12 27,21 36,21 36,16 46,24 36,32 36,27 27,27 27,36 32,36 24,46 16,36 21,36 21,27 12,27 12,32 2,24 12,16 12,21 21,21 21,12 16,12'],
    ['21,3 27,3 27,21 45,21 45,27 27,27 27,45 21,45 21,27 3,27 3,21 21,21'],
  ];
  const znak = (d, x, y, s, m, a, obrot = 0) => `<g transform="translate(${x} ${y}) rotate(${obrot} ${24 * s} ${24 * s}) scale(${s})"><path d="${d}" fill="${m}" stroke="${a}" stroke-width="2.2" stroke-linejoin="round"/></g>`;

  const ikony = window.SK_IKONY;

  const pole = (x, y, w, h, f, moc = 2.4) => `<path d="${wydarty([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], moc, 15)}" fill="${f}"/>`;
  const obr = (k, x, y, co) => `<g transform="rotate(${k} ${x} ${y})">${co}</g>`;
  const tasma = (x, y, k) => obr(k, x, y, `<g opacity=".78">${pole(x - 58, y - 17, 116, 34, '#b3a9ab', 3)}</g>`);
  const smuga = (x, y, w, h, f, o) => `<g transform="rotate(${o} ${x + w / 2} ${y + h / 2})"><path d="${wydarty([[x, y + h * .3], [x + w * .2, y], [x + w * .8, y + h * .15], [x + w, y + h * .55], [x + w * .7, y + h], [x + w * .1, y + h * .8]], Math.min(w, h) * .09, 11)}" fill="${f}"/></g>`;
  // grafika skaluje się do dowolnych proporcji: księżyc zawsze w kadrze
  const praca = (x, y, w, h, drugi) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#050406"/><circle cx="${x + w * (drugi ? .3 : .68)}" cy="${y + h * .3}" r="${Math.min(w, h) * .19}" fill="#ece4da"/>`
    + smuga(x + w * .06, y + h * .52, w * .88, h * .22, '#8f0f22', -9 + los() * 6) + smuga(x + w * .14, y + h * .68, w * .74, h * .18, '#6d3a8c', 3 + los() * 6) + smuga(x + w * .2, y + h * .42, w * .5, h * .07, '#d4132b', drugi ? 18 : -19);
  const grafika = (id, w, h) => { siej(id); return `<svg class="rys" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${praca(0, 0, w, h, +id.slice(1) % 2 === 0)}</svg>`; };

  // widok: 0 okładka, 1 zawartość, 2 zbliżenie
  function rys(p, widok = 0) {
    if (p.gotowa) return obraz(plik(p, `widok-${!PL && p.widokEn ? 'en-' : ''}${widok}.webp`), 800, 600);
    siej(p.id + widok);
    const [tlo, plama, m, a] = TONY[p.ton], u = `r${++nr}`, v = +p.id.slice(1), drugi = v % 2 === 0;
    const papier = p.ton === 'kosc' ? '#fbf6ef' : '#ece4da';
    const kolo = Array.from({ length: 13 }, (_, i) => { const r = 200 + los() * 90, k = i / 13 * 6.283; return [400 + Math.cos(k) * r * 1.35, 300 + Math.sin(k) * r * .95]; });
    let s = `<rect x="-400" y="-300" width="1600" height="1200" fill="${tlo}"/><defs><pattern id="${u}" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="3" cy="3" r="2.1" fill="${a}"/></pattern></defs><rect x="${drugi ? -20 : 520}" y="${drugi ? 380 : -20}" width="320" height="250" fill="url(#${u})" opacity=".42"/>`;
    const plamka = `<path d="${wydarty(kolo, 14, 18)}" fill="${plama}"/>`;
    if (p.kat === 'kursory') {
      const kur = (n, x, y, sk, f, o = 0) => znak(ksztalt(KURSORY[n][0]), x, y, sk, f, '#050406', o);
      const k = drugi ? [4, 3, 1, 0, 2, 5] : [0, 1, 2, 3, 4, 5];
      if (widok === 0 && !drugi) { // arkusz przyklejony taśmą
        s += obr(-3, 400, 300, pole(70, 55, 660, 490, plama, 5)) + tasma(110, 66, -38) + tasma(694, 80, 34)
          + kur(0, 85, 85, 8.4, papier, -7) + kur(1, 440, 105, 3.7, a, 8) + kur(2, 590, 120, 2.7, papier, -6) + kur((v + 2) % 5 + 1, 450, 330, 3.3, papier, 7) + kur(5, 600, 340, 2.4, a, -9) + kur(3, 335, 430, 2, papier, 12);
      } else if (widok === 0) { // ślad ruchu przez cały kadr
        s += smuga(-40, 270, 760, 170, plama, -24) + [0, 1, 2, 3].map((i) => `<g opacity="${.16 + i * .17}">${kur(0, 20 + i * 105, 360 - i * 72, 3 + i * .5, papier, -14 + i * 4)}</g>`).join('')
          + kur(0, 400, 30, 8.6, papier, 4) + kur(k[0], 70, 70, 3.2, a, -10) + kur(k[1], 610, 430, 2.9, a, 9);
      } else if (widok === 1) { s += plamka; k.forEach((n, i) => { s += kur(n, 130 + (i % 3) * 215, 110 + Math.floor(i / 3) * 235, 2.7, i === 1 ? a : papier); }); }
      else s += plamka + kur(k[1], 150, 20, 11.5, papier, -12);
    } else if (p.kat === 'ikony') {
      const ik = (n, x, y, sk, f = m, ak = a, o = 0) => `<g transform="translate(${x} ${y}) rotate(${o} ${24 * sk} ${24 * sk}) scale(${sk})"><path d="${ikony[n][0]}" fill="${f}" fill-rule="evenodd"/><path d="${ikony[n][1]}" fill="${ak}"/></g>`;
      const k = Array.from({ length: 10 }, (_, i) => (i * 3 + v) % 10);
      const kafel = (n, x, y, w, i) => { const f = [plama, '#ece4da', '#050406', '#8f0f22'][i % 4]; return obr((los() - .5) * 7, x + w / 2, y + w / 2, pole(x, y, w, w, f, 3.5) + ik(n, x + w * .2, y + w * .2, w * .6 / 48, i % 4 === 1 ? '#141013' : '#ece4da', i % 4 === 3 ? '#050406' : '#d4132b')); };
      if (widok === 0 && !drugi) for (let i = 0; i < 12; i++) s += kafel(k[i % 10], 28 + (i % 4) * 190, 22 + Math.floor(i / 4) * 190, 172, i + Math.floor(i / 4) + v);
      else if (widok === 0) s += kafel(k[0], 40, 80, 440, v) + [1, 2, 3, 4, 5, 6].map((i) => kafel(k[i], 510 + ((i - 1) % 2) * 135, 85 + Math.floor((i - 1) / 2) * 145, 122, i + v)).join('');
      else if (widok === 1) { s += plamka; k.slice(0, 9).forEach((n, i) => { s += ik(n, 160 + (i % 3) * 180, 75 + Math.floor(i / 3) * 170, 2.5); }); }
      else s += plamka + ik(k[2], 150, 50, 10.5, m, a, -8);
    } else if (p.kat === 'layouty') {
      const okno = (x, y, w, h, uklad) => {
        let o = pole(x, y, w, h, papier) + pole(x + w * .05, y + h * .06, w * .2, h * .045, '#141013') + pole(x + w * .72, y + h * .055, w * .23, h * .055, '#d4132b');
        if (uklad) o += pole(x + w * .05, y + h * .19, w * .42, h * .62, '#6d3a8c') + [0, 1, 2].map((i) => pole(x + w * .53, y + h * (.2 + i * .1), w * (.42 - i * .08), h * .06, '#141013')).join('') + pole(x + w * .53, y + h * .62, w * .2, h * .09, '#d4132b') + pole(x + w * .05, y + h * .86, w * .9, h * .08, '#b3a9ab');
        else o += pole(x + w * .05, y + h * .2, w * .66, h * .12, '#141013') + pole(x + w * .05, y + h * .35, w * .48, h * .12, '#141013') + [0, 1, 2].map((i) => pole(x + w * (.05 + i * .31), y + h * .56, w * .28, h * .36, i === 1 ? '#8f0f22' : '#b3a9ab')).join('');
        return o;
      };
      if (widok === 0 && !drugi) s += smuga(-30, 330, 860, 220, plama, -14) + obr(-4, 470, 270, okno(180, 55, 590, 420, v % 4 === 3)) + obr(5, 170, 390, pole(60, 195, 215, 385, '#050406', 3) + okno(74, 212, 187, 350, 1));
      else if (widok === 0) s += [0, 1, 2].map((i) => obr(-7, 400, 300, pole(62 + i * 235, [-30, 60, -90][i], 214, 660, '#050406', 3) + okno(74 + i * 235, [-18, 72, -78][i], 190, 310, i % 2) + okno(74 + i * 235, [302, 392, 242][i], 190, 325, (i + 1) % 2))).join('');
      else if (widok === 1) s += plamka + okno(60, 90, 330, 195, 0) + okno(410, 90, 330, 195, 1) + okno(60, 310, 330, 195, 1) + okno(410, 310, 330, 195, 0);
      else s += plamka + okno(40, 60, 1000, 720, drugi);
    } else {
      const odbitka = (x, y, w, h, d, k) => obr(k, x + w / 2, y + h / 2, pole(x - 16, y - 16, w + 32, h + 54, papier, 4) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${praca(0, 0, w, h, d)}</svg>` + tasma(x + w / 2, y - 18, -4));
      if (widok === 0 && !drugi) s += smuga(0, 90, 800, 380, plama, 12) + odbitka(155, 60, 490, 440, v % 4 === 3, -3);
      else if (widok === 0) s += smuga(0, 150, 800, 300, plama, -10) + odbitka(70, 90, 330, 390, false, -9) + odbitka(405, 105, 330, 390, true, 6);
      else if (widok === 1) s += plamka + odbitka(70, 120, 190, 340, drugi, -4) + odbitka(305, 90, 190, 400, !drugi, 1) + odbitka(540, 120, 190, 340, drugi, 5);
      else s += praca(0, 0, 800, 600, drugi);
    }
    return `<svg class="rys" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  }

  const katNazwa = (k) => KAT.find((x) => x[0] === k)[1];

  function filtry(el, wybierz) {
    el.innerHTML = KAT.map(([k, n], i) => `<button type="button" data-kat="${k}" aria-pressed="${!i}">${n}</button>`).join('');
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-kat]'); if (!b) return; el.querySelectorAll('[data-kat]').forEach((x) => x.setAttribute('aria-pressed', x === b)); wybierz(b.dataset.kat); });
  }

  return { plik, KAT, PRODUKTY, rys, grafika, katNazwa, filtry, wydarty, siej, ikony, KURSORY, TONY };
})();

(() => {
  const PL = document.documentElement.lang === 'pl';
  const t = (pl, en) => (PL ? pl : en);
  const q = (s) => document.querySelector(s);
  const lista = q('.c-lista'), stol = q('.c-stol'), okno = q('.c-okno'), szukaj = q('.c-szukaj input'), ton = q('.c-ton select'), licznik = q('.c-ile');
  const waski = matchMedia('(max-width:900px)');
  const TRYBY = t(['Okładka', 'Paczka', 'Z bliska', 'Wypróbuj'], ['Cover', 'Pack', 'Close-up', 'Try it']);
  const znajdz = (id) => SK.PRODUKTY.find((x) => x.id === id);
  const zHasha = () => (znajdz(location.hash.slice(1)) ? location.hash.slice(1) : '');
  let kat = 'wszystko', wybrany = zHasha() || (waski.matches ? '' : 'k1'), tryb = 0, widoczne = [];
  const bezOgonkow = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');

  // ---------- kursory paczki ----------
  const KUR = [[0, t('Strzałka', 'Arrow'), 5, 2, 'default'], [1, t('Rączka', 'Hand'), 14, 3, 'pointer'], [2, t('Tekst', 'Text'), 16, 16, 'text'], [3, t('Czekanie', 'Busy'), 16, 16, 'wait'], [4, t('Przesuwanie', 'Move'), 16, 16, 'move'], [5, t('Zaznaczanie', 'Precision'), 16, 16, 'crosshair']];
  const akcentP = (p) => ({ krew: '#ff3550', wegiel: '#d4132b', kosc: '#d4132b', fiolet: '#9b5cc0' }[p.ton]);
  const svgK = (p, n, r = 32) => p.gotowa ? `<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${r}" viewBox="0 0 32 32" aria-hidden="true"><image href="${SK.plik(p, `k${n}.png`)}" width="32" height="32"/></svg>` : `<svg xmlns="http://www.w3.org/2000/svg" width="${r}" height="${r}" viewBox="0 0 48 48" aria-hidden="true"><path d="M${SK.KURSORY[n][0].split(' ').join('L')}Z" fill="${n === 1 || n === 3 ? akcentP(p) : '#ece4da'}" stroke="#050406" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  const url = (p, [n, , x, y, zapas]) => p.gotowa ? `url("${SK.plik(p, `k${n}.png`)}") ${p.hot[n].join(' ')},${zapas}` : `url("data:image/svg+xml,${encodeURIComponent(svgK(p, n))}") ${x} ${y},${zapas}`;
  const zmienne = (p) => KUR.map((k) => `--k${k[0]}:${url(p, k)}`).join(';');

  // ---------- Wypróbuj: własne ciemne tło, niezależne od koloru paczki ----------
  function proba(p) {
    const TXT = t('Zażółć gęślą jaźń', 'Dead sky, quick fox');
    if (p.kat === 'fonty') {
      return `<div class="pr pr-font"><div class="pr__ster"><label>${t('Twój tekst', 'Your text')} <input type="text" data-pisz maxlength="60" value="${TXT}"></label><label>${t('Rozmiar', 'Size')} <input type="range" min="24" max="140" value="72" data-ster="--rozm" data-jedn="px"></label><button type="button" class="pr__przel" data-przel="jasne" aria-pressed="false">${t('Jasne tło', 'Light background')}</button></div><p class="pr-f__wynik">${TXT}</p></div>`;
    }
    if (p.kat === 'kursory') {
      const ik = (n, t) => `<button type="button" class="pl-ik" data-k="1">${svgK(p, n, 26)}<span>${t}</span></button>`;
      return `<div class="pr pr-pulpit" data-k="0" style='${zmienne(p)}'>
        <div class="pl-ikony">${ik(5, t('Projekty', 'Projects'))}${ik(4, t('Kosz', 'Trash'))}</div>
        <div class="pl-okno">
          <div class="pl-belka" data-k="4" tabindex="0">${t('Okno testowe', 'Test window')}</div>
          <textarea data-k="2" aria-label="${t('Pole tekstowe na próbę', 'Text field to try')}" placeholder="${t('Pisz tutaj', 'Type here')}"></textarea>
          <div class="pl-rzad"><button type="button" class="pl-btn" data-k="1">${t('Zapisz', 'Save')}</button><div class="pl-czek" data-k="3" tabindex="0">${t('Wczytuję', 'Loading')}</div><div class="pl-zazn" data-k="5" tabindex="0">${t('Zaznacz', 'Select')}</div></div>
        </div>
        <ul class="pl-legenda" aria-label="${t('Kursory w paczce', 'Cursors in the pack')}">${KUR.map(([n, t]) => `<li data-leg="${n}"${n === 0 ? ' class="to"' : ''}>${svgK(p, n, 24)}<span>${t}</span></li>`).join('')}</ul>
        <p class="pl-jak"><span class="tylko-mysz">${t('Najedź na element pulpitu.', 'Hover over a desktop element.')}</span><span class="tylko-dotyk">${t('Stuknij element, a podświetlę jego kursor.', 'Tap an element and I will highlight its cursor.')}</span></p>
      </div>`;
    }
    if (p.kat === 'ikony') {
      const N = t(['okładka', 'grafika', 'strona', 'szukaj', 'wykres', 'skrypt', 'bot', 'zestaw', 'układ', 'aplikacja'], ['cover', 'graphic', 'page', 'search', 'chart', 'script', 'bot', 'set', 'layout', 'app']);
      return `<div class="pr pr-ikony"><div class="pr__ster"><label>${t('Rozmiar', 'Size')} <input type="range" min="24" max="80" value="42" data-ster="--rozm" data-jedn="px"></label><button type="button" class="pr__przel" data-przel="jasne" aria-pressed="false">${t('Jasne tło', 'Light background')}</button></div><ul class="pr-i__siatka">${SK.ikony.map(([m, a], i) => `<li><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${m}" fill="currentColor" fill-rule="evenodd"/><path d="${a}" fill="${akcentP(p)}"/></svg><span>${N[i]}</span></li>`).join('')}</ul></div>`;
    }
    if (p.kat === 'layouty') {
      const kafle = [1, 2, 3].map((i) => `<div class="zs-kafel"><i></i><b>${t('Usługa', 'Service')} ${i}</b><u></u><u></u></div>`).join('');
      return `<div class="pr pr-layout"><div class="pr__ster" role="group" aria-label="${t('Szerokość ekranu', 'Screen width')}">${[['38', t('Telefon', 'Phone')], ['68', 'Tablet'], ['100', t('Monitor', 'Desktop')]].map(([w, n]) => `<button type="button" class="pr__przel" data-szer="${w}" aria-pressed="${w === '100'}">${n}</button>`).join('')}<span class="pr__jak">${t('Przewiń stronę w ramce.', 'Scroll the page in the frame.')}</span></div>
        <div class="pr-l__scena"><div class="pr-l__okno" tabindex="0" role="region" aria-label="${t('Przykładowa strona', 'Sample page')}"><div class="zs${+p.id.slice(1) % 2 ? '' : ' zs--b'}">
          <div class="zs-nav"><b>${t('Twoja marka', 'Your brand')}</b><span></span><em>${t('Kontakt', 'Contact')}</em></div>
          <div class="zs-hero"><div><strong>${t('Nagłówek Twojej strony', 'Your page headline')}</strong><u></u><u></u><em>${t('Przycisk', 'Button')}</em></div><i></i></div>
          <div class="zs-siatka">${kafle}</div>
          <div class="zs-pas"><strong>${t('Wezwanie do kontaktu', 'Call to action')}</strong><em>${t('Napisz', 'Write')}</em></div>
          <div class="zs-stopka"><b>${t('Twoja marka', 'Your brand')}</b><span></span></div>
        </div></div></div></div>`;
    }
    return `<div class="pr pr-grafiki"><div class="pr-g__monitor"><div>${SK.grafika(p.id, 1600, 900)}</div></div><div class="pr-g__tel"><div>${SK.grafika(p.id, 450, 900)}</div></div></div>`;
  }

  const scena = (p) => (tryb === 3 ? proba(p) : SK.rys(p, tryb).replace('xMidYMid slice', 'xMidYMid meet'));

  // ---------- rama panelu: pociągnięcie tuszu, rozbryzgi, okrągła pieczęć; motyw i kolor z kategorii ----------
  const KOLOR = { fonty: '#8f0f22', kursory: '#d4132b', ikony: '#6d3a8c', layouty: '#b3a9ab', grafiki: '#8f0f22' };
  const MOTYW = { ikony: 7, layouty: 8, grafiki: 1 };
  function godlo(p) {
    if (p.kat === 'fonty') return '<svg viewBox="0 0 48 48"><text x="24" y="35" text-anchor="middle" font-family="Deadsora Wydarty" font-size="30" fill="#ece4da">AA</text></svg>';
    if (p.kat === 'kursory') return `<svg viewBox="0 0 48 48"><path d="M${SK.KURSORY[0][0].split(' ').join('L')}Z" fill="#ece4da"/></svg>`;
    const [m, k] = SK.ikony[MOTYW[p.kat]];
    return `<svg viewBox="0 0 48 48"><path d="${m}" fill="#ece4da" fill-rule="evenodd"/><path d="${k}" fill="#d4132b"/></svg>`;
  }
  const svg = (kl, vb, co, par = 'none') => `<svg class="${kl}" viewBox="${vb}" preserveAspectRatio="${par}">${co}</svg>`;
  const ksz = (pts, f, moc = 3, krok = 14) => `<path d="${SK.wydarty(pts, moc, krok)}" fill="${f}"/>`;
  const plama = (x, y, r, f) => ksz(Array.from({ length: 11 }, (_, i) => { const rr = r * (i % 2 ? .62 : 1.12); return [x + rr * Math.cos(i * .571), y + rr * Math.sin(i * .571)]; }), f, r * .12, 6);
  function ozdoby(p) {
    SK.siej('rama2' + p.kat);
    const c = KOLOR[p.kat];
    const zacieki = (x) => [0, 1, 2].map((i) => { const xx = x + i * 11, d = 70 + ((i * 83) % 150); return ksz([[xx, 30], [xx + 5, 30], [xx + 4, d], [xx + 1, d]], c, 1.2, 12) + `<circle cx="${xx + 2.5}" cy="${d + 3}" r="4.5" fill="${c}"/>`; }).join('');
    return svg('o-gora', '0 0 800 46', ksz([[0, 24], [180, 8], [520, 20], [800, 6], [790, 30], [500, 40], [210, 30], [6, 40]], c, 5, 12))
      + svg('o-rozbryzg o-rozbryzg--l', '0 0 90 240', plama(40, 38, 30, c) + plama(78, 14, 7, c) + plama(14, 92, 6, c) + zacieki(12), 'xMinYMin meet')
      + svg('o-rozbryzg o-rozbryzg--p', '0 0 90 240', plama(52, 34, 26, c) + plama(18, 20, 5, c) + zacieki(48), 'xMaxYMin meet')
      + `<div class="o-pieczec"><span class="o-godlo">${godlo(p)}</span></div>`;
  }

  const widok = (p) => {
    const i = widoczne.indexOf(p);
    return `<article class="p" data-id="${p.id}">
      <div class="p__ozdoby" aria-hidden="true">${ozdoby(p)}</div>
      <div class="p__nawigacja"><button type="button" data-krok="-1"${i <= 0 ? ' disabled' : ''}>${t('← Poprzednia', '← Previous')}</button><span>${i < 0 ? '' : `${i + 1} ${t('z', 'of')} ${widoczne.length}`}</span><button type="button" data-krok="1"${i < 0 || i >= widoczne.length - 1 ? ' disabled' : ''}>${t('Następna →', 'Next →')}</button>${waski.matches ? `<button type="button" class="p__zamknij" data-zamknij>${t('Zamknij', 'Close')}</button>` : ''}</div>
      <div class="p__scena" style="background:${SK.TONY[p.ton][0]}">${scena(p)}</div>
      <div class="p__tryby" role="group" aria-label="${t('Widok podglądu', 'Preview view')}">${TRYBY.map((n, t) => `<button type="button" data-tryb="${t}" aria-pressed="${t === tryb}">${n}</button>`).join('')}</div>
      <div class="p__glowa"><h2 class="wyd p__h">${p.nazwa}</h2>${p.gotowa ? '' : `<span class="pieczatka">${t('zaślepka', 'placeholder')}</span>`}</div>
      <p class="p__zaw">${t('W paczce', 'Inside')}: ${p.paczka.join(' · ')}</p>
      <p class="p__formaty"><span class="sr">${t('Formaty', 'Formats')}: </span>${p.formaty.map((x) => `<span class="p__f">${x}</span>`).join('')}<small>${p.jak || t('Licencja: zasady pojawią się przed startem sprzedaży.', 'License: terms will appear before sales start.')}</small></p>
      <div class="p__kup">${p.pobierz ? `<a class="btn" href="${p.pobierz}" download>${t('Pobierz za darmo', 'Free download')} · ZIP ${p.waga}</a>` : `<a class="btn" href="${PL ? '/pl' : ''}/kontakt/">${t('Napisz o tę paczkę', 'Ask about this pack')}</a><button class="p__nie" type="button" disabled>${t('Kup · wkrótce', 'Buy · soon')}</button>`}</div>
    </article>`;
  };

  function pokazProdukt(nowy) {
    lista.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-current', b.dataset.p === wybrany));
    const p = znajdz(wybrany);
    if (waski.matches) {
      stol.innerHTML = '';
      if (!p) { if (okno.open) okno.close(); return; }
      okno.innerHTML = widok(p); if (!okno.open) okno.showModal();
    } else {
      if (okno.open) okno.close();
      okno.innerHTML = '';
      stol.innerHTML = p ? widok(p) : '';
    }
    if (nowy && p) (waski.matches ? okno : stol).querySelector('.p__scena').classList.add('p__scena--nowa');
  }
  const kafel = (p) => `<li><button type="button" class="c-poz" data-p="${p.id}"${p.kat === 'kursory' ? ` style='cursor:${url(p, KUR[0])}'` : ''}><span class="c-poz__obraz">${SK.rys(p)}${p.gotowa ? '' : `<span class="pieczatka" aria-hidden="true">${t('zaślepka', 'placeholder')}</span>`}</span><span class="c-poz__nazwa">${p.nazwa}</span>${p.gotowa ? '' : `<span class="sr">, ${t('zaślepka', 'placeholder')}</span>`}</button></li>`;

  function pokaz() {
    const slowo = bezOgonkow(szukaj.value.trim());
    const pasuje = SK.PRODUKTY.filter((p) => (!ton.value || p.ton === ton.value) && (!slowo || bezOgonkow(`${p.nazwa} ${p.kat} ${KAT.find((k) => k[0] === p.kat)[1]} ${p.formaty.join(' ')}`).includes(slowo)));
    document.querySelectorAll('[data-kat]').forEach((b) => { b.querySelector('sup').textContent = pasuje.filter((p) => b.dataset.kat === 'wszystko' || p.kat === b.dataset.kat).length; });
    const grupy = SK.KAT.slice(1).filter(([id]) => kat === 'wszystko' || id === kat).map(([id, n]) => [n, pasuje.filter((p) => p.kat === id)]).filter((g) => g[1].length);
    widoczne = grupy.flatMap((g) => g[1]);
    licznik.textContent = `${t('Paczek', 'Packs')}: ${widoczne.length}`;
    lista.classList.toggle('c-lista--gesta', widoczne.length > 12);
    lista.innerHTML = widoczne.length
      ? grupy.map(([n, ps]) => `<section aria-label="${n}"><h2 class="wyd c-dzial">${n} <small>${ps.length}</small></h2><ul>${ps.map(kafel).join('')}</ul></section>`).join('')
      : `<div class="c-pusto"><p>${t('Nic nie pasuje do tego szukania.', 'Nothing matches this search.')}</p><button type="button" class="pr__przel" data-czysc>${t('Wyczyść filtry', 'Clear filters')}</button></div>`;
    if (!waski.matches && widoczne.length && !widoczne.some((p) => p.id === wybrany)) wybrany = widoczne[0].id;
    pokazProdukt();
  }
  function wybierz(id) {
    wybrany = id;
    history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
    pokazProdukt(true);
  }

  SK.filtry(q('.filtry'), (k) => { kat = k; if (waski.matches) wybrany = ''; pokaz(); if (scrollY > 0) scrollTo(0, 0); });
  document.querySelectorAll('[data-kat]').forEach((b) => b.insertAdjacentHTML('beforeend', '<sup></sup>'));
  szukaj.addEventListener('input', pokaz);
  ton.addEventListener('change', pokaz);

  lista.addEventListener('click', (e) => {
    if (e.target.closest('[data-czysc]')) { szukaj.value = ''; ton.value = ''; q('[data-kat="wszystko"]').click(); return; }
    const b = e.target.closest('.c-poz');
    if (b) wybierz(b.dataset.p);
  });
  // strzałki: lewo i prawo o jedną, góra i dół o rząd siatki
  lista.addEventListener('keydown', (e) => {
    const b = e.target.closest('.c-poz');
    if (!b || !e.key.startsWith('Arrow')) return;
    const w = [...lista.querySelectorAll('.c-poz')], kol = getComputedStyle(b.closest('ul')).gridTemplateColumns.split(' ').length;
    const cel = w[w.indexOf(b) + { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -kol, ArrowDown: kol }[e.key]];
    if (!cel) return;
    e.preventDefault(); cel.focus();
    if (!waski.matches) wybierz(cel.dataset.p);
  });

  function klik(e) {
    if (e.target.closest('[data-zamknij]')) { okno.close(); return; }
    const a = e.target.closest('.p');
    if (!a) return;
    const p = znajdz(a.dataset.id), t = e.target.closest('[data-tryb]'), k = e.target.closest('[data-krok]'), s = e.target.closest('[data-szer]'), z = e.target.closest('[data-przel]');
    if (t) { tryb = +t.dataset.tryb; a.querySelector('.p__scena').innerHTML = scena(p); a.querySelectorAll('[data-tryb]').forEach((x) => x.setAttribute('aria-pressed', x === t)); }
    else if (k) {
      const cel = widoczne[widoczne.indexOf(p) + +k.dataset.krok];
      if (!cel) return;
      wybierz(cel.id);
      const gdzie = waski.matches ? okno : stol, n = gdzie.querySelector(`[data-krok="${k.dataset.krok}"]`);
      (n.disabled ? gdzie.querySelector('[data-krok]:enabled') : n)?.focus({ preventScroll: true });
    } else if (s) { s.closest('.pr').style.setProperty('--szer', s.dataset.szer + '%'); s.parentElement.querySelectorAll('[data-szer]').forEach((x) => x.setAttribute('aria-pressed', x === s)); }
    else if (z) { const on = z.getAttribute('aria-pressed') !== 'true'; z.setAttribute('aria-pressed', on); z.closest('.pr').classList.toggle(`pr--${z.dataset.przel}`, on); }
  }
  // legenda pulpitu: mysz, klawiatura i dotyk
  function legenda(e) {
    const el = e.target.closest?.('.pr-pulpit [data-k]');
    if (el) el.closest('.pr-pulpit').querySelectorAll('[data-leg]').forEach((x) => x.classList.toggle('to', x.dataset.leg === el.dataset.k));
  }
  for (const c of [stol, okno]) {
    c.addEventListener('click', klik);
    ['pointerover', 'focusin', 'pointerdown'].forEach((n) => c.addEventListener(n, legenda));
    c.addEventListener('input', (e) => { if (e.target.matches('[data-pisz]')) e.target.closest('.pr').querySelector('.pr-f__wynik').textContent = e.target.value || ' '; const s = e.target.dataset.ster; if (s) e.target.closest('.pr').style.setProperty(s, e.target.value + e.target.dataset.jedn); });
  }
  okno.addEventListener('close', () => {
    if (!waski.matches || !wybrany) return;
    const id = wybrany; wybrany = '';
    history.replaceState(null, '', location.pathname + location.search);
    okno.innerHTML = '';
    lista.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-current', false));
    lista.querySelector(`[data-p="${id}"]`)?.focus();
  });
  addEventListener('hashchange', () => { const id = zHasha(); if (id) wybierz(id); });
  waski.addEventListener('change', () => { if (!waski.matches && !wybrany) wybrany = widoczne[0]?.id || ''; if (waski.matches) wybrany = ''; pokazProdukt(); });

  pokaz();
})();
