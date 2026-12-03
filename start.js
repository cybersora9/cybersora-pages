/* start.js — strona główna: odsłanianie wydartą krawędzią i ikon (raz), głębia warstw w hero (mysz i przewijanie).
   Bez bibliotek i bez pętli: klatka rysuje się tylko po ruchu, a hero poza ekranem nic nie liczy. */
(() => {
  'use strict';
  const el = [...document.querySelectorAll('[data-odsl],[data-odsl-ik]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { el.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((w) => w.forEach((x) => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  el.forEach((e) => io.observe(e));

  const hero = document.querySelector('[data-hero]'), s = hero && hero.querySelector('.h__sztuka');
  if (!s) return;
  let mx = 0, my = 0, czeka = false, widac = true;
  const rysuj = () => {
    czeka = false;
    s.style.setProperty('--mx', mx.toFixed(3));
    s.style.setProperty('--my', my.toFixed(3));
    s.style.setProperty('--sy', Math.min(1, scrollY / innerHeight).toFixed(3));
  };
  const prosba = () => { if (!czeka && widac) { czeka = true; requestAnimationFrame(rysuj); } };
  new IntersectionObserver((w) => { widac = w[0].isIntersecting; prosba(); }).observe(hero);
  addEventListener('scroll', prosba, { passive: true });
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; prosba();
  }, { passive: true });
})();
