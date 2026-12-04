// Projekty: ozdoby wchodzą raz, gdy się do nich przewinie. Bez JS i przy reduced motion stoją od razu.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('pj-ruch');
  const io = new IntersectionObserver((wpisy) => wpisy.forEach((w) => {
    if (w.isIntersecting) { w.target.classList.add('pj-widac'); io.unobserve(w.target); }
  }), { threshold: 0.35 });
  document.querySelectorAll('.pj-oz').forEach((o) => io.observe(o));
})();
