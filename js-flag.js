/* Flaga „JS działa” ustawiana w <head>, zanim przeglądarka narysuje stronę: CSS ukrywa sekcje .reveal tylko pod html.js,
   więc bez JS (albo przy błędzie app.js) treść zostaje widoczna. Osobny plik, bo CSP nie wpuszcza skryptów wpisanych w HTML.
   24.11: strona ma prawdziwe podstrony. Stare adresy z kotwicą (cybersora.pl/#oferta, #contact…) przenoszą tu na nowe,
   zanim cokolwiek się narysuje (od 06.12 polskie strony są pod /pl/), żeby linki z postów i wizytówek dalej działały. */
document.documentElement.classList.add('js');
(function () {
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  var stare = {
    oferta: '/pl/oferta/', marketplace: '/pl/oferta/', cennik: '/pl/oferta/#cennik',
    products: '/pl/projekty/', rnd: '/pl/projekty/', zrobilismy: '/pl/projekty/#salondesk', meshuga: '/pl/projekty/#meshuga', somi: '/pl/projekty/#meshuga',
    onas: '/pl/o-mnie/', contact: '/pl/kontakt/', polityka: '/pl/polityka/', soraos: '/pl/soraos/'
  };
  var cel = stare[location.hash.slice(1).split(/[?&]/)[0]];
  if (cel) location.replace(cel);
})();
