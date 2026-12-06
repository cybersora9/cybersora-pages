/* Przekierowanie ze starego adresu polskiej strony na jej nowy adres pod /pl/ z zachowaniem ?zapytania i #kotwicy
   (meta refresh gubi kotwicę, a CSP nie wpuszcza skryptów wpisanych w HTML). Cel = <link rel="canonical"> strony. */
(function () {
  var k = document.querySelector('link[rel="canonical"]');
  if (k) location.replace(k.getAttribute('href').replace(/^https?:\/\/[^/]+/, '') + location.search + location.hash);
})();
