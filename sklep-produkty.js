// Jedyne miejsce z listą paczek: nowa paczka = jeden wiersz (i później pliki podglądów).
// [id, kategoria, nazwa, ton] · kategoria: kursory|fonty|ikony|layouty|grafiki · ton: krew|wegiel|kosc|fiolet
// Prawdziwa paczka ma piąte pole: gotowa = katalog podglądów w assety/sklep/, hot = punkty kliknięcia k0–k5.png,
// paczka i formaty = zawartość. Bez piątego pola to zaślepka. Plików na sprzedaż NIE wolno dodawać do repo.
// pobierz = adres zipa paczki DARMOWEJ (tylko takie mogą leżeć w repo).
window.SK_PRODUKTY = [
  ['k1', 'kursory', 'Tusz', 'krew', {
    gotowa: 'tusz', pobierz: '/assety/sklep/tusz/cybersora-kursory-tusz.zip', waga: '1,3 MB', hot: [[3, 2], [13, 2], [16, 16], [16, 16], [16, 16], [16, 16]],
    paczka: ['17 kursorów Windows', 'dwa kolory: kość i karmazyn', 'dwa animowane', 'rozmiary od 32 do 128 px', 'instalator INF i instrukcja po polsku'],
    formaty: ['CUR', 'ANI', 'INF'], jak: 'Za darmo, prywatnie i w pracy, bez odsprzedaży. Instalacja: rozpakuj zip i zainstaluj plik Instaluj.inf prawym przyciskiem.',
  }],
  ['f1', 'fonty', 'Deadsora Wydarty', 'wegiel', {
    gotowa: 'deadsora', pobierz: '/assety/sklep/deadsora/cybersora-font-deadsora-wydarty.zip', waga: '18 KB',
    paczka: ['font nagłówkowy z karmazynowymi akcentami', 'wielkie litery, cyfry i polskie znaki', 'znaki 死空', 'plik na komputer i na stronę', 'instrukcja po polsku'],
    formaty: ['TTF', 'WOFF2'], jak: 'Za darmo, także w pracach komercyjnych, bez sprzedaży pliku. Instalacja: rozpakuj zip i zainstaluj plik TTF prawym przyciskiem.',
  }],
  ['k2', 'kursory', 'Kursory drugie', 'kosc'],
  ['i1', 'ikony', 'Ikony pierwsze', 'wegiel'],
  ['i2', 'ikony', 'Ikony drugie', 'fiolet'],
  ['l1', 'layouty', 'Layout pierwszy', 'kosc'],
  ['l2', 'layouty', 'Layout drugi', 'wegiel'],
  ['g1', 'grafiki', 'Grafiki pierwsze', 'fiolet'],
  ['g2', 'grafiki', 'Grafiki drugie', 'krew'],
];
