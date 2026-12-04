# cybersora: „kolaż + precyzja”

Strona o Patryku Gwóździu i jego portfolio. Prace są bohaterem, interfejs jest spokojny.
Cel strony (wybrany 03.12): najpierw pisze **firma**. Główny przycisk: darmowy skan.

## Kolory
| Rola | Nazwa | Wartość |
|---|---|---|
| tło | tusz | #0b0a0d |
| dział deadsora | czerń | #050406 |
| papier, tekst na ciemnym | kość | #ece4da |
| akcja, akcent ikon | karmazyn | #d4132b |
| tekst akcentu na kości | krew | #8f0f22 |
| tylko kolaż, nigdy przyciski | fiolet | #6d3a8c |
| tekst drugorzędny | popiół | #b3a9ab |
| powierzchnia karty | węgiel | #16131a |

## Typografia
Sora (nagłówki 700–800, tekst 400) i Geist Mono (nadtytuły, podpisy, ceny). 死空 w Deadsorze, poza nią krojem systemowym.
H1 `clamp(3rem,7.6vw,6.4rem)`, H2 `clamp(1.9rem,4.6vw,3.4rem)`, manifest `clamp(1.9rem,5.2vw,4rem)`.

Deadsora Wydarty (`_zrodla/font.py`): logo napisowe, menu, nagłówki, manifest i nazwy kategorii, tylko od 20 px.
Krój ma same wersaliki i jedną grubość; długie teksty, ceny i formularz zostają w Sorze.

## Siatka i odstępy
Szerokość 1240 px, margines `clamp(16px,4vw,56px)`, sekcja `clamp(64px,10vw,128px)` w pionie.
Prace 4 kolumny (2 na telefonie), usługi 4 / 2 / 1. Karty bez zaokrągleń; zaokrąglone tylko przyciski.
Wydarty brzeg: wyłącznie hero, przejścia do sekcji z kości i odsłanianie.

## deadsora
Digital art, zakładka Sztuka (`/sztuka/`). „deadsora · 死空 · martwe niebo”. Ten sam system, więcej czerni i tuszu. Podpis: dead = martwy, sora (空) = niebo.

## Ikony
`node _zrodla/ikony.mjs` → `_zrodla/ikony-svg/*.svg` i fragmenty `{{>ik-nazwa}}`. Siatka 48 px, brzeg cięty,
kość (`currentColor`) + jeden akcent (`--akcent`). Bez cieni, gradientów i efektów.
Wyjątek (03.12): ikona Instagrama ma gradient w kolorach serwisu, żeby od razu było widać, co to.

## Efekty kategorii
`node _zrodla/efekty.mjs` → `assety/efekty/*.svg` (strona główna, „co robię”). Jasna karta (Google): ikona na wydartym
kafelku, karmazyn, raster, drut. Ciemne karty: ikona na plamie tuszu, motyw w prawym górnym rogu, jedna rodzina
karmazyn → wino → fiolet; akcent ikony na plamie #ff3550. Kształtów ikon efekty nie zmieniają. 死空 ma własne znaki w Deadsorze.

## Ruch (trzy animacje podpisowe)
1. Odsłanianie wydartą krawędzią (`data-odsl`), raz.
2. Warstwy hero: mysz i przewijanie, tylko `transform`.
3. Ikona wycina się z góry, akcent wskakuje (`data-odsl-ik`).
Do tego pasek „żywy tusz” (`pasek.js`): kolaż w lukach (plamy, skrawki, drut, 死空), suchy pędzel pod menu,
karmazynowa smuga pod paskiem. Kolaż płynie sam i nie reaguje na mysz ani dotyk; za kursorem idzie tylko pędzel.
Napisy zawsze nad warstwą ozdób.

Tylko transform, opacity, clip-path. reduced motion: wszystko stoi i jest widoczne. Bez JS: wszystko widoczne.

## Czego nie robimy
Neonu, siatki cyber, narożników HUD, ciężkiego glitcha. Nie przerabiamy prac ani tekstów na nich.

## Do potwierdzenia przed publikacją
Teksty z żółtą etykietą „robocze”, „Grafika” jako nowa usługa. Digital art od 150 zł potwierdzony 03.12.

## Podstrony (krok 4, 04.12)
Nagłówki, nazwy usług i tytuły kafli w Deadsorze (reguły na końcu `kolaz.css`). Karty cennika mają te same efekty
co start. Motyw w rogu nagłówka wybiera klasa `m-*` na body. OG: `_zrodla/og.html`. SORA//OS bez zmian.

## Kontakt: poczta tuszem (04.12)
`node _zrodla/kontakt.mjs` → `_zrodla/czesci/kontakt-*.html`: koperta z kasownikiem (logo z kotem w środku, bez znaczka),
kroki „Co dalej” jako stemple, po wysłaniu pieczęć „wysłane”. Formularz i jego skrypt bez zmian.

## Projekty: wizualki programów (04.12)
`node _zrodla/projekty.mjs` → `_zrodla/czesci/projekty-*.html`; ruch w `projekty.js`, style `.pj-*` na końcu `kolaz.css`.
Każde miejsce ma własny motyw: Pycodemath brudnopis, SalonDesk nożyczki/kalendarz/grzebień, SoraFlux plik w plik,
SoraPDF spięte kartki, czytnik nadpalone strony i wstążka, Sadzonki pędy z pęknięć. Napisy na ozdobach duże, nic na nie nie nachodzi.
