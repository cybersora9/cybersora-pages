// dane-en.mjs — angielskie fragmenty {{>nazwa}} (nadpisują te z dane.mjs na stronach angielskich).
// Ceny na angielskiej stronie są w USD i ustala je właściciel (Sora). Dopóki ich nie poda, w tekście stoi
// widoczny znacznik [price TBD]: szukaj go przez grep "price TBD" przed wdrożeniem.

import { EMAIL } from '../dane.mjs';

export const TBD = '[price TBD]';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const temat = (t) => '/kontakt/?temat=' + encodeURIComponent(t);

// Odpowiedzi w okienku „Quick answers”.
const PYTANIA = [
  ['How much does it cost?', `You know the price before I start. The website scan is free. Prices for the other work are ${TBD}; send me two sentences and I reply with a fixed quote.`, '/oferta/', 'See services'],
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

export const fragmentyEn = {
  pytania: PYTANIA.map(([q, a, href, t]) => `<details class="pyt__p"><summary>${esc(q)}</summary><p>${a}</p><a href="${href}">${esc(t)} &rarr;</a></details>`).join('\n      '),
  'cena-skan': 'free', 'cena-start': TBD, 'cena-pelny': TBD, 'cena-meta': TBD, 'cena-mikro': TBD, 'cena-skrypt': TBD, 'cena-bot': TBD, 'cena-app': TBD, 'cena-strona': TBD,
  'schema-oferty': OFERTY.map(([n, c]) => `      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": ${JSON.stringify(n)} }${c !== null ? `, "price": "${c}", "priceCurrency": "USD"` : ''} }`).join(',\n'),
  email: EMAIL,
};
