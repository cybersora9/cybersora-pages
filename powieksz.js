/* powieksz.js — powiększanie prac: <a data-pow="podpis" href="duży obraz">. Bez bibliotek; bez JS link otwiera obraz.
   Okno <dialog> (style .gal-ok w styl.css): strzałki, Esc, klik w tło; po zamknięciu fokus wraca na pracę. */
(() => {
  'use strict';
  const prace = [...document.querySelectorAll('a[data-pow]')];
  if (!prace.length || typeof HTMLDialogElement !== 'function') return;
  const zrob = (tag, kl, txt) => { const x = document.createElement(tag); if (kl) x.className = kl; if (txt) x.textContent = txt; return x; };
  let ok, obraz, opis, licz, zamknij, nr = 0;
  const pokaz = (i) => {
    nr = (i + prace.length) % prace.length;
    const a = prace[nr];
    obraz.src = a.href; obraz.alt = a.querySelector('img').alt; opis.textContent = a.dataset.pow;
    licz.textContent = (nr + 1) + ' / ' + prace.length;
  };
  const guzik = (znak, etyk, fn) => { const b = zrob('button', null, znak); b.type = 'button'; b.setAttribute('aria-label', etyk); b.addEventListener('click', fn); return b; };
  const T = document.documentElement.lang === 'pl' ? { poprz: 'Poprzednia praca', nast: 'Następna praca', podglad: 'Podgląd pracy', zamknij: 'Zamknij podgląd' } : { poprz: 'Previous piece', nast: 'Next piece', podglad: 'Piece preview', zamknij: 'Close preview' };
  const strzalki = () => [guzik('‹', T.poprz, () => pokaz(nr - 1)), guzik('›', T.nast, () => pokaz(nr + 1))];
  const zbuduj = () => {
    ok = zrob('dialog', 'gal-ok'); ok.setAttribute('aria-label', T.podglad);
    licz = zrob('span', 'gal-ok__licz'); zamknij = guzik('×', T.zamknij, () => ok.close());
    const gora = zrob('div', 'gal-ok__gora'); gora.append(licz, zamknij);
    obraz = zrob('img'); obraz.decoding = 'async';
    const [l, p] = strzalki();
    const scena = zrob('div', 'gal-ok__scena'); scena.append(l, obraz, p);
    opis = zrob('p', 'gal-ok__opis'); opis.setAttribute('aria-live', 'polite');
    const dol = zrob('div', 'gal-ok__dol'); dol.append(...strzalki());
    ok.append(gora, scena, opis, dol); document.body.appendChild(ok);
    ok.addEventListener('close', () => { document.documentElement.classList.remove('okno-otwarte'); prace[nr].focus(); });
    ok.addEventListener('click', (e) => { if (!e.target.closest('button, img')) ok.close(); });
    ok.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); pokaz(nr - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); pokaz(nr + 1); }
    });
  };
  prace.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (!ok) zbuduj();
    pokaz(i); document.documentElement.classList.add('okno-otwarte'); ok.showModal(); zamknij.focus();
  }));
})();
