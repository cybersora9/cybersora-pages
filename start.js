/* start.js — strona główna: bez animacji. Wszystkie elementy z data-odsl / data-odsl-ik są od razu na miejscu,
   hero stoi nieruchomo (bez paralaksy myszy i przewijania; zmienne --mx/--my/--sy zostają na 0). */
(() => {
  'use strict';
  document.querySelectorAll('[data-odsl],[data-odsl-ik]').forEach((e) => e.classList.add('in'));
})();
