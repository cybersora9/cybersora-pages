// dane-en.mjs — angielskie fragmenty {{>nazwa}} (nadpisują te z dane.mjs na stronach angielskich).
// Ceny na angielskiej stronie: na razie TE SAME co po polsku, w złotych (decyzja Sory 06.12: „póki co PLN, ale strona
// po angielsku”). Biorą się z USLUGI w dane.mjs, więc zmiana ceny w jednym miejscu zmienia obie wersje.
// Przejście na USD = zmienić funkcję pln() albo wpisać ceny USD ręcznie; ustala je Sora.

import { EMAIL, USLUGI, siatka, soraosLi } from '../dane.mjs';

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

// Angielski cennik: te same id i ceny (przez pln()), teksty po amerykańsku. Pola nieobecne tu zostają z dane.mjs.
const TXT = {
  skan: { nazwa: 'Visibility scan', krotko: 'A free scan of your website', czas: 'within 2 business days',
    lead: 'I check whether Google can see your site, whether it works on a phone and whether it loads fast. No strings attached.',
    przyklady: ['a report with a list of issues', 'what to fix first'], temat: 'Free visibility scan', cta: 'Ask for a scan' },
  start: { nazwa: 'Start package', krotko: 'Google Business Profile and site fixes', czas: 'within 7 days',
    lead: 'I set up or tidy your Google Business Profile and fix the most urgent things the scan found on your site.',
    przyklady: ['categories, description, photos, hours', 'page title, description and headings'], temat: 'Start package', cta: 'Order Start' },
  pelny: { nazwa: 'Full package', krotko: 'Full visibility', czas: 'within 14 days',
    lead: 'Everything in Start, plus descriptions for every page, data that tells Google where and when you operate, and a plan for collecting reviews.',
    przyklady: ['descriptions for every page', 'address and hours Google can read', 'a plan for collecting reviews'], temat: 'Full package', cta: 'Order Full' },
  meta: { nazwa: 'Meta audit', krotko: 'Facebook and Instagram under a magnifying glass', czas: 'timeline after a quote',
    lead: 'I review how your Facebook and Instagram profiles perform: who views them, which posts reach people and what to improve. I work from the profile statistics you give me access to. I change nothing on your accounts.',
    przyklady: ['reach and engagement of posts', 'what to improve on the profile', 'a plan for what to post and when'], temat: 'Meta audit (Facebook and Instagram)', cta: 'Ask for a quote' },
  mikro: { nazwa: 'Micro-script', krotko: 'One small task', czas: 'standard: within 14 days',
    lead: 'A small job for one evening: convert a file, collect data from one page, calculate something for you.',
    przyklady: ['one spreadsheet from several files', 'renaming hundreds of files at once'], temat: 'Script or automation', cta: 'Ask for a quote' },
  skrypt: { nazwa: 'Script', krotko: 'The boring work, done for you', czas: 'standard: within 14 days',
    lead: 'Does the boring, repetitive work on your computer or online so you do not have to.',
    przyklady: ['several Excel files merged into one report', 'prices or listings pulled from one site', 'files sorted by date and client'], temat: 'Script or automation', cta: 'Ask for a quote' },
  bot: { nazwa: 'Bot', krotko: 'Keeps watch around the clock', czas: 'standard: within 14 days',
    lead: 'Watches something for you around the clock and speaks up when needed.',
    przyklady: ['a notification about a new order', 'bookings and reminders without typing them by hand', 'two services connected to each other'], temat: 'Script or automation', cta: 'Ask for a quote' },
  app: { nazwa: 'App', krotko: 'Software built for one business', czas: 'timeline after a quote',
    lead: 'Software written for one business, not for a one-size-fits-all form.',
    przyklady: ['a desktop program: calendar, clients, stock', 'a browser panel for your team', 'works offline, your data stays with you'], temat: 'Custom app', cta: 'Ask for a quote' },
  strona: { nazwa: 'Business website', krotko: 'Up to 5 pages, no template', czas: '2–3 weeks',
    lead: 'A website for your business: a design in your style, readable on a phone, with a contact form and the basics of Google visibility. A single page (one-pager) from 1,500 PLN.',
    przyklady: ['up to 5 pages, a contact form, a privacy policy', 'basic technical SEO: titles, descriptions, speed', '14 days of fixes and transfer of copyright after payment'], temat: 'Website', cta: 'Ask for a quote' },
  art: { nazwa: 'Digital art', krotko: 'deadsora · 死空', czas: 'timeline after a brief',
    lead: 'Cover art for a track or an album, an illustration or a collage in the style you see on the Art page.',
    przyklady: ['single or album cover art', 'an illustration or collage for your idea', '14 days of fixes'], temat: 'Digital art commission', cta: 'Order digital art' },
  grafika: { nazwa: 'Graphic design', krotko: 'Practical design work', czas: 'timeline after a brief',
    lead: 'Things that have to work: posters, posts, banners, logos and a consistent look for your profile.',
    przyklady: ['poster, banner, post', 'logo', 'profile background and cover'], temat: 'Graphic design', cta: 'Ask for a quote' },
  ikony: { nazwa: 'Icons', krotko: 'Single icons and sets', czas: 'timeline after a brief',
    lead: 'You can buy icons from me: single ones or whole sets in one style.',
    przyklady: ['an icon set for a website or an app', 'icons for menus, profiles and highlight covers', 'your own style and colors'], temat: 'Graphic design', cta: 'Ask about icons' },
  layout: { nazwa: 'Layouts', krotko: 'The structure before the rest exists', czas: 'timeline after a brief',
    lead: 'A layout design: how a website, an app screen or a series of posts should look.',
    przyklady: ['a website or app screen layout', 'post templates in one style', 'a poster or offer layout'], temat: 'Graphic design', cta: 'Ask about a layout' },
};
const USLUGI_EN = USLUGI.map((x) => {
  const t = TXT[x.id];
  const cena = pln(x.cena).replace(/^quote after a brief$/, 'quote after a brief');
  return { ...x, ...t, cena };
});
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

const uEn = (id) => USLUGI_EN.find((x) => x.id === id);
const soraosUslugiEn = `<section data-soraos-app="uslugi">
        <h2>What I do</h2>
        <h3 data-soraos-grupa>Software</h3>
        <ul>
          ${USLUGI_EN.filter((x) => x.grupa === 'kod').map(soraosLi).join('\n          ')}
        </ul>
        <h3 data-soraos-grupa>Google visibility</h3>
        <ul>
          ${['skan', 'meta', 'start', 'pelny'].map((id) => soraosLi(uEn(id))).join('\n          ')}
        </ul>
      </section>`;

export const fragmentyEn = {
  pytania: PYTANIA.map(([q, a, href, t]) => `<details class="pyt__p"><summary>${esc(q)}</summary><p>${a}</p><a href="${href}">${esc(t)} &rarr;</a></details>`).join('\n      '),
  'cennik-google': siatka('google', USLUGI_EN), 'cennik-kod': siatka('kod', USLUGI_EN), 'cennik-strona': siatka('strona', USLUGI_EN), 'cennik-sztuka': siatka('sztuka', USLUGI_EN),
  'soraos-uslugi': soraosUslugiEn,
  'cena-skan': cena('skan'), 'cena-start': cena('start'), 'cena-pelny': cena('pelny'), 'cena-meta': cena('meta'), 'cena-mikro': cena('mikro'), 'cena-skrypt': cena('skrypt'), 'cena-bot': cena('bot'), 'cena-app': cena('app'), 'cena-strona': cena('strona'), 'cena-art': cena('art'),
  'schema-oferty': OFERTY.map(([n, c]) => `      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": ${JSON.stringify(n)} }${c !== null ? `, "price": "${c}", "priceCurrency": "PLN"` : ''} }`).join(',\n'),
  'galeria-salondesk': galeria(GALERIE.salondesk),
  'galeria-czytnik': galeria(GALERIE.czytnik),
  email: EMAIL,
};
