// Det som bara sökmotorerna läser: uppgifterna om sidan och personen (JSON-LD), sidkartan och datumen i den. Används av bygg.mjs.
import { parseHTML } from 'linkedom';
import fs from 'node:fs';
import path from 'node:path';

// Namnen på varje språk. Bara sådant som också står synligt på sidan.
const NAMN = {
  sv: {
    parti: 'Svenska folkpartiet i Finland',
    roll: 'Riksdagskandidat för SFP i Vasa valkrets',
    med: ['Kommunfullmäktige i Pedersöre', 'Österbottens välfärdsområdes ungdomsfullmäktige'],
    delning: 'Jakob Laurila på en valaffisch, med en tecknad Jakob bredvid. Texten lyder: Häng med till riksdagen, riksdagsvalet 18 april 2027, Vasa valkrets, SFP.'
  },
  fi: {
    parti: 'Suomen ruotsalainen kansanpuolue',
    roll: 'RKP:n eduskuntavaaliehdokas Vaasan vaalipiirissä',
    med: ['Pedersören kunnanvaltuusto', 'Pohjanmaan hyvinvointialueen nuorisovaltuusto'],
    delning: 'Jakob Laurila vaalijulisteessa, ja piirretty Jakob seisoo vieressä. Teksti: Lähde mukaan eduskuntaan, eduskuntavaalit 18. huhtikuuta 2027, Vaasan vaalipiiri, RKP.'
  },
  en: {
    parti: 'Swedish People’s Party of Finland',
    roll: 'SFP candidate for the Finnish Parliament in the Vaasa electoral district',
    med: ['Pedersöre Municipal Council', 'Youth Council of the Wellbeing Services County of Ostrobothnia'],
    delning: 'Jakob Laurila on an election poster, with a cartoon Jakob beside it. Text: parliamentary election 18 April 2027, Vaasa district, SFP.'
  }
};
const PROFILER = ['https://val.sfp.fi/kandidater/jakob-laurila/', 'https://www.instagram.com/jakoblaurila', 'https://www.tiktok.com/@jakoblaurila'];
const FOTO = { fil: 'img/jakob-laurila-pedersore-kommunalhus-1400.webp', w: 1400, h: 1867 };
const SKAPAD = '2026-12-25'; // när Om mig kom till
// fotona på varje sida, för sidkartan
const BILDER = { 'om-mig': [FOTO.fil, 'img/jakob-laurila-ronnbar-1100.webp'], 'hang-med': ['img/jakob-laurila-skrattar-1100.webp'] };

export const delningsbild = l => NAMN[l].delning;

// p: sidan, l: språket, A: adressen till domänen, S: sidans texter, U: titlar och beskrivningar, datum: när innehållet senast ändrades
export function graf({ p, l, A, S, U, stig, CONFIG, LANGS, datum }) {
  const N = NAMN[l], dela = `img/dela${l === 'sv' ? '' : '-' + l}.jpg`, url = A + stig(p, l), om = p === 'om-mig', jakob = { '@id': A + '#jakob' };
  const person = {
    '@type': 'Person', ...jakob, name: 'Jakob Laurila', alternateName: 'jakoblaurila', givenName: 'Jakob', familyName: 'Laurila',
    url: A, jobTitle: N.roll, description: om ? U.desc[p] : S['ft.who'],
    image: { '@type': 'ImageObject', '@id': A + '#foto', url: A + FOTO.fil, contentUrl: A + FOTO.fil, width: FOTO.w, height: FOTO.h, caption: S['o.alt1'] },
    email: CONFIG.epost,
    affiliation: { '@type': 'PoliticalParty', name: N.parti, alternateName: ['SFP', 'RKP'], url: 'https://sfp.fi' },
    homeLocation: { '@type': 'Place', name: 'Pedersöre', address: { '@type': 'PostalAddress', addressLocality: 'Pedersöre', addressCountry: 'FI' } },
    // uppdragen och företaget står bara på Om mig
    ...(om && { memberOf: N.med.map(name => ({ '@type': 'Organization', name })), worksFor: { '@type': 'Organization', name: 'Optiscale Solutions' } }),
    sameAs: PROFILER
  };
  const sida = {
    '@type': om ? 'ProfilePage' : 'WebPage', '@id': url + '#sida', url, name: U.title[p], description: U.desc[p], inLanguage: l, ...(om && { dateCreated: SKAPAD }), dateModified: datum,
    isPartOf: { '@id': A + '#webbplats' },
    ...(om ? { mainEntity: person } : { about: jakob }),
    primaryImageOfPage: om ? { '@id': A + '#foto' } : { '@type': 'ImageObject', url: A + dela, contentUrl: A + dela, width: 1200, height: 630, caption: N.delning },
    ...(p !== 'start' && { breadcrumb: { '@id': url + '#vag' } })
  };
  const ut = [{ '@type': 'WebSite', '@id': A + '#webbplats', url: A, name: 'Jakob Laurila', alternateName: 'jakoblaurila.fi', inLanguage: LANGS, publisher: jakob }, sida];
  if (!om) ut.push(person);
  if (p !== 'start') ut.push({ '@type': 'BreadcrumbList', '@id': url + '#vag', itemListElement: [['start', 'ft.l0'], [p, { hjartefragor: 'ft.l1', 'om-mig': 'ft.l2', rosta: 'ft.l3', 'hang-med': 'ft.l4' }[p]]].map(([q, k], i) => ({ '@type': 'ListItem', position: i + 1, name: S[k], item: A + stig(q, l) })) });
  return { '@context': 'https://schema.org', '@graph': ut };
}

// Datumet i sidkartan ändras bara när sidans eget innehåll ändras: den nya sidan jämförs med den som redan ligger i projektets rot.
const karna = d => [d.querySelector('title')?.textContent, d.querySelector('meta[name=description]')?.getAttribute('content'), ...[...d.querySelectorAll('main > article:not([data-mall])')].flatMap(a => [a.textContent, ...[...a.querySelectorAll('img')].map(i => i.getAttribute('alt'))])].join('|').replace(/\s+/g, ' ');
export function datumen(rot, A) {
  const idag = new Date().toISOString().slice(0, 10), karta = path.join(rot, 'sitemap.xml'), gamla = {};
  if (fs.existsSync(karta)) for (const [, loc, d] of fs.readFileSync(karta, 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)) gamla[loc] = d;
  return (adr, d) => { const f = path.join(rot, adr, 'index.html'); return gamla[A + adr] && fs.existsSync(f) && karna(parseHTML(fs.readFileSync(f, 'utf8')).document) === karna(d) ? gamla[A + adr] : idag; };
}

export function sidkarta(sidor, A, stig, LANGS) {
  const rad = ({ p, l, datum }) => `<url><loc>${A + stig(p, l)}</loc><lastmod>${datum}</lastmod>${LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${A + stig(p, x)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${A + stig(p, 'sv')}"/>${(BILDER[p] || []).map(b => `<image:image><image:loc>${A + b}</image:loc></image:image>`).join('')}</url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sidor.map(rad).join('\n')}\n</urlset>\n`;
}
