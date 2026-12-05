/* pasek.js — „żywy tusz” w pasku (tylko body.kolaz): kolaż w lukach logo|menu i menu|przycisk
   (plamy, skrawki, raster, drut, 死空), suchy pędzel pod menu, karmazynowa smuga pod paskiem.
   Ruch to wyłącznie animacje CSS na transform: kolaż płynie sam, także przy przewijaniu,
   i nie reaguje na mysz ani dotyk (decyzja 03.12). Rusza za kursorem tylko pędzel w menu. Ozdoba: aria-hidden i pointer-events:none. Bez JS pasek działa jak zwykły.
   Ziarna losowe są stałe: kształty na każdej podstronie wychodzą te same. */
(() => {
  'use strict';
  const nav = document.getElementById('nav');
  if (!nav || !document.body.classList.contains('kolaz')) return;
  const bar = nav.querySelector('.nav__bar'), linki = nav.querySelector('.nav__links');
  const logo = nav.querySelector('.nav__brand'), bok = nav.querySelector('.nav__side');
  const telefon = matchMedia('(max-width:820px)');
  const malo = matchMedia('(prefers-reduced-motion: reduce)');

  const NS = 'http://www.w3.org/2000/svg';
  const KARM = '#d4132b', KREW = '#8f0f22', FIOL = '#6d3a8c', KOSC = '#ece4da', TUSZ = '#141013';
  const los = (z) => () => { z |= 0; z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const f1 = (n) => n.toFixed(1);
  const E = (n, a) => { const x = document.createElementNS(NS, n); for (const k in a) x.setAttribute(k, a[k]); return x; };
  const H = (kl, rodzic) => { const d = document.createElement('div'); d.className = kl; if (rodzic) rodzic.appendChild(d); return d; };
  const warstwa = (kl) => { const d = H(kl, nav); d.setAttribute('aria-hidden', 'true'); return d; };

  /* ---------- kształty ---------- */
  function kleks(R, r, kolce) {                     // nieregularna plama z jęzorami
    const n = 26, p = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + (R() - .5) * .12;
      let d = r * (.72 + R() * .38);
      if (R() < kolce) { d = r * (1.35 + R() * .75); p.push([a - .09, r * .78], [a, d], [a + .09, r * .76]); continue; }
      p.push([a, d]);
    }
    const xy = p.map(([a, d]) => [Math.cos(a) * d, Math.sin(a) * d]);
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let s = 'M' + mid(xy[xy.length - 1], xy[0]).map(f1);
    xy.forEach((pt, i) => { s += 'Q' + pt.map(f1) + ' ' + mid(pt, xy[(i + 1) % xy.length]).map(f1); });
    return s + 'Z';
  }
  function chlapniecie(R, r, kolor) {               // plama + odpryski i kropki
    const s = E('svg', { width: 1, height: 1 });
    s.appendChild(E('path', { d: kleks(R, r, .22), fill: kolor }));
    for (let i = 0; i < 13; i++) {
      const a = R() * 6.283, d = r * (1.35 + R() * 1.25), w = r * (.03 + R() * .12), x = f1(Math.cos(a) * d), y = f1(Math.sin(a) * d);
      s.appendChild(E('ellipse', { cx: x, cy: y, rx: f1(w * (1 + R() * 1.6)), ry: f1(w), fill: kolor, transform: `rotate(${f1(a * 57.3)} ${x} ${y})` }));
    }
    return s;
  }
  function skrawek(R, w, h, kolor, raster) {        // wydarty papier
    const p = [], brzegi = (x0, y0, x1, y1, n, j) => { for (let i = 0; i < n; i++) { const t = i / n; p.push([x0 + (x1 - x0) * t + (R() - .5) * j, y0 + (y1 - y0) * t + (R() - .5) * j]); } };
    brzegi(-w / 2, -h / 2, w / 2, -h / 2, 12, 4); brzegi(w / 2, -h / 2, w / 2, h / 2, 7, 7); brzegi(w / 2, h / 2, -w / 2, h / 2, 12, 4); brzegi(-w / 2, h / 2, -w / 2, -h / 2, 7, 7);
    const s = E('svg', { width: 1, height: 1 });
    s.appendChild(E('path', { d: 'M' + p.map((a) => a.map(f1)).join('L') + 'Z', fill: kolor }));
    if (raster) {                                   // raster: kropki coraz mniejsze ku jednej stronie
      let k = '';
      for (let y = -h / 2 + 5; y < h / 2 - 3; y += 5) for (let x = -w / 2 + 5; x < w / 2 - 3; x += 5) { const r = 2 * (1 - (x + w / 2) / w); if (r > .35) k += `M${f1(x + (y % 10 ? 2.5 : 0))} ${f1(y)}m${f1(-r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(r * 2)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-r * 2)} 0`; }
      s.appendChild(E('path', { d: k, fill: raster }));
    }
    return s;
  }
  function kanji(R) {
    const s = skrawek(R, 54, 34, KOSC);
    const t = E('text', { x: 0, y: 8, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: TUSZ, 'font-family': "'Yu Mincho','MS Mincho',serif" });
    t.textContent = '死空'; s.appendChild(t); return s;
  }
  function drut(R, w) {
    const s = E('svg', { width: w, height: 40, viewBox: `0 -20 ${w} 40` });
    const pasmo = (f) => { let d = 'M0 0'; for (let x = 0; x <= w; x += 4) d += `L${x} ${f1(Math.sin(x / 11 + f) * 2.4 + Math.sin(x / 90) * 3)}`; return d; };
    [0, Math.PI].forEach((f) => s.appendChild(E('path', { d: pasmo(f), fill: 'none', stroke: '#b3a9ab', 'stroke-width': 1.2 })));
    let kolce = '';
    for (let x = 20; x < w - 10; x += 34 + R() * 12) {
      const y = Math.sin(x / 90) * 3;
      kolce += `M${f1(x - 6)} ${f1(y - 8)}L${f1(x + 5)} ${f1(y + 7)}M${f1(x + 6)} ${f1(y - 7)}L${f1(x - 4)} ${f1(y + 8)}M${f1(x - 2)} ${f1(y - 4)}q6 3 0 8`;
    }
    s.appendChild(E('path', { d: kolce, stroke: KOSC, 'stroke-width': 1.3, fill: 'none' }));
    return s;
  }
  function pedzel(R) {                              // suchy pędzel: osobne włosie z przerwami
    const s = E('svg', { viewBox: '0 0 100 16', preserveAspectRatio: 'none', focusable: 'false' });
    s.appendChild(E('path', { d: 'M2 8C10 4.5 30 5 52 5.5S84 5 93 6.5L89 9.5C70 11 45 10.5 22 11S6 11 2 8Z', fill: KOSC, opacity: .95 }));
    for (let i = 0; i < 19; i++) {
      const y = 1.5 + i * .72 + R() * .6, x0 = -5 + R() * 13, x1 = 76 + R() * 31, g = .25 + R() * .85, k = (R() - .5) * 2.4;
      const p = E('path', { d: `M${f1(x0)} ${f1(y + R())}Q50 ${f1(y + k)} ${f1(x1)} ${f1(y - 1 + R())}`, fill: 'none', stroke: i % 7 === 3 ? KARM : KOSC, 'stroke-width': f1(g), 'stroke-linecap': 'round' });
      if (i < 4 || i > 14) p.setAttribute('stroke-dasharray', `${f1(18 + R() * 30)} ${f1(1 + R() * 4)} ${f1(5 + R() * 12)} ${f1(1 + R() * 3)}`);
      s.appendChild(p);
    }
    return s;
  }

  /* ---------- dolna krawędź: postrzępiony brzeg z karmazynową smugą ---------- */
  {
    const W = 1920, R = los(107);
    const rwij = (a, b, gora, min) => { let d = `M0 ${gora}H${W}`; for (let x = W; x >= 0; x -= 7 + R() * 14) d += `L${f1(x)} ${f1(Math.max(min, a + R() * b + Math.sin(x / 130) * 2))}`; return d + 'L0 4Z'; };
    [[20, rwij(4, 9, 1, 4), KARM], [18, rwij(2, 7, 0, 3), '#0e0d11']].forEach(([h, d, kolor]) => {
      const s = E('svg', { class: 'tusz-brzeg', viewBox: `0 0 ${W} ${h}`, preserveAspectRatio: 'xMidYMin slice', height: h, 'aria-hidden': 'true', focusable: 'false' });
      s.appendChild(E('path', { d, fill: kolor })); nav.appendChild(s);
    });
  }

  const fx = warstwa('tusz-fx');

  /* ---------- pędzel pod aktywną zakładką, przechodzi pod kursor i fokus ---------- */
  const wlosie = document.createElement('span');
  wlosie.className = 'tusz-pedzel'; wlosie.setAttribute('aria-hidden', 'true');
  wlosie.appendChild(pedzel(los(7)));
  linki.appendChild(wlosie);
  nav.classList.add('ma-pedzel');
  let nad = null;
  function ustawPedzel() {
    const cel = nad || linki.querySelector('[aria-current]');
    if (!cel || !cel.offsetWidth || cel.classList.contains('nav__sklep')) { wlosie.classList.remove('jest'); return; }   // Sklep ma własną metkę
    const skad = !wlosie.classList.contains('jest');
    if (skad) wlosie.style.transition = 'none';         // pierwsze pokazanie: od razu na miejscu, bez wjazdu z boku
    wlosie.style.transform = telefon.matches
      ? `translate(${cel.offsetLeft}px,${cel.offsetTop + cel.offsetHeight - 14}px) scaleX(${(Math.min(cel.offsetWidth, 150) / 100).toFixed(3)})`
      : `translateX(${cel.offsetLeft + 3}px) scaleX(${((cel.offsetWidth - 6) / 100).toFixed(3)})`;
    if (skad) { void wlosie.offsetWidth; wlosie.style.transition = ''; }
    wlosie.classList.add('jest');
  }
  const wez = (e) => { const l = e.target.closest('.nav__link'); if (l) { nad = l; ustawPedzel(); } };
  const oddaj = () => { nad = null; ustawPedzel(); };
  linki.addEventListener('pointerover', wez);
  linki.addEventListener('focusin', wez);
  linki.addEventListener('pointerleave', oddaj);
  linki.addEventListener('focusout', (e) => { if (!linki.contains(e.relatedTarget)) oddaj(); });
  new MutationObserver(() => { nad = null; ustawPedzel(); }).observe(nav, { attributes: true, attributeFilter: ['class'] });

  /* ---------- kolaż w lukach ---------- */
  function element(luka, R, svg, x, y, tx, ty, r0, r1, w) {
    const el = H('tusz-el', luka), dx = H('tusz-dx', el), dy = H('tusz-dy', dx), ob = H('tusz-ob', dy);
    const wolniej = telefon.matches ? 1.5 : 1;
    const v = { '--x0': f1(x * w - tx) + 'px', '--x1': f1(x * w + tx) + 'px', '--y0': (y - ty) + 'px', '--y1': (y + ty) + 'px', '--tx': (11 + R() * 9) * wolniej, '--ty': (6 + R() * 5) * wolniej, '--to': (7 + R() * 8) * wolniej, '--r0': r0 + 'deg', '--r1': r1 + 'deg', '--op': f1(3 + R() * 20) };
    for (const n in v) el.style.setProperty(n, v[n]);
    ob.appendChild(svg);
  }
  function kolaz(luka, w, k, R) {
    const dodaj = (svg, x, y, tx, ty, r0, r1) => element(luka, R, svg, x, y, tx, ty, r0, r1, w);
    if (telefon.matches) {                          // telefon: dwie plamy i jeden skrawek obok logo
      dodaj(chlapniecie(R, 17, KARM), .3, 34, 16, 5, -40, 30);
      dodaj(chlapniecie(R, 10, FIOL), .76, 28, 14, 6, 30, -50);
      dodaj(kanji(R), .5, 33, 8, 4, -9, 5);
      return;
    }
    if (w < 150) {                                  // wąska luka: same plamy, skrawek by się uciął
      dodaj(chlapniecie(R, 13, KARM), .35, 33, 10, 5, -40, 30);
      dodaj(chlapniecie(R, 8, FIOL), .72, 27, 10, 6, 30, -50);
      return;
    }
    dodaj(chlapniecie(R, 19, KARM), k ? .72 : .24, 34, 22, 6, -40, 30);
    dodaj(chlapniecie(R, 12, FIOL), k ? .24 : .76, 28, 28, 8, 30, -50);
    if (k) dodaj(skrawek(R, Math.min(w * .42, 96), 30, KOSC, TUSZ), .62, 31, 10, 3, 5, -9);
    else dodaj(skrawek(R, Math.min(w * .36, 80), 34, KREW, KOSC), .58, 33, 8, 4, -10, 4);
    const d = drut(R, Math.ceil(w + 80)); d.style.left = (-(w + 80) / 2) + 'px'; d.style.top = '-20px';
    dodaj(d, .5, k ? 45 : 21, 26, 2, k ? 3 : -2.5, k ? -1 : 1.5);
    dodaj(k ? skrawek(R, 34, 20, FIOL) : kanji(R), k ? .3 : .34, k ? 27 : 38, 16, 5, k ? -13 : 11, k ? 2 : -3);
  }
  /* luki mierzone po treści: po fontach i przy każdej zmianie szerokości; nigdy pod napisami */
  function zbuduj() {
    fx.textContent = '';
    /* faza animacji liczona od zegara: po przejściu na podstronę plamy płyną dalej, nie od początku */
    fx.style.setProperty('--czas', malo.matches ? '0s' : (Date.now() % 36e5) / 1000 + 's');
    const b = nav.getBoundingClientRect(), l = logo.getBoundingClientRect(), p = bok.getBoundingClientRect();
    let luki;
    if (telefon.matches) luki = [[l.right + 12, p.left - 12]];
    else { const m = linki.getBoundingClientRect(); luki = [[l.right + 16, m.left - 14], [m.right + 14, p.left - 16]]; }
    luki.forEach(([a, z], k) => {
      let w = z - a;
      if (w < 56) return;                           // 821–960 px: za ciasno, zostają pędzel i smuga
      if (telefon.matches) w = Math.min(w, 170);
      const luka = H('tusz-luka', fx); luka.style.left = Math.round(a - b.left) + 'px'; luka.style.width = Math.round(w) + 'px';
      kolaz(luka, w, k, los(181 + k));
    });
    ustawPedzel();
  }

  /* ---------- pauza przy ukrytej karcie; przebudowa po fontach i zmianie szerokości ---------- */
  const pauza = () => nav.toggleAttribute('data-stop', document.hidden);
  document.addEventListener('visibilitychange', pauza);
  pauza();
  let t = 0, miary = '';
  const zmierz = () => [bar, logo, linki, bok].map((x) => (x === linki && telefon.matches ? 0 : x.offsetWidth)).join();
  const sprawdz = () => { const m = zmierz(); if (m !== miary) { miary = m; zbuduj(); } else ustawPedzel(); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    sprawdz();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(sprawdz, 100); });
    [bar, logo, linki, bok].forEach((x) => ro.observe(x));
  });
  malo.addEventListener?.('change', () => { miary = ''; sprawdz(); });
})();
