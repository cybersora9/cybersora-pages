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

// Angielskie opisy (strona EN w /, PL w /pl/): te same id, nakładane w sklep.js.
window.SK_EN = {
  k1: {
    nazwa: 'Ink', waga: '1.3 MB', pobierz: '/assety/sklep/tusz/cybersora-cursors-ink.zip',
    paczka: ['17 Windows cursors', 'two colors: bone and crimson', 'two animated', 'sizes from 32 to 128 px', 'INF installer and instructions in English'],
    jak: 'Free for personal use and at work, no resale. To install: unzip, then right-click Install.inf and choose Install.',
  },
  f1: {
    nazwa: 'Deadsora Torn', waga: '18 KB', pobierz: '/assety/sklep/deadsora/cybersora-font-deadsora-torn.zip', widokEn: true,
    paczka: ['display font with crimson accents', 'capital letters, numerals and punctuation', '死空 characters', 'file for desktop and for the web', 'instructions in English'],
    jak: 'Free, commercial work included, no reselling the file. To install: unzip, then right-click the TTF file and choose Install. It appears in programs as “Deadsora Wydarty” (Polish for “torn”).',
  },
  k2: { nazwa: 'Cursor pack two' }, i1: { nazwa: 'Icon pack one' }, i2: { nazwa: 'Icon pack two' },
  l1: { nazwa: 'Layout one' }, l2: { nazwa: 'Layout two' }, g1: { nazwa: 'Graphics one' }, g2: { nazwa: 'Graphics two' },
};
