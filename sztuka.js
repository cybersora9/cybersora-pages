/* sztuka.js: cięcie przez stronę Sztuki (rozdarty papier + ostrze), statyczne, tylko ozdoba.
   Rysunek w układzie: x od środka, y od 0 do L; na telefonie ta sama rzecz obrócona. */
(() => {
  'use strict';
  const KAR = '#d4132b', KREW = '#8f0f22', KOSC = '#ece4da', CZERN = '#050406', FIO = '#6d3a8c', FIO2 = '#3f1f55';
  let z = 1;
  const siew = (s) => { z = [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1; };
  const los = (a = 0, b = 1) => a + ((z = (z * 16807) % 2147483647) / 2147483647) * (b - a);
  const n = (v) => +v.toFixed(1);
  const poly = (p) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';
  const sciezka = (d, fill, par = '') => `<path d="${d}" fill="${fill}" ${par}/>`;
  const kropla = (x, y, r) => poly(Array.from({ length: 9 }, (_, i) => { const k = r * los(.75, 1.2), t = i / 9 * 6.283; return [x + k * Math.cos(t), y + k * Math.sin(t)]; }));

  // linia cięcia: skos + powolne falowanie
  const os = (L, skos) => { const f = los(0, 6), g = los(0, 6); return (y) => skos * (1 - 2 * y / L) + 7 * Math.sin(y / 97 + f) + 4 * Math.sin(y / 37 + g); };
  // wydarty brzeg wzdłuż osi: gruby rytm + drobne włókna
  function brzeg(L, cx, od, gruby, drobny) {
    const p = [];
    let a = los(-gruby, gruby), b = los(-gruby, gruby), t = 0, dl = los(30, 70);
    for (let y = -30; y <= L + 30; y += los(3, 7)) {
      while (y > t + dl) { t += dl; dl = los(24, 75); a = b; b = los(-gruby, gruby); }
      const k = Math.max(0, (y - t) / dl);
      p.push([cx(y) + od + a + (b - a) * k + los(-drobny, drobny), y]);
    }
    return p;
  }
  const wstega = (l, p) => poly([...l, ...p.slice().reverse()]);
  const przesun = (p, dx, dy = 0) => p.map(([x, y]) => [x + dx, y + dy]);
  function raster(cx, cy, R, krok, rmax, fill) {
    let s = '';
    for (let y = -R, w = 0; y <= R; y += krok * .866, w++) for (let x = -R + (w % 2) * krok / 2; x <= R; x += krok) {
      const k = 1 - Math.hypot(x, y) / R;
      if (k > .08) s += `<circle cx="${n(cx + x)}" cy="${n(cy + y)}" r="${n(rmax * Math.min(1, k * 1.25))}"/>`;
    }
    return `<g fill="${fill}">${s}</g>`;
  }
  // suchy pędzel wzdłuż osi, od y0 do y1
  function pedzel(cx, od, y0, y1, szer, kolor, wlosy = 22) {
    let s = '';
    for (let i = 0; i < wlosy; i++) {
      const o = (i / (wlosy - 1) - .5) * szer, a = y0 + los(0, (y1 - y0) * .16), b = y1 - los(0, (y1 - y0) * .3) * Math.abs(i / (wlosy - 1) - .5) * 2 - los(0, 30);
      let d = '';
      for (let j = 0; j <= 24; j++) { const y = a + (b - a) * j / 24; d += `${j ? 'L' : 'M'}${n(cx(y) + od + o * (.55 + .45 * Math.sin(3.14 * j / 24)) + los(-1.2, 1.2))} ${n(y)}`; }
      s += `<path d="${d}" stroke-width="${n(los(.8, szer / 9))}" opacity="${n(los(.6, 1))}"/>`;
    }
    return `<g fill="none" stroke="${kolor}" stroke-linecap="round">${s}</g>`;
  }

  // rozdarty papier przecięty ostrzem: wąska kość między fioletem i karmazynem, w środku ostra, prosta szczelina
  function ciecie(L) {
    siew('mieszane');
    const skos = Math.min(34, L * .07), cx = (y) => skos * (1 - 2 * y / L) + 2.5 * Math.sin(y / 83) + 1.5 * Math.sin(y / 31);
    const fl = brzeg(L, cx, -23, 6, 1.8), kp = brzeg(L, cx, 22, 6, 1.8);
    const kl = brzeg(L, cx, -12, 4, 1.9), kr = brzeg(L, cx, 11, 4, 1.9);
    const l = [], p = [];
    for (let y = -30; y <= L + 30; y += 9) {
      const t = Math.max(0, Math.min(1, y / L)), w = 1 + 4.2 * Math.pow(Math.sin(3.14159 * (t * .94 + .03)), .8);
      l.push([cx(y) - w, y]); p.push([cx(y) + w * .7, y]);
    }
    let s = pedzel(cx, 24, -30, L * .6, 16, KREW, 12) + pedzel(cx, -24, L * .46, L + 30, 13, FIO2, 10);
    s += sciezka(wstega(przesun(fl, -5, 4), przesun(kp, 7, 4)), '#000', 'opacity=".5"');
    s += sciezka(wstega(fl, l), FIO) + sciezka(wstega(p, kp), KAR);
    s += `<clipPath id="k${L}"><path d="${wstega(kl, kr)}"/></clipPath>` + sciezka(wstega(kl, kr), KOSC) + `<g clip-path="url(#k${L})">`;
    for (let y = 120; y < L; y += los(250, 340)) s += raster(cx(y) + los(-12, 12), y, los(28, 40), 5.6, 2.1, los() > .5 ? FIO : KREW);
    s += '</g>' + sciezka(wstega(l, p), CZERN) + sciezka(wstega(p, przesun(p, 1.8)), KAR);
    for (let i = 0; i < L / 20; i++) {
      const y = los(0, L), str = i % 3 ? 1 : -1, o = los() * los() * 34 + 27, r = Math.max(.7, los(.6, 3) * (1 - o / 90)), x = cx(y) + str * o;
      s += `<ellipse cx="${n(x)}" cy="${n(y - str * o * .4)}" rx="${n(r * los(1.4, 3))}" ry="${n(r)}" transform="rotate(${-str * 25} ${n(x)} ${n(y - str * o * .4)})" fill="${str > 0 ? KAR : '#8a4fb0'}"/>`;
    }
    for (const [t, dl] of [[.27, 62], [.73, 50]]) { const y = L * t, x = cx(y); s += sciezka(poly([[x - dl * .66, y + dl * .46], [x + 1, y - 4], [x + dl * .7, y - dl * .48], [x + 4, y + 3]]), KOSC) + sciezka(poly([[x - dl * .38, y + dl * .38], [x + 7, y + 5], [x + dl * .44, y - dl * .2], [x + 8, y + 10]]), KAR); }
    return s;
  }

  const pol = document.getElementById('pol');
  const pion = pol.querySelector('.ciecie'), poziom = pol.querySelector('.poziome');
  function rysuj() {
    if (pion.offsetHeight) {
      const H = pion.offsetHeight;
      // smuga u góry spina cięcie z karmazynową smugą pod paskiem
      siew('gora');
      let g = '';
      for (let i = 0; i < 14; i++) { const y = i * .8 + los(-1, 1), a = los(0, 40); g += `<path d="M${n(-34 + a)} ${n(y)}Q34 ${n(y + los(-2, 4))} ${n(104 - los(0, 48))} ${n(y + los(-1.5, 1.5))}" stroke-width="${n(los(.8, 2.2))}"/>`; }
      pion.innerHTML = `<svg viewBox="-85 0 170 ${H}" preserveAspectRatio="none">${ciecie(H)}<g fill="none" stroke="${KAR}" stroke-linecap="round">${g}</g></svg>`;
    }
    if (poziom.offsetHeight) {
      const W = poziom.offsetWidth;
      poziom.innerHTML = `<svg viewBox="0 0 ${W} 96"><g transform="translate(0 48) rotate(-90) scale(.8 1)">${ciecie(W)}</g></svg>`;
    }
  }
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(rysuj, 150); });
  rysuj();
})();
