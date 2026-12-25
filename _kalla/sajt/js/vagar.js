// Sidornas adresser. På jakoblaurila.fi har varje sida en egen adress på varje språk, till exempel /rosta/ och /fi/aanesta/.
export const PAGES = ['start', 'hjartefragor', 'om-mig', 'rosta', 'hang-med'];
export const ALIAS = { formular: ['hang-med', 'form'], klipp: ['hang-med', 'form'] }; // kortlänkar rakt till formuläret
export const SLUG = {
  sv: { start: '', hjartefragor: 'hjartefragor', 'om-mig': 'om-mig', rosta: 'rosta', 'hang-med': 'hang-med', formular: 'formular', klipp: 'klipp' },
  fi: { start: '', hjartefragor: 'tavoitteet', 'om-mig': 'minusta', rosta: 'aanesta', 'hang-med': 'mukaan', formular: 'lomake', klipp: 'klipit' },
  en: { start: '', hjartefragor: 'priorities', 'om-mig': 'about', rosta: 'vote', 'hang-med': 'join', formular: 'form', klipp: 'clips' }
};
export const stig = (p, l) => (l === 'sv' ? '' : l + '/') + (SLUG[l][p] ? SLUG[l][p] + '/' : '');
export function tolka(s) { // "fi/aanesta/" → { l: 'fi', p: 'rosta' }
  const d = s.split('/').filter(x => x && x !== 'index.html'), l = SLUG[d[0]] && d[0] !== 'sv' ? d.shift() : 'sv', w = (d[0] || '').toLowerCase();
  if (!w) return { l, p: 'start' };
  for (const k of [l, 'sv', 'fi', 'en']) for (const p in SLUG[k]) if (SLUG[k][p] === w) return { l, p };
  return { l, p: 'start' };
}
