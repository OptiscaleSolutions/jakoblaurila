// Formuläret på Häng med-sidan. Skickar till Google Apps Script när CONFIG.formUrl är ifylld.
import { T, K } from './formtexts.js';
import { WAYS } from './texts.js';
import { CONFIG } from './config.js';
const $ = i => document.getElementById(i), on = i => $(i).checked, val = n => document.querySelector(`[name=${n}]:checked`)?.value || '', show = (i, v) => { $(i).hidden = !v; };
const ROLES = ['stod', 'dela', 'flyer', 'skylt', 'mark', 'event', 'foto', 'red', 'sprak', 'kor', 'bjud', 'ide'], LITEN = { bjud: 'bjudS', red: 'redS', mark: 'markS', sprak: 'sprakS', kor: 'korS' };
const ICON = { mark: '<path d="M3 15 13 6l10 9M6 13v14h14V13M27 15v12M23 7h7v8h-7z"/>', foto: '<path d="M3 10h7l2-3h8l2 3h7v15H3z"/><circle cx="16" cy="17" r="5"/>', sprak: '<path d="M3 5h16v11h-8l-4 4v-4H3zM23 11h6v11h-3v4l-4-4h-8v-2"/>', kor: '<path d="M5 24H3v-6l4-8h15l5 8h2v6h-3M20 24h-8M4 18h23"/><circle cx="8.5" cy="24" r="3"/><circle cx="23" cy="24" r="3"/>', dela: '<circle cx="7" cy="16" r="3.5"/><circle cx="24" cy="7" r="3.5"/><circle cx="24" cy="25" r="3.5"/><path d="M10 14.5 21 8.5M10 17.5l11 6"/>', flyer: '<path d="M7 4h13l5 5v19H7zM20 4v5h5M11 15h10M11 20h10"/>', skylt: '<path d="M4 5h24v13H4zM16 18v10M9 11.5h14"/>', event: '<path d="M5 11h17v9a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6zM22 13h2a3.5 3.5 0 0 1 0 7h-2M10 3v4M16 3v4"/>', bjud: '<path d="M3 7h26v18H3zM3 8l13 10L29 8"/>', red: '<path d="M3 7h26v18H3zM13 12l7 4-7 4z"/>', stod: '<circle cx="11" cy="11" r="4.5"/><circle cx="22" cy="12" r="3.5"/><path d="M3 26c0-5 3.5-8 8-8s8 3 8 8M22 19c4 0 7 2.5 7 7"/>', ide: '<path d="M12 24c0-4-5-5-5-11a9 9 0 0 1 18 0c0 6-5 7-5 11zM13 28.5h6"/>' };
const svg = k => `<svg viewBox="0 0 32 32" aria-hidden="true">${ICON[k]}</svg>`;
let lang = 'sv', clip = false, last = null, hooks = {};
const t = () => T[lang], k = () => K[lang];

export function initForm(h) {
  hooks = h; $('tiles').innerHTML = ROLES.map(r => `<label class="tile"${r === 'red' || r === 'kor' ? ` id="${r}row"` : ''}><input type="checkbox" id="r-${r}">${svg(r)}<span><span data-f="${r}"></span>${LITEN[r] ? `<small data-f="${LITEN[r]}"></small>` : ''}</span></label>`).join('');
  $('form').addEventListener('submit', submit); $('again').addEventListener('click', () => { last = null; show('done', false); show('form', true); $('r-klipp').checked = clip; state(); hooks.changed(); $('p-form').scrollIntoView(); });
  $('copy').addEventListener('click', async () => { hooks.copy(link()); $('copy').textContent = t().copied; setTimeout(() => { $('copy').textContent = t().copy; }, 2000); });
  $('hang-med').addEventListener('change', e => { const i = e.target; if (i.id === 'r-both') $('r-red').checked = on('r-both'); if (i.id === 'r-red') $('r-both').checked = on('r-red'); if (i.dataset.way) { const c = $('r-' + i.dataset.way); if (c) c.checked = i.checked; } if (i.id && i.id.startsWith('r-')) { const w = document.querySelector(`[data-way="${i.id.slice(2)}"]`); if (w) w.checked = i.checked; }
    clear(i); state(); });
  // felet försvinner medan man skriver, så att sidan inte flyttar sig just när man trycker på Skicka
  $('form').addEventListener('input', e => { if (e.target.matches('textarea,input:not([type=checkbox]):not([type=radio])')) clear(e.target); });
}
const clear = i => (i.closest('.f,#guardrow,[role=radiogroup]:not(.rw),fieldset') || (i.id === 'cons' ? { querySelectorAll: () => [$('e-cons')] } : null))?.querySelectorAll('.e').forEach(p => { p.textContent = ''; });
const link = () => hooks.url('hang-med', lang);
export function formLang(l) {
  lang = l; if (!hooks.url) return; document.querySelectorAll('[data-f]').forEach(e => { if (e.id !== 'send' || !$('send').disabled) e.textContent = t()[e.dataset.f]; }); document.querySelectorAll('[data-k]').forEach(e => { e.textContent = k()[e.dataset.k]; });
  $('priv').replaceChildren(...t().priv.map(s => { const e = document.createElement('li'); e.textContent = s.replace('{k}', () => CONFIG.epost); return e; })); $('orter').replaceChildren(...t().orter.map(s => { const o = document.createElement('option'); o.value = s; return o; }));
  const was = {}; document.querySelectorAll('[data-way]').forEach(e => { was[e.dataset.way] = e.checked; }); $('ways').innerHTML = WAYS[l].map(([r, h, p]) => `<li><label class="way"><input type="checkbox" data-way="${r}" id="w-${r}"${was[r] ? ' checked' : ''}>${svg(r)}<span><b>${h}</b><span>${p}</span></span></label></li>`).join('');
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(t().wa + ' ' + link()); if (last) fin(); state();
}
export function setClip(v) { if (!hooks.url) return; clip = v; $('r-klipp').checked = v; $('moreb').open = !v; state(); }
function state() {
  const kl = clip && on('r-klipp'), y = val('age') === 'u15', m = val('via') === 'mail', vid = kl || on('r-red'); show('klippbox', clip); show('bothrow', kl); show('redrow', !kl); $('moreb').classList.toggle('pub', !clip); if (!clip) $('moreb').open = true;
  show('iderow', on('r-ide')); show('redinfo', vid && !kl); show('linkrow', vid); show('meetrow', vid); show('tel', !m); show('mail', m); show('young', y); document.querySelectorAll('#form .rest').forEach(e => { e.hidden = y; }); show('guardrow', val('age') === '15-17'); show('korrow', val('age') !== '15-17'); if (val('age') === '15-17' && on('r-kor')) { $('r-kor').checked = false; const w = $('w-kor'); if (w) w.checked = false; } show('ejkopplat', !CONFIG.formUrl); if (!CONFIG.formUrl) $('send').textContent = MAIL[lang]; hooks.changed && hooks.changed();
}
function fin() { $('okT').textContent = t().okT.replace('{n}', () => last.namn.split(/\s+/)[0]); $('okP').textContent = last.roller.some(x => x === 'klipp' || x === 'red') ? t().okK : t().ok; }
const okMail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s), alla = n => [...document.querySelectorAll(`[name=${n}]:checked`)], okTel = s => /^\+?[\d\s()-]+$/.test(s) && /^\d{7,15}$/.test(s.replace(/\D/g, ''));
function collect() { const v = i => $(i).value.trim(), r = ROLES.filter(x => on('r-' + x)), kl = clip && on('r-klipp'); if (clip && on('r-post')) r.unshift('post'); if (kl) r.unshift('klipp'); return { roller: r, ide: on('r-ide') ? v('ide') : '', namn: v('namn'), kontakt: v(val('via')), ort: v('ort'), nar: alla('nar').map(e => e.value), tal: alla('tal').map(e => e.value), ovrigt: v('ovr'), alder: val('age'), lank: kl || on('r-red') ? v('link') : '', mote: kl || on('r-red') ? val('meet') : '', vardnad: val('age') === '15-17' && on('guard'), samtycke: on('cons'), sprak: lang, hp: $('hp').value }; }
export function check(d) { const E = t(), b = [], m = val('via') === 'mail'; if (!d.roller.length) b.push(['role', E.eRole, clip ? 'r-klipp' : 'r-stod']); if (on('r-ide') && !d.ide) b.push(['ide', E.eIde, 'ide']); if (!d.alder) b.push(['age', E.eAge, 'a-0']); if (!d.namn) b.push(['namn', E.eName, 'namn']); if (!(m ? okMail : okTel)(d.kontakt)) b.push(['kontakt', m ? E.eMail : E.eTel, m ? 'mail' : 'tel']); if (!d.ort) b.push(['ort', E.eOrt, 'ort']); if (d.roller.some(x => x === 'klipp' || x === 'red') && !d.mote) b.push(['meet', E.eMeet, 'm-1']); if (d.alder === '15-17' && !d.vardnad) b.push(['guard', E.eGuard, 'guard']); if (!d.samtycke) b.push(['cons', E.eCons, 'cons']); return b; }
// innan formuläret är kopplat öppnas besökarens egen e-post med svaren ifyllda
const MAIL = { sv: 'Skicka med e-post', fi: 'Lähetä sähköpostilla', en: 'Send by email' };
const brev = d => [t().roles.replace(/\s*…/, '') + ':', ...d.roller.map(r => '- ' + (r === 'klipp' ? k().name : r === 'post' ? k().post : t()[r])), d.ide && '  ' + d.ide, '', `${t().namn}: ${d.namn}`, `${t().ort} ${d.ort}`, `${t().age} ${d.alder}`, `${t()[val('via') === 'mail' ? 'epost' : 'tel']}: ${d.kontakt}`, d.mote && `${t().meet} ${t()[{ 'träffas': 'm1', ringa: 'm2', video: 'm3' }[d.mote]]}`, d.lank && `${t().link}: ${d.lank}`, d.nar.length > 0 && `${t().nar} ${alla('nar').map(e => e.nextElementSibling.textContent).join(', ')}`, d.tal.length > 0 && `${t().tal} ${alla('tal').map(e => e.nextElementSibling.textContent).join(', ')}`, d.ovrigt && `${t().ovr} ${d.ovrigt}`, d.vardnad && t().guard, '', t().consent].filter(x => x !== false && x !== undefined && x !== '' || x === '').join('\n').replace(/\n{3,}/g, '\n\n');
async function submit(e) {
  e.preventDefault(); document.querySelectorAll('#form .e').forEach(x => { x.textContent = ''; }); if (val('age') === 'u15' || $('send').disabled) return; const d = collect(), b = check(d); b.forEach(([i, m]) => { $('e-' + i).textContent = m; }); hooks.changed(); if (b.length) { const el = $(b[0][2]); el.focus({ preventScroll: true }); (el.closest('.tile') || el).scrollIntoView({ block: 'center' }); return; }
  if (!CONFIG.formUrl) { location.href = 'mailto:' + CONFIG.epost + '?subject=' + encodeURIComponent(t().roles.replace(/\s*…/, '') + ' – ' + d.namn) + '&body=' + encodeURIComponent(brev(d)); return; }
  $('send').disabled = true; $('send').textContent = t().sending; const reset = () => { $('send').disabled = false; $('send').textContent = t().send; };
  try { // text/plain gör att webbläsaren skickar direkt utan förfrågan i förväg, vilket Apps Script kräver
    const r = await fetch(CONFIG.formUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }), j = await r.json(); if (!j.ok) throw new Error(j.fel || 'nej'); reset(); last = d; $('form').reset(); show('form', false); show('done', true); fin(); state(); hooks.changed(); $('p-form').scrollIntoView(); $('done').focus({ preventScroll: true }); hooks.sent();
  } catch (err) { reset(); $('e-send').textContent = t().eSend; }
}
