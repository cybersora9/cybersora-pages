// dane-en.mjs — angielskie fragmenty {{>nazwa}} (nadpisują te z dane.mjs na stronach angielskich).
// Ceny na angielskiej stronie: na razie TE SAME co po polsku, w złotych (decyzja Sory 06.12: „póki co PLN, ale strona
// po angielsku”). Biorą się z USLUGI w dane.mjs, więc zmiana ceny w jednym miejscu zmienia obie wersje.
// Przejście na USD = zmienić funkcję pln() albo wpisać ceny USD ręcznie; ustala je Sora.

import { EMAIL, USLUGI } from '../dane.mjs';

const nb = (s) => s.replace(/ /g, ' ');
// 'od 5 000 zł' -> 'from 5,000 PLN'; '0 zł' -> 'free'; 'wycena po opisie' -> 'quote after a brief'
export const pln = (c) => {
  if (c === '0 zł') return 'free';
  if (/^wycena/.test(c)) return 'quote after a brief';
  const m = /^(od )?([\d  ]+) zł$/.exec(c);
  if (!m) throw new Error('nieznany zapis ceny: ' + c);
  return nb((m[1] ? 'from ' : '') + m[2].replace(/[  ]/g, ',') + ' PLN');
};
const cena = (id) => pln(USLUGI.find((x) => x.id === id).cena);
export const TBD = cena('strona');   // zachowane dla starych odwołań
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const temat = (t) => '/kontakt/?temat=' + encodeURIComponent(t);

// Odpowiedzi w okienku „Quick answers”.
const PYTANIA = [
  ['How much does it cost?', `You know the price before I start. The website scan is ${cena('skan')}, the Start package (Google Business Profile and site fixes) ${cena('start')}, a script ${cena('skrypt')}, a bot ${cena('bot')}, an app ${cena('app')}. Prices are in PLN for now; send me two sentences and I reply with a fixed quote.`, '/oferta/', 'See services'],
  ['How does the free scan work?', 'You send me your site address. Within 2 business days you get a report: what Google sees, a list of problems and what to fix first. You never have to buy anything afterwards.', temat('Free visibility scan'), 'Ask for a scan'],
  ['How fast will you reply?', 'Usually within 24 hours, at most 2 business days. I answer personally: I take the job, ask questions, or decline with a short reason.', '/kontakt/', 'Write to me'],
  ['What do I get when it is done?', 'Source code, instructions and 14 days of free fixes. Copyright is transferred to you by a short agreement after payment.', '/oferta/', 'See services'],
  ['Who does the work?', 'One person: deadsora. I design and write the code myself, so you talk to the person doing the work.', '/o-mnie/', 'About me'],
];

const OFERTY = [
  ['Free website visibility scan', '0'],
  ['Google Business Profile and website fixes', null],
  ['Full Google visibility package', null],
  ['Meta audit: Facebook and Instagram', null],
  ['Scripts and automation', null],
  ['Bots', null],
  ['Custom apps', null],
  ['Digital art: cover art, illustration, collage', null],
  ['Graphic design: posters, posts, banners, logos', null],
  ['Icons and icon sets', null],
  ['Layouts', null],
];

// Galerie zrzutów (Projekty) z angielskimi podpisami; nazwy plików te same co w dane.mjs.
const GALERIE = {
  salondesk: { nazwa: 'SalonDesk', plik: 'salondesk', v: '?v=2', zrzuty: [
    ['01-pulpit', 'The whole day of a salon on one screen: appointments, staff and things to take care of.'],
    ['02-grafik', 'The team schedule for the whole month: shifts, leave and who is in each day.'],
    ['03-klientki', 'Client records: last visit, spending, source and packages in progress.'],
    ['04-kasa', 'A till with the salon price list: cash, card, voucher or package on one receipt.'],
    ['05-magazyn', 'Stock tells you what to order before something runs out.']] },
  czytnik: { nazwa: 'SoraEbookReader', plik: 'soraczytnik', v: '', zrzuty: [
    ['01-biblioteka', 'The whole library on one shelf: books, light novels and manga from your folders.'],
    ['02-czytanie', 'Calm typography, highlights with notes and progress without distraction.'],
    ['03-ustawienia-czytania', 'The page the way you like it: size, typeface, paper colors and margins in one click.'],
    ['04-manga', 'Manga like on paper: spreads, right-to-left reading and margin cropping.'],
    ['05-seria', 'Every series remembers the volume, the page and your way of reading.']] },
};
const galeria = (g) => {
  const src = (z, min) => `/zrzuty_projektow/${g.plik}-${z}${min ? '-min' : ''}.webp${g.v}`;
  const [z0, o0] = g.zrzuty[0];
  return `<div class="gal" data-galeria data-gal-nazwa="${g.nazwa}">
            <figure class="gal__shot"><button type="button" class="gal__powieksz" data-gal-otworz aria-label="Enlarge screenshot to full screen"><img data-gal-duzy src="${src(z0)}" alt="${g.nazwa}: ${esc(o0)}" width="1600" height="1132" loading="lazy" decoding="async"><span class="gal__lupa">Enlarge</span></button></figure>
            <p class="gal__opis" data-gal-podpis aria-live="polite">${esc(o0)}</p>
            <div class="gal__mini" role="group" aria-label="Screenshots: ${g.nazwa}">
              ${g.zrzuty.map(([z, o], i) => `<button type="button" data-gal-src="${src(z)}" data-gal-opis="${esc(o)}" aria-pressed="${i === 0}" aria-label="${esc(o)}"><img src="${src(z, true)}" alt="" width="320" height="226" loading="lazy" decoding="async"></button>`).join('\n              ')}
            </div>
          </div>`;
};

export const fragmentyEn = {
  pytania: PYTANIA.map(([q, a, href, t]) => `<details class="pyt__p"><summary>${esc(q)}</summary><p>${a}</p><a href="${href}">${esc(t)} &rarr;</a></details>`).join('\n      '),
  'cena-skan': cena('skan'), 'cena-start': cena('start'), 'cena-pelny': cena('pelny'), 'cena-meta': cena('meta'), 'cena-mikro': cena('mikro'), 'cena-skrypt': cena('skrypt'), 'cena-bot': cena('bot'), 'cena-app': cena('app'), 'cena-strona': cena('strona'), 'cena-art': cena('art'),
  'schema-oferty': OFERTY.map(([n, c]) => `      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": ${JSON.stringify(n)} }${c !== null ? `, "price": "${c}", "priceCurrency": "PLN"` : ''} }`).join(',\n'),
  'galeria-salondesk': galeria(GALERIE.salondesk),
  'galeria-czytnik': galeria(GALERIE.czytnik),
  email: EMAIL,
};
