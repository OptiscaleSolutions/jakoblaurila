// Kör kod.gs mot låtsasversioner av Googles tjänster. Användning: node t_kod.cjs [fil]
const fs = require('fs'), vm = require('vm'), assert = require('assert'), path = require('path');
const { skapaFejk } = require('./fejk.js'), { fyll } = require('./data.js');
const KALLA = require('path').resolve(__dirname, '../..');
const kod = fs.readFileSync(process.argv[2] || KALLA + '/crm/kod.gs', 'utf8'), gammalKod = fs.readFileSync(path.join(__dirname, 'gammal-mottagare.gs'), 'utf8');
const lika = assert.deepStrictEqual;

let ok = 0, miss = 0, textcell = 'kvar';
function test(namn, fn) { try { fn(); ok++; if (process.argv.includes('-v')) console.log('OK   ' + namn); } catch (e) { miss++; console.log('FEL  [' + textcell + '] ' + namn + '\n     ' + String(e.stack).split('\n').slice(0, 14).join('\n     ')); } }
const varld = val => { const v = skapaFejk(Object.assign({ idag: '2027-01-10', apostrofITextcell: textcell }, val)); return v.ladda(kod, { vm }); };
const installerad = val => { const v = varld(val); v.fn.installera(); v.logg.length = 0; return v; };
const hel = { roller: ['flyer', 'ide'], ide: 'Baka bullar', namn: 'Test Person', telefon: '+358 40 123 4567', epost: 'test@example.com', whatsapp: true, ort: 'Pedersöre', nar: ['kvällar', 'allt'], tal: ['svenska', 'finska'], ovrigt: 'Hej', alder: '18+', lank: '', mote: '', vardnad: false, samtycke: true, sprak: 'fi', hp: '' };
const RUB = 'ID | Skickat | Status | WhatsApp | Namn | Telefon | E-post | Ort | Ålder | Vårdnadshavare OK | Roller | Egen idé | Vill prata via | Länk | Kan hjälpa | Pratar | Övrigt | Språk | Samtycke | Ansvarig | Nästa steg | Nästa datum | Källa | Uppdaterad'.split(' | ');
const OFULL = { ok: false, fel: 'Ofullständigt svar' }, SAM = 'Ja, text 29.12.2026 (version 3, med WhatsApp-gruppen och anteckningar)';
const kastar = (fn, re) => assert.throws(fn, e => { assert.match(e.message, re); assert(!/undefined|null|function|Cannot|\bof\b/.test(e.message), 'inte en svensk mening: ' + e.message); return true; });
const personer = v => v.run('hamta').personer;
const alltText = v => JSON.stringify(Object.values(v.ark).map(b => b.flikar.map(f => v.tabell(f))));
const kompakt = v => JSON.stringify([v.rader('Personer'), v.rader('Anteckningar'), v.egenskaper]);

function alla() {
  // ---------- installera ----------
  test('installera skapar arket, flikarna, listorna, klockorna och berättar vad som ska göras', () => {
    const v = varld(); v.fn.installera();
    assert.equal(v.skapade, 1); assert.equal(v.bok().namn, 'Kampanj-CRM (privat)'); assert.equal(v.bok().zon, 'Europe/Helsinki');
    lika(v.bok().flikar.map(f => f._.namn), ['Personer', 'Anteckningar']);
    const p = v.flik('Personer')._; lika([...v.tabell(v.flik('Personer'))[0]], RUB); lika([...v.tabell(v.flik('Anteckningar'))[0]], ['ID', 'Tid', 'Text']);
    assert.equal(p.frusna, 1); assert.equal(p.fet, 'bold'); assert.equal(v.flik('Anteckningar')._.frusna, 1); assert.equal(Object.keys(p.bredd).length, 24);
    lika([...p.valid[1][2].lista], ['Ny', 'Kontaktad', 'Aktiv', 'Vilande', 'Nej tack']); lika([...p.valid[998][3].lista], ['Vill vara med', 'Inbjuden', 'Med i gruppen']); assert.equal(p.valid[1][2].tillat, true);
    assert.equal(p.format[500][5], '@'); assert.equal(p.format[500][21], '@'); assert.equal(p.format[500][1], 'd.m.yyyy hh:mm'); assert.equal(p.regler.length, 2); assert.equal(p.regler[0].whenTextEqualTo[0], 'Ny');
    lika(v.klockor.map(t => [t.namn, t.a.atHour[0], t.a.inTimezone[0], t.a.everyDays[0]]).sort(), [['dagligtMejl', 17, 'Europe/Helsinki', 1], ['raderaNarValetArOver', 4, 'Europe/Helsinki', 1]]);
    const l = v.logg.join('\n'); assert.match(l, /spreadsheets\/d\/ark1\/edit/); assert.match(l, /Åtkomst: Alla/); assert.match(l, /Åtkomst: Bara jag/); assert.match(l, /Ny version/); assert(!/Provet av/.test(l), l); assert.equal(v.fel.length, 0); assert.equal(v.mejl.length, 0);
  });
  test('installera många gånger ändrar inget', () => {
    const v = installerad(); v.post(hel); const id = personer(v)[0].id; v.run('anteckna', id, 'x'); const fore = kompakt(v), f = JSON.stringify(v.flik('Personer')._.format);
    for (let i = 0; i < 4; i++) v.fn.installera();
    assert.equal(kompakt(v), fore); assert.equal(JSON.stringify(v.flik('Personer')._.format), f); assert.equal(v.skapade, 1); assert.equal(v.klockor.length, 2); assert.equal(v.bok().flikar.length, 2); assert(v.logg.every(x => !/flyttade/.test(x)));
  });
  test('dubbla klockor städas bort, andra lämnas', () => { const v = varld(); ['raderaNarValetArOver', 'raderaNarValetArOver', 'egen'].forEach(n => v.globaler.ScriptApp.newTrigger(n).timeBased().create()); v.fn.installera(); lika(v.klockor.map(t => t.namn).sort(), ['dagligtMejl', 'egen', 'raderaNarValetArOver']); });
  test('arket är borta: installera gör ett nytt först när du ber om det en gång till', () => { const v = varld(); v.egenskaper.ARK = 'borta'; assert.throws(() => v.fn.installera(), /d\/borta\n.*Vänta en timme/s); assert.equal(v.egenskaper.ARK, 'borta'); assert.equal(v.skapade, 0); v.vanta(700); assert.throws(() => v.fn.installera(), /går inte att öppna/); v.fn.installera(); assert.equal(v.egenskaper.ARK, 'ark1'); assert.match(v.logg.join(), /gick inte att öppna.*borta/s); assert.deepEqual(v.post(hel), { ok: true }); });
  test('Google strular när installera körs: kalkylarket byts inte ut och glöms inte bort', () => {
    const v = installerad(); v.post(hel); v.arkTrasigt = true; assert.throws(() => v.fn.installera(), /går inte att öppna/); assert.equal(v.egenskaper.ARK, 'ark1');
    const s = v.globaler.SpreadsheetApp, o = s.create; s.create = () => { throw new Error('Service error: Spreadsheets'); }; assert.throws(() => v.fn.installera(), /Service error/); s.create = o; assert.equal(v.egenskaper.ARK, 'ark1');
    v.arkTrasigt = false; v.fn.installera(); assert.equal(v.skapade, 1); lika(personer(v).map(p => p.namn), ['Test Person']);
  });
  test('provet märker om Google sparar fel', () => { const v = varld(); const s = v.globaler.SpreadsheetApp, o = s.create; s.create = n => { const b = o(n), i = b.insertSheet; b.insertSheet = (...a) => { const f = i(...a), g = f.getRange; if (/^Prov/.test(a[0])) f.getRange = (...x) => { const r = g(...x), h = r.getValues; r.getValues = () => h().map(q => q.map(c => "'" + c)); return r; }; return f; }; return b; }; v.fn.installera(); assert.match(v.logg.join(), /Provet av hur Google sparar/); assert.equal(v.bok().flikar.length, 2); });
  test('utan installera skapas allt vid första svaret, en gång', () => { const v = varld(); assert.deepEqual(v.post(hel), { ok: true }); assert.deepEqual(v.post({ ...hel, namn: 'Två' }), { ok: true }); assert.equal(v.skapade, 1); assert.equal(v.klockor.length, 2); assert.equal(v.rader('Personer').length, 2); });
  test('arket skapas en gång fast två svar kommer samtidigt', () => { const v = varld(); v.vidLas = () => v.post({ ...hel, namn: 'Först' }); assert.deepEqual(v.post(hel), { ok: true }); assert.equal(v.skapade, 1); lika(v.rader('Personer').map(r => r.Namn), ['Först', 'Test Person']); });

  // ---------- doPost ----------
  test('helt svar hamnar i rätt kolumner med läsbara värden', () => {
    const v = installerad(); assert.deepEqual(v.post(hel), { ok: true }); const { ID, Skickat, Uppdaterad, ...r } = v.rader('Personer')[0];
    assert.match(ID, /^p[0-9a-f]{10}$/); assert(Skickat.getTime() > 0 && Uppdaterad.getTime() === Skickat.getTime());
    lika(r, { Status: 'Ny', WhatsApp: 'Vill vara med', Namn: 'Test Person', Telefon: '+358 40 123 4567', 'E-post': 'test@example.com', Ort: 'Pedersöre', 'Ålder': '18+', 'Vårdnadshavare OK': '', Roller: 'Flyers, Egen idé', 'Egen idé': 'Baka bullar', 'Vill prata via': '', 'Länk': '', 'Kan hjälpa': 'kvällar, allt går', Pratar: 'svenska, finska', 'Övrigt': 'Hej', 'Språk': 'finska', Samtycke: SAM, Ansvarig: '', 'Nästa steg': '', 'Nästa datum': '', 'Källa': 'Hemsidan' });
    const f = v.flik('Personer')._.format[1]; assert.equal(f[5], '@'); assert.equal(f[1], 'd.m.yyyy hh:mm'); assert.equal(f[23], 'd.m.yyyy hh:mm');
  });
  test('hamta ger samma person med nycklar', () => {
    const v = installerad(); v.post({ ...hel, roller: ['klipp', 'red', 'ide'], mote: 'video', lank: 'https://example.com/a' }); const h = v.run('hamta'), { id, ...p } = h.personer[0];
    lika(p, { skickat: '2027-01-10T10:00:00.000Z', status: 'Ny', whatsapp: 'Vill vara med', namn: 'Test Person', telefon: '+358 40 123 4567', epost: 'test@example.com', ort: 'Pedersöre', alder: '18+', vardnad: false, roller: ['red', 'klipp', 'ide'], ide: 'Baka bullar', mote: 'video', lank: 'https://example.com/a', nar: ['kvällar', 'allt'], tal: ['svenska', 'finska'], ovrigt: 'Hej', sprak: 'fi', samtycke: SAM, ansvarig: '', nasta: '', nastaDatum: '', kalla: 'Hemsidan', uppdaterad: '2027-01-10T10:00:00.000Z' });
    lika(Object.keys(h).sort(), ['anteckningar', 'arkUrl', 'installningar', 'nu', 'personer', 'version']); assert.equal(h.nu, '2027-01-10T10:00:00.000Z'); assert.equal(h.arkUrl, 'https://docs.google.com/spreadsheets/d/ark1/edit'); assert(h.version);
  });
  test('bara WhatsApp / bara roll', () => { const v = installerad(); v.post({ ...hel, roller: [], ide: '' }); v.post({ ...hel, whatsapp: false, telefon: '0401234567' }); const p = personer(v); lika(p.map(x => [x.whatsapp, x.roller, x.telefon]), [['Vill vara med', [], '+358 40 123 4567'], ['', ['flyer', 'ide'], '0401234567']]); });
  test('alla roller, också de gamla, och okända sparas inte', () => { const v = installerad(); v.post({ ...hel, roller: ['klipp', 'post', 'stod', 'dela', 'flyer', 'skylt', 'mark', 'event', 'foto', 'red', 'kor', 'bjud', 'ide', 'allt', 'sprak', 'toString', 'red', 5, null, ['red']], nar: ['vardagar', 'kvällar', 'veckoslut', 'hemifrån', 'allt', 'valveckorna'] }); const p = personer(v)[0]; lika(p.roller, ['red', 'klipp', 'post', 'flyer', 'skylt', 'event', 'kor', 'bjud', 'ide', 'allt', 'stod', 'dela', 'mark', 'foto']); assert.equal(p.nar.length, 5); assert.equal(v.rader('Personer')[0].Roller, 'Redigerare, Clipper, Lägga ut klipp, Flyers, Skyltar, Evenemang, Körning, Bjuda in Jakob, Egen idé, Allt går, Stödgrupp, Dela inlägg, Plats för skylt, Foto och film'); });
  test('15–17 med vårdnadshavare är text, inte datum', () => { const v = installerad(); v.post({ ...hel, alder: '15-17', vardnad: true }); const r = v.rader('Personer')[0]; assert.strictEqual(r['Ålder'], '15-17'); assert.equal(r['Vårdnadshavare OK'], 'Ja'); const p = personer(v)[0]; assert.equal(p.alder, '15-17'); assert.strictEqual(p.vardnad, true); });
  const nekas = (namn, andring) => test(namn + ' nekas', () => { const v = varld(); lika(v.post({ ...hel, ...andring }), OFULL); assert.equal(v.skapade, 0); assert.equal(v.mejl.length, 0); });
  nekas('varken roll eller WhatsApp', { roller: [], whatsapp: false }); nekas('bara okänd roll', { roller: ['sprak'], whatsapp: false }); nekas("whatsapp 'true' utan roll", { roller: [], whatsapp: 'true' });
  for (const t of ['', undefined, '123456', '1234567890123456', '040123456a', '=1234567', 1, null, {}, '+'.repeat(9)]) nekas('telefon ' + JSON.stringify(t), { telefon: t });
  for (const t of ['', undefined, 'test.example.com', 'test@example', 'te st@example.com', 'a'.repeat(120) + '@example.com']) nekas('e-post ' + String(t).slice(0, 20), { epost: t });
  nekas('utan namn', { namn: '  ' }); nekas('utan ort', { ort: '' }); nekas('utan ålder', { alder: '' }); nekas('under 15', { alder: 'u15' }); nekas('15–17 utan vårdnadshavare', { alder: '15-17', vardnad: false }); nekas('utan samtycke', { samtycke: false }); nekas("samtycke 'true'", { samtycke: 'true' });
  for (const trasig of ['{', '', 'null', '[]', '"x"', '5', JSON.stringify({ ...hel, ovrigt: 'x'.repeat(21000) })]) test('trasigt innehåll nekas: ' + trasig.slice(0, 10), () => { const v = varld(); lika(v.post(trasig), OFULL); assert.equal(v.skapade, 0); assert.equal(v.mejl.length, 0); });
  test('anrop utan innehåll nekas', () => { const v = varld(); for (const e of [undefined, {}, { postData: null }]) assert.equal(JSON.parse(v.fn.doPost(e).getContent()).ok, false); assert.equal(v.fel.length, 0); });
  test('robot får ok men sparas inte', () => { const v = varld(); lika(v.post({ ...hel, hp: 'x' }), { ok: true }); assert.equal(v.skapade, 0); assert.equal(v.mejl.length, 0); });
  for (const farlig of ['=HYPERLINK("http://x")', '+1+1', '-1+1', '@SUM(A1)', "'=1+1", '\t=1+1', '\r=1+1', '00123', '1-2', '5.1.2027', 'TRUE', '1e5', "''x", '<img src=x onerror=alert(1)>', '\u0000=1+1', '2027-01-05']) test('text blir aldrig något annat: ' + JSON.stringify(farlig), () => {
    const v = installerad(), ren = farlig.replace(/\u0000/g, '').trim(); lika(v.post({ ...hel, roller: ['ide', 'red'], namn: farlig, ort: farlig, ide: farlig, lank: farlig, ovrigt: farlig, mote: farlig, sprak: farlig, nar: [farlig], tal: [farlig] }), { ok: true });
    const r = v.rader('Personer')[0]; for (const k of ['Namn', 'Ort', 'Egen idé', 'Länk', 'Övrigt']) assert.strictEqual(r[k], ren, k); lika(v.formler(), []);
    const p = personer(v)[0]; lika([p.namn, p.ort, p.ide, p.lank, p.ovrigt, p.mote, p.sprak, p.nar, p.tal], [ren, ren, ren, ren, ren, '', 'sv', [], []]);
    // samma genom CRM:et
    const s = v.run('spara', p.id, { namn: farlig + ' 2', ort: '', ide: farlig, nasta: farlig, ansvarig: farlig }); assert.equal(s.nasta, ren); assert.equal(s.ansvarig, ren); v.run('anteckna', p.id, farlig); assert.equal(v.run('hamta').anteckningar[0].text, ren); assert.equal(personer(v)[0].nasta, ren); lika(v.formler(), []);
  });
  test('långa texter kapas utan halva tecken', () => { const v = installerad(); v.post({ ...hel, namn: 'x'.repeat(79) + '🙂🙂', ovrigt: 'å'.repeat(900) }); const p = personer(v)[0]; assert.equal(p.namn, 'x'.repeat(79)); assert.equal(p.ovrigt.length, 300); });
  test('samma svar två gånger inom två minuter ger en rad', () => {
    const v = installerad(); lika(v.post(hel), { ok: true }); v.vanta(100); lika(v.post(hel), { ok: true }); assert.equal(v.rader('Personer').length, 1); assert.equal(v.mejl.length, 1);
    lika(v.post({ ...hel, ovrigt: 'Hej!' }), { ok: true }); assert.equal(v.rader('Personer').length, 2); v.vanta(130); v.post(hel); assert.equal(v.rader('Personer').length, 3);
  });
  test('två likadana svar i exakt samma stund ger en rad', () => { const v = installerad(); v.vidLas = () => v.post(hel); lika(v.post(hel), { ok: true }); assert.equal(v.rader('Personer').length, 1); });
  test('misslyckat sparande räknas inte som sparat, och det går att försöka igen', () => { const v = installerad(); v.skrivfel = true; const s = v.post(hel); lika(s, { ok: false, fel: 'Det gick inte att spara svaret' }); v.skrivfel = false; lika(v.post(hel), { ok: true }); assert.equal(v.rader('Personer').length, 1); assert.equal(v.mejl[0].amne, 'Ett svar från formuläret kunde inte sparas'); });
  test('fel hos Google: ett mejl på sex timmar, och besökaren ser inga detaljer', () => { const v = installerad(); v.arkTrasigt = true; for (let i = 0; i < 5; i++) lika(v.post({ ...hel, namn: 'N' + i }), { ok: false, fel: 'Det gick inte att spara svaret' }); assert.equal(v.mejl.length, 1); assert(!/Test|N\d/.test(v.mejl[0].text)); });
  test('upptaget lås ger ett snällt fel', () => { const v = installerad(); v.lasUpptaget = true; const s = v.post(hel); assert.equal(s.ok, false); assert.match(s.fel, /Försök igen/); });
  test('högst 60 svar i minuten och 1000 om dagen', () => {
    const v = installerad(); v.stall('2027-01-10', 12, 0); for (let i = 0; i < 60; i++) assert.equal(v.post({ ...hel, namn: 'P' + i }).ok, true); const s = v.post({ ...hel, namn: 'P60' }); assert.equal(s.ok, false); assert.match(s.fel, /För många/); assert.equal(v.rader('Personer').length, 60);
    assert.equal(v.mejl.filter(m => /Ovanligt/.test(m.amne)).length, 1); v.vanta(61); assert.equal(v.post({ ...hel, namn: 'P61' }).ok, true);
    v.egenskaper.DAGENS = JSON.stringify({ dag: '2027-01-10', svar: 1000, mejl: 30 }); v.vanta(61); assert.equal(v.post({ ...hel, namn: 'P62' }).ok, false); v.stall('2027-01-11'); assert.equal(v.post({ ...hel, namn: 'P63' }).ok, true);
  });
  test('dagens gräns: du får veta det, och formuläret öppnas igen när du tittar in i CRM:et', () => {
    const v = installerad(); v.run('sparaInstallningar', { mejl: 'nej' }); v.egenskaper.DAGENS = JSON.stringify({ dag: '2027-01-10', svar: 999, mejl: 7 }); assert.equal(v.post({ ...hel, namn: 'Sista' }).ok, true); lika(v.mejl.map(m => m.amne), ['Formuläret är stoppat för i dag']); assert(!/Sista/.test(v.mejl[0].text));
    assert.equal(v.post({ ...hel, namn: 'Stoppad' }).ok, false); v.run('hamta'); lika(JSON.parse(v.egenskaper.DAGENS), { dag: '2027-01-10', svar: 0, mejl: 7 }); assert.equal(v.post({ ...hel, namn: 'Igen' }).ok, true); lika(personer(v).map(p => p.namn), ['Sista', 'Igen']); assert.equal(JSON.parse(v.egenskaper.DAGENS).svar, 1);
  });
  test('en flod av svar tar varken låset eller kalkylarket', () => { const v = installerad(); for (let i = 0; i < 60; i++) v.post({ ...hel, namn: 'P' + i }); v.raknare = {}; for (let i = 0; i < 200; i++) assert.equal(v.post({ ...hel, namn: 'Q' + i }).ok, false); lika(v.raknare, {}); assert.equal(v.mejl.filter(m => /Ovanligt/.test(m.amne)).length, 1); });
  test('osynliga tecken tas bort, emojier och kopierade nummer fungerar', () => {
    const v = installerad(); lika(v.post({ ...hel, namn: '\u202Eanna\u202C \u200BNy\u2066gård\u2069\uFEFF', telefon: '\u202A+358 40 123 4567\u202C', ovrigt: '👨\u200D👩\u200D👧 ok\nrad två' }), { ok: true }); const p = personer(v)[0]; lika([p.namn, p.telefon, p.ovrigt], ['anna Nygård', '+358 40 123 4567', '👨\u200D👩\u200D👧 ok\nrad två']);
    lika(v.post({ ...hel, namn: '\u200B\u2060\u202E' }), OFULL); assert.equal(v.run('spara', p.id, { telefon: '\u202A040 999 8888\u202C' }).telefon, '040 999 8888');
  });
  test('trasig räknare gör inget', () => { const v = installerad(); v.egenskaper.DAGENS = '{x'; assert.equal(v.post(hel).ok, true); });
  test('fler än 1000 rader får plats', () => { const v = installerad(); const f = v.flik('Personer')._; f.maxR = 3; f.format.length = 3; f.valid.length = 3; for (let i = 0; i < 5; i++) assert.equal(v.post({ ...hel, namn: 'P' + i }).ok, true); assert.equal(v.rader('Personer').length, 5); });
  test('inga svar tas emot när uppgifterna ska vara raderade', () => { const v = installerad({ idag: '2027-05-24' }); const s = v.post(hel); assert.equal(s.ok, false); assert.equal(v.rader('Personer').length, 0); const w = installerad({ idag: '2027-05-23' }); assert.equal(w.post(hel).ok, true); });

  // ---------- mejl ----------
  test('mejlen har namnet i ämnet, inga andra personuppgifter, och länkar till CRM:et när det är öppnat', () => {
    const v = installerad(); v.post({ ...hel, ort: 'Vörå', roller: ['klipp', 'ide'], ide: 'Hemligidé' }); let m = v.mejl[0]; assert.equal(m.till, 'agaren@example.com'); assert.equal(m.amne.indexOf('Test Person vill '), 0); for (const x of ['4567', 'test@', 'Vörå', 'Hemligidé']) assert(!(m.amne + m.text).includes(x), x); assert.match(m.text, /ark1\/edit/); assert(!/CRM:et: /.test(m.text)); assert.match(m.amne, /redigera/);
    v.fn.doGet({}); v.post(hel); m = v.mejl[1]; assert.match(m.text, /CRM:et: https:\/\/script\.google\.com\/macros\/s\/PRIVAT\/exec/); assert.match(m.amne, /WhatsApp/); v.post({ ...hel, whatsapp: false }); assert(!/WhatsApp/.test(v.mejl[2].amne + v.mejl[2].text));
  });
  test('en /dev-länk sparas inte', () => { const v = installerad({ url: 'https://script.google.com/macros/s/X/dev' }); v.fn.doGet({}); assert.equal(v.egenskaper.CRM, undefined); });
  test('högst 90 mejl om dagen, det sista säger det', () => { const v = installerad(); for (let i = 0; i < 100; i++) { v.post({ ...hel, namn: 'P' + i }); v.vanta(10); } assert.equal(v.mejl.length, 90); assert.match(v.mejl[89].text, /dagens sista mejl/); assert(!/sista/.test(v.mejl[88].text)); assert.equal(v.rader('Personer').length, 100); v.stall('2027-01-11'); v.post(hel); assert.equal(v.mejl.length, 91); });
  test('mejlfel stoppar inte svaret', () => { const v = installerad(); v.mejlTrasigt = true; lika(v.post(hel), { ok: true }); assert.equal(v.rader('Personer').length, 1); });
  test("'nej' och 'dagligen' ger inga direkta mejl", () => { for (const m of ['nej', 'dagligen']) { const v = installerad(); v.run('sparaInstallningar', { mejl: m }); v.post(hel); assert.equal(v.mejl.length, 0); } });
  test('dagligt mejl: bara om det finns något att göra, en gång per dag, bara antal', () => {
    const v = installerad(); v.stall('2027-01-10', 17, 10); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 0); v.run('sparaInstallningar', { mejl: 'dagligen' }); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 0);
    v.post(hel); v.post({ ...hel, namn: 'Anna Andra', telefon: '0401112222' }); const [a] = personer(v); v.run('spara', a.id, { status: 'Kontaktad', nasta: 'Ring', nastaDatum: '2027-01-10' });
    v.fn.dagligtMejl(); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 1); const t = v.mejl[0].text; assert.match(t, /- 1 ny person/); assert.match(t, /- 2 personer att bjuda in/); assert.match(t, /- 1 nästa steg/); assert(!/Test|Anna|4567|Ring\b/.test(t + v.mejl[0].amne));
    v.stall('2027-01-11', 5); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 1); v.stall('2027-01-11', 17); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 2);
    for (const p of personer(v)) v.run('spara', p.id, { status: 'Nej tack' }); v.stall('2027-01-12', 17); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 2);
  });

  // ---------- vem som får vad ----------
  test('doGet: ägaren får sidan, andra en rad text utan att något händer', () => {
    const v = varld({ agare: false }); let s = v.fn.doGet({}); assert.equal(s.typ, 'text'); assert.equal(s.getContent(), 'Mottagaren fungerar.'); assert.equal(v.skapade, 0); lika(v.egenskaper, {});
    const w = varld({ agare: 'annan@example.com' }); assert.equal(w.fn.doGet({}).typ, 'text'); lika(w.egenskaper, {});
    const x = varld(); s = x.fn.doGet({}); assert.equal(s.typ, 'html'); assert.equal(s.titel, 'Kampanj-CRM'); assert.equal(s.meta.viewport, 'width=device-width, initial-scale=1');
  });
  test('ingen annan än ägaren kommer åt något', () => {
    const v = installerad(); v.post(hel); const id = personer(v)[0].id, fore = kompakt(v);
    for (const vem of [false, '', 'annan@example.com']) { v.val.agare = vem; for (const [n, a] of [['hamta', []], ['spara', [id, { status: 'Aktiv' }]], ['anteckna', [id, 'x']], ['laggTill', [{ namn: 'x', telefon: '0401234567', samtycke: true }]], ['taBort', [id]], ['slaIhop', [id, id]], ['sparaInstallningar', [{ mejl: 'nej' }]]]) assert.throws(() => v.run(n, ...a), /^Error: Inte behörig$/); }
    v.val.agare = true; assert.equal(kompakt(v), fore);
  });
  test('en främmande sida som postar med din inloggning kan bara fylla i formuläret', () => { const v = installerad(); v.post(hel); const id = personer(v)[0].id, fore = kompakt(v); for (const d of [{ funktion: 'taBort', id }, { id, status: 'Nej tack' }, [id]]) assert.equal(JSON.parse(v.fn.doPost({ parameter: { id }, postData: { contents: JSON.stringify(d) } }).getContent()).ok, false); assert.equal(v.fn.doGet({ parameter: { id, funktion: 'taBort' } }).typ, 'html'); assert.equal(JSON.stringify([v.rader('Personer'), v.rader('Anteckningar')]), JSON.stringify(JSON.parse(fore).slice(0, 2))); });
  test('sidan får inte visas i en ram hos någon annan', () => assert(!/setXFrameOptionsMode|ALLOWALL/.test(kod)));
  test('ägarkollen tål att Google inte svarar', () => { const v = installerad(); v.globaler.Session.getActiveUser = () => { throw new Error('nej'); }; assert.equal(v.fn.doGet({}).typ, 'text'); assert.throws(() => v.run('hamta'), /Inte behörig/); });
  test('två tomma adresser är inte samma person', () => { const v = varld({ agare: false, epost: '' }); assert.equal(v.fn.doGet({}).typ, 'text'); assert.throws(() => v.run('hamta'), /Inte behörig/); });
  test('bara de tänkta funktionerna går att anropa utifrån', () => { const v = varld(); lika(v.funktioner.filter(n => !/_$/.test(n)).sort(), ['anteckna', 'dagligtMejl', 'doGet', 'doPost', 'hamta', 'installera', 'laggTill', 'raderaNarValetArOver', 'slaIhop', 'spara', 'sparaInstallningar', 'taBort']); });

  // ---------- spara ----------
  const medEn = (mer, val) => { const v = installerad(val); assert.equal(v.post({ ...hel, ...mer }).ok, true); v.mejl.length = 0; return [v, personer(v)[0]]; };
  test('spara ändrar bara det som skickas', () => {
    const [v, p] = medEn(); v.vanta(3600); const s = v.run('spara', p.id, { status: 'Aktiv', whatsapp: 'Inbjuden', ansvarig: 'Mira', nasta: 'Ring', nastaDatum: '2027-02-03', roller: ['red', 'okänd'], nar: [], sprak: 'en', alder: '15-17', vardnad: true, mote: 'ringa', telefon: '0409998888' });
    lika(s, { ...p, status: 'Aktiv', whatsapp: 'Inbjuden', ansvarig: 'Mira', nasta: 'Ring', nastaDatum: '2027-02-03', roller: ['red'], nar: [], sprak: 'en', alder: '15-17', vardnad: true, mote: 'ringa', telefon: '0409998888', uppdaterad: '2027-01-10T11:00:00.000Z' }); lika(personer(v)[0], s);
    const r = v.rader('Personer')[0]; lika([r.Roller, r['Språk'], r['Nästa datum'], r['Vårdnadshavare OK'], r.Telefon, r['Kan hjälpa']], ['Redigerare', 'engelska', '2027-02-03', 'Ja', '0409998888', '']);
  });
  test('spara: tomma ändringar och samma värde skriver inget', () => { const [v, p] = medEn(); v.vanta(60); const n = v.raknare.setValues; lika(v.run('spara', p.id, {}), p); lika(v.run('spara', p.id, { namn: p.namn, roller: p.roller, vardnad: false }), p); assert.equal(v.raknare.setValues, n); });
  test('spara nekar fel värden och okända fält med svenska meningar', () => {
    const [v, p] = medEn(), fore = kompakt(v);
    for (const [a, re] of [[{ status: 'x' }, /status/], [{ whatsapp: 'x' }, /WhatsApp/], [{ namn: ' ' }, /namn/], [{ namn: 'x'.repeat(81) }, /för långt/], [{ telefon: '123' }, /telefonnumret/], [{ epost: 'x' }, /e-postadressen/], [{ telefon: '', epost: '' }, /Det behövs/], [{ nastaDatum: '2027-02-30' }, /datum/], [{ nastaDatum: '5.1.2027' }, /datum/], [{ roller: 'red' }, /Roller/], [{ sprak: 'de' }, /Språk/], [{ alder: '12' }, /Ålder/], [{ mote: 'toString' }, /prata via/], [{ id: 'x' }, /går inte att ändra/], [{ samtycke: 'x' }, /går inte/], [{ kalla: 'x' }, /går inte/], [{ constructor: 'x' }, /går inte/], [{ nasta: 'x'.repeat(201) }, /för långt/], [{ ovrigt: 'x'.repeat(2001) }, /för långt/]]) kastar(() => v.run('spara', p.id, a), re);
    kastar(() => v.run('spara', 'finns inte', { status: 'Ny' }), /finns inte längre/); kastar(() => v.run('spara', '', { status: 'Ny' }), /finns inte längre/); kastar(() => v.run('spara', null, null), /finns inte längre/); kastar(() => v.run('spara', 'ID', { status: 'Ny' }), /finns inte längre/); assert.equal(kompakt(v), fore);
  });
  test('telefon får tömmas om e-post finns', () => { const [v, p] = medEn(); assert.equal(v.run('spara', p.id, { telefon: '' }).telefon, ''); kastar(() => v.run('spara', p.id, { epost: '' }), /Det behövs/); });
  test('raden hittas på nytt om någon har sorterat eller tagit bort rader under tiden', () => {
    const v = installerad(); ['A', 'B', 'C'].forEach(n => v.post({ ...hel, namn: n })); const p = personer(v), c = p[2];
    v.vidLas = () => { const f = v.flik('Personer')._; f.celler.splice(1, 1); }; v.run('spara', c.id, { status: 'Aktiv' }); lika(personer(v).map(x => [x.namn, x.status]), [['B', 'Ny'], ['C', 'Aktiv']]);
    v.vidLas = () => { const f = v.flik('Personer')._, x = f.celler[1]; f.celler[1] = f.celler[2]; f.celler[2] = x; }; v.run('taBort', c.id); lika(personer(v).map(x => x.namn), ['B']);
    v.vidLas = () => v.run('taBort', p[1].id); kastar(() => v.run('spara', p[1].id, { status: 'Aktiv' }), /finns inte längre/); assert.equal(v.rader('Personer').length, 0);
  });
  test('svar från formuläret samtidigt som du sparar skriver inte över varandra', () => { const [v, p] = medEn(); v.vidLas = () => v.post({ ...hel, namn: 'Samtidig' }); v.run('spara', p.id, { status: 'Aktiv' }); lika(personer(v).map(x => [x.namn, x.status]), [['Test Person', 'Aktiv'], ['Samtidig', 'Ny']]); v.vidLas = () => { v.val.agare = true; v.run('laggTill', { namn: 'Extra', epost: 'e@example.com', samtycke: true }); }; v.post({ ...hel, namn: 'Fyra' }); lika(personer(v).map(x => x.namn), ['Test Person', 'Samtidig', 'Extra', 'Fyra']); });
  test('fel hos Google blir en svensk mening', () => { const [v, p] = medEn(); v.skrivfel = true; kastar(() => v.run('spara', p.id, { status: 'Aktiv' }), /^Något gick fel hos Google/); v.skrivfel = false; v.lasUpptaget = true; kastar(() => v.run('spara', p.id, { status: 'Aktiv' }), /Något annat sparas/); v.lasUpptaget = false; v.arkTrasigt = true; kastar(() => v.run('hamta'), /^Något gick fel hos Google/); assert(!v.las); });

  // ---------- anteckna, lägga till, ta bort ----------
  test('anteckna', () => { const [v, p] = medEn(); const a = v.run('anteckna', p.id, '  Rad ett\nRad två  '); lika(a, { id: p.id, tid: '2027-01-10T10:00:00.000Z', text: 'Rad ett\nRad två' }); v.run('anteckna', p.id, '=1+1'); lika(v.run('hamta').anteckningar.map(x => x.text), ['Rad ett\nRad två', '=1+1']); lika(v.formler(), []); kastar(() => v.run('anteckna', p.id, ' '), /Skriv något/); kastar(() => v.run('anteckna', p.id, 'x'.repeat(1001)), /för lång/); v.run('anteckna', p.id, 'x'.repeat(1000)); kastar(() => v.run('anteckna', 'nej', 'x'), /finns inte längre/); assert.equal(v.rader('Anteckningar').length, 3); });
  test('lägga till för hand', () => {
    const v = installerad(), s = v.run('laggTill', { namn: 'Kaffe Vän', telefon: '0401234567', roller: ['event'], samtycke: true, id: 'x', kalla: 'Hemsidan', whatsapp: 'Vill vara med' }); assert.equal(s.kalla, 'Tillagd för hand'); assert.match(s.samtycke, /sagt ja.*10\.1\.2027/); assert.match(s.id, /^p[0-9a-f]{10}$/); assert.equal(s.status, 'Ny'); assert.equal(s.whatsapp, 'Vill vara med'); assert.equal(s.telefon, '0401234567'); lika(personer(v), [s]); assert.equal(v.mejl.length, 0);
    assert.equal(v.run('laggTill', { namn: 'E', epost: 'e@example.com', samtycke: true, status: 'Aktiv' }).status, 'Aktiv');
    for (const [p, re] of [[null, /vill att du sparar/], [{ namn: 'x', telefon: '0401234567' }, /vill att du sparar/], [{ namn: 'x', telefon: '0401234567', samtycke: 'ja' }, /vill att du sparar/], [{ telefon: '0401234567', samtycke: true }, /namn/], [{ namn: 'x', samtycke: true }, /telefonnummer eller/], [{ namn: 'x', telefon: 'abc', samtycke: true }, /telefonnumret/]]) kastar(() => v.run('laggTill', p), re); assert.equal(v.rader('Personer').length, 2);
  });
  test('ta bort tar raden och alla anteckningar på riktigt', () => { const v = installerad(); ['Bort Person', 'Kvar'].forEach(n => v.post({ ...hel, namn: n })); const [a, b] = personer(v); ['Hemlig ett', 'kvar', 'Hemlig två', 'Hemlig tre'].forEach((t, i) => v.run('anteckna', i === 1 ? b.id : a.id, t)); lika(v.run('taBort', a.id), { ok: true }); assert(!/Bort Person|Hemlig/.test(alltText(v))); assert(!alltText(v).includes(a.id)); lika(v.rader('Anteckningar').map(r => [r.ID, r.Text]), [[b.id, 'kvar']]); assert.equal(v.flik('Personer')._.maxR, 999); kastar(() => v.run('taBort', a.id), /finns inte längre/); });
  test('sista raden går att ta bort fast Google inte vill ta bort alla rader', () => { const [v, p] = medEn(); v.run('anteckna', p.id, 'x'); v.flik('Personer')._.maxR = 2; v.flik('Anteckningar')._.maxR = 2; v.run('taBort', p.id); assert.equal(v.rader('Personer').length, 0); assert.equal(v.post(hel).ok, true); });

  // ---------- slå ihop ----------
  test('slå ihop två personer', () => {
    const v = installerad(); v.post({ ...hel, namn: 'Ida', roller: ['flyer'], nar: ['kvällar'], tal: ['svenska'], ovrigt: 'Först', sprak: 'sv', whatsapp: false }); v.vanta(3600); v.post({ ...hel, namn: 'Ida Andra', telefon: '0405556666', epost: 'test@example.com', roller: ['red', 'flyer'], mote: 'ringa', nar: ['veckoslut'], tal: ['finska'], ovrigt: 'Sedan', alder: '15-17', vardnad: true });
    const [a, b] = personer(v); v.run('spara', b.id, { status: 'Kontaktad', whatsapp: 'Med i gruppen', nasta: 'Ring', nastaDatum: '2027-01-12', ansvarig: 'Teo' }); v.run('anteckna', a.id, 'A1'); v.run('anteckna', b.id, 'B1');
    const s = v.run('slaIhop', a.id, b.id); lika([s.id, s.namn, s.telefon, s.roller, s.nar, s.tal, s.ovrigt, s.status, s.whatsapp, s.nasta, s.nastaDatum, s.ansvarig, s.mote, s.sprak, s.skickat, s.vardnad, s.alder], [a.id, 'Ida', a.telefon, ['red', 'flyer'], ['kvällar', 'veckoslut'], ['svenska', 'finska'], 'Först\nSedan', 'Kontaktad', 'Med i gruppen', 'Ring', '2027-01-12', 'Teo', 'ringa', 'sv', a.skickat, true, '18+']);
    const h = v.run('hamta'); lika(h.personer, [s]); lika(h.anteckningar.map(x => x.id), [a.id, a.id, a.id]); assert.match(h.anteckningar[2].text, /Namn: Ida Andra.*Telefon: 0405556666/); assert(!/E-post/.test(h.anteckningar[2].text)); assert(!alltText(v).includes(b.id)); lika(v.formler(), []);
  });
  test('slå ihop: tomma fält fylls, eget nästa steg behålls helt, likadana ger ingen extra anteckning', () => {
    const v = installerad(); const a = v.run('laggTill', { namn: 'X', epost: 'x@example.com', samtycke: true, nasta: 'Eget', status: 'Nej tack' }), b = v.run('laggTill', { namn: 'X', telefon: '0401234567', ort: 'Esse', samtycke: true, nastaDatum: '2027-03-01', status: 'Aktiv' });
    const s = v.run('slaIhop', a.id, b.id); lika([s.telefon, s.epost, s.ort, s.nasta, s.nastaDatum, s.status], ['0401234567', 'x@example.com', 'Esse', 'Eget', '', 'Nej tack']); assert.match(v.run('hamta').anteckningar[0].text, /Nästa datum: 2027-03-01/);
    const c = v.run('laggTill', { namn: 'X', telefon: '0401234567', samtycke: true }); v.run('slaIhop', a.id, c.id); assert.equal(v.run('hamta').anteckningar.length, 1);
    kastar(() => v.run('slaIhop', a.id, a.id), /två olika/); kastar(() => v.run('slaIhop', a.id, 'borta'), /finns inte längre/); kastar(() => v.run('slaIhop', 'borta', a.id), /finns inte längre/); assert.equal(personer(v).length, 1);
  });
  test('slå ihop åt andra hållet (den som behålls står längre ner)', () => { const v = installerad(); ['A', 'B', 'C'].forEach(n => v.post({ ...hel, namn: n })); const [a, , c] = personer(v); const s = v.run('slaIhop', c.id, a.id); assert.equal(s.namn, 'C'); lika(personer(v).map(x => x.namn), ['B', 'C']); });

  // ---------- inställningar ----------
  test('inställningar: färdiga texter, ändra, tillbaka till det färdiga', () => {
    const v = installerad(); let i = v.run('hamta').installningar; assert.equal(i.mejl, 'direkt'); assert.equal(i.gruppLank, ''); lika(Object.keys(i.mallar), ['sv', 'fi', 'en']); for (const s in i.mallar) { lika(Object.keys(i.mallar[s]), ['grupp', 'red', 'hej']); for (const k in i.mallar[s]) assert(i.mallar[s][k].includes('{namn}')); assert(i.mallar[s].grupp.includes('{lank}')); }
    const fardig = i.mallar.sv.hej; i = v.run('sparaInstallningar', { gruppLank: 'Gå med: https://chat.whatsapp.com/AbC123?mode=x nu', mejl: 'nej', mallar: { sv: { hej: 'Tjena {namn}!', annat: 'x' }, de: { hej: 'x' } } }); assert.equal(i.gruppLank, 'https://chat.whatsapp.com/AbC123?mode=x'); assert.equal(i.mejl, 'nej'); assert.equal(i.mallar.sv.hej, 'Tjena {namn}!'); assert(!('annat' in i.mallar.sv)); assert(!i.mallar.de); lika(v.run('hamta').installningar, i);
    i = v.run('sparaInstallningar', { mallar: { sv: { hej: '' } }, gruppLank: '' }); assert.equal(i.mallar.sv.hej, fardig); assert.equal(i.gruppLank, ''); assert.equal(i.mejl, 'nej');
    for (const [d, re] of [[{ gruppLank: 'javascript:alert(1)' }, /chat\.whatsapp/], [{ gruppLank: 'https://example.com/x' }, /chat\.whatsapp/], [{ gruppLank: 'https://chat.whatsapp.com.example.com/x' }, /chat\.whatsapp/], [{ mejl: 'ibland' }, /mejl/], [{ mallar: { fi: { hej: 'x'.repeat(2001) } } }, /för långt/]]) kastar(() => v.run('sparaInstallningar', d), re); lika(v.run('sparaInstallningar', null), i); v.run('sparaInstallningar', { mallar: { fi: { hej: '"ä€'.repeat(666) } } });
  });

  // ---------- kalkylark som någon har ändrat för hand ----------
  test('flyttade kolumner och egna kolumner', () => {
    const v = installerad(); v.post(hel); const f = v.flik('Personer'), flytta = r => { const x = Array.from({ length: 24 }, (_, i) => r[i]); const [namn] = x.splice(4, 1); x.unshift(namn); x.splice(3, 0, undefined); return x; };
    ['celler', 'format', 'valid'].forEach(k => { f._[k] = f._[k].map(r => r && flytta(r)); }); f._.celler[0][3] = 'Min egen'; f._.celler[1][3] = 'viktigt'; f._.format[1][3] = 'mitt format';
    let p = personer(v)[0]; assert.equal(p.namn, 'Test Person'); assert.equal(p.telefon, '+358 40 123 4567'); v.run('spara', p.id, { namn: 'Nytt Namn', status: 'Aktiv' }); v.post({ ...hel, namn: 'Tvåan', telefon: '0401234567' });
    const r = v.rader('Personer'); lika([r[0].Namn, r[0].Status, r[0]['Min egen'], r[1].Namn, r[1]['Min egen'], r[1].Telefon], ['Nytt Namn', 'Aktiv', 'viktigt', 'Tvåan', '', '0401234567']); assert.equal(f._.format[1][3], 'mitt format'); lika([...v.tabell(f)[0]].slice(0, 5), ['Namn', 'ID', 'Skickat', 'Min egen', 'Status']); assert.equal(f._.format[2][v.tabell(f)[0].indexOf('Telefon')], '@');
    p = personer(v); v.run('slaIhop', p[1].id, p[0].id); assert.match(v.run('hamta').anteckningar[0].text, /Min egen: viktigt/);
  });
  test('rubrik som saknas läggs längst till höger', () => { const v = installerad(); v.post(hel); const f = v.flik('Personer')._; f.celler[0][19] = 'Något eget'; f.celler[0][24] = 'Extra'; f.maxK = 25; assert.equal(personer(v)[0].ansvarig, ''); lika(v.tabell(v.flik('Personer'))[0].slice(24), ['Extra', 'Ansvarig']); assert.equal(v.run('spara', personer(v)[0].id, { ansvarig: 'Mira' }).ansvarig, 'Mira'); assert.equal(v.tabell(v.flik('Personer'))[0].length, 26); });
  test('rubriker med andra versaler och mellanslag känns igen', () => { const v = installerad(); v.post(hel); const f = v.flik('Personer')._; f.celler[0][4] = ' namn '; f.celler[0][5] = 'TELEFON'; assert.equal(personer(v)[0].namn, 'Test Person'); assert.equal(v.tabell(v.flik('Personer'))[0].length, 24); });
  test('rubrikraden borttagen', () => { const v = installerad(); v.post(hel); v.post({ ...hel, namn: 'B' }); const f = v.flik('Personer')._; ['celler', 'format', 'valid'].forEach(k => f[k].splice(0, 1)); lika(personer(v).map(p => p.namn), ['Test Person', 'B']); lika([...v.tabell(v.flik('Personer'))[0]], RUB); f.celler[0] = []; lika(personer(v).map(p => p.namn), ['Test Person', 'B']); });
  test('flikar som har bytt namn eller tagits bort', () => { const v = installerad(); v.post(hel); const id = personer(v)[0].id; v.run('anteckna', id, 'x'); v.flik('Personer')._.namn = 'Folk'; v.flik('Anteckningar')._.namn = 'Noter'; v.nyFlik('Diagram', [], 0, 0, 'OBJECT'); v.run('spara', id, { status: 'Aktiv' }); v.post({ ...hel, namn: 'B' }); assert.equal(v.bok().flikar.length, 3); assert.equal(v.run('hamta').anteckningar.length, 1); v.bok().flikar.splice(1, 1); assert.equal(v.run('hamta').anteckningar.length, 0); assert(v.flik('Anteckningar')); v.run('anteckna', id, 'y'); assert.equal(v.run('hamta').anteckningar.length, 1); });
  test('rader skrivna för hand får ID, och konstiga värden tolkas snällt', () => {
    const v = installerad(); v.post(hel); const f = v.flik('Personer')._;
    v.skrivForHand('Personer', 4, { Namn: 'Hand', Telefon: '0401234567', Roller: 'SKYLTAR; redigerare\nflyer, Baka', Status: ' aktiv', WhatsApp: 'med i Gruppen', 'Nästa datum': '5.2.2027', 'Språk': 'Finska', 'Ålder': '16', Pratar: 'Engelska,svenska' });
    v.skrivForHand('Personer', 6, { 'E-post': 'bara@example.com', Status: 'Ring igen', WhatsApp: 'Ja', 'Nästa datum': 'snart', 'Vårdnadshavare OK': 'x', 'Ålder': '44' }); v.skrivForHand('Personer', 7, { Ort: 'ingen person' });
    const p = personer(v); assert.equal(p.length, 3); assert.equal(new Set(p.map(x => x.id)).size, 3); assert(p.every(x => /^p[0-9a-f]{10}$/.test(x.id)));
    lika([p[1].telefon, p[1].roller, p[1].status, p[1].whatsapp, p[1].nastaDatum, p[1].sprak, p[1].alder, p[1].tal, p[1].kalla, p[1].skickat], ['0401234567', ['red', 'flyer', 'skylt'], 'Aktiv', 'Med i gruppen', '2027-02-05', 'fi', '15-17', ['svenska', 'engelska'], 'Tillagd för hand', '2027-01-10T10:00:00.000Z']);
    lika([p[2].status, p[2].statusText, p[2].whatsapp, p[2].nastaDatum, p[2].vardnad, p[2].alder, p[2].sprak], ['Ny', 'Ring igen', 'Vill vara med', '', true, '18+', 'sv']); lika(personer(v), p); assert.equal(v.rader('Personer')[2].Status, 'Ring igen');
    const s = v.run('spara', p[2].id, { status: 'Ny' }); assert.equal(s.status, 'Ny'); assert(!('statusText' in s)); assert.equal(v.rader('Personer')[2].Status, 'Ny');
    v.run('spara', p[1].id, { roller: ['kor'] }); assert.equal(v.rader('Personer')[1].Roller, 'Körning, Baka');
    v.post({ ...hel, namn: 'Sist' }); assert.equal(f.celler[7][4], 'Sist');
  });
  test('celler som Google har gjort om till tal och datum', () => { const v = installerad(); v.post(hel); const f = v.flik('Personer')._; const D = v.globaler.Date; Object.assign(f.celler[1], { 5: 401234567, 21: new D('2027-02-04T22:00:00Z'), 9: true, 4: 1234, 1: '3.1.2027', 23: 'x' }); let p = personer(v)[0]; lika([p.telefon, p.nastaDatum, p.vardnad, p.namn, p.skickat, p.uppdaterad], ['0401234567', '2027-02-05', true, '1234', '2027-01-03T10:00:00.000Z', '']); f.celler[1][5] = 358401234567; assert.equal(personer(v)[0].telefon, '+358401234567'); f.celler[1][5] = '#ERROR!'; assert.equal(personer(v)[0].telefon, '#ERROR!'); });
  test('datum utan år hamnar nära i dag', () => { const v = varld(), d = t => v.varde('datum_')(t); lika(['5.1.', '5.1', '28.12.', '5/2/27', '05-02-2027', '2027-2-5', '31.2.2027', '', 'x', '12345', '2027-01-05T10:00'].map(d), ['2027-01-05', '2027-01-05', '2027-12-28', '2027-02-05', '2027-02-05', '2027-02-05', '', '', '', '', '2027-01-05']); v.stall('2026-12-29'); lika(['5.1.', '28.12.', '1.6.'].map(d), ['2027-01-05', '2026-12-28', '2027-06-01']); });
  test('kopierad rad får ett eget ID', () => { const v = installerad(); v.post(hel); const id = personer(v)[0].id; v.run('anteckna', id, 'x'); const f = v.flik('Personer')._; f.celler[2] = f.celler[1].slice(); f.celler[2][4] = 'Kopia'; const p = personer(v); assert.equal(p.length, 2); assert.equal(p[0].id, id); assert.notEqual(p[1].id, id); });
  test('hamta läser varje flik en gång och skriver inget', () => { const v = installerad(); v.stall('2027-01-01'); for (let i = 0; i < 300; i++) { v.post({ ...hel, namn: 'P' + i }); v.vanta(30); } v.raknare = {}; const t = Date.now(); assert.equal(personer(v).length, 300); lika([v.raknare.getValues, v.raknare.setValues, v.raknare.las, v.raknare.openById], [2, undefined, undefined, 1]); assert(Date.now() - t < 1500); });
  test('hamta innan något finns', () => { const v = varld(); const h = v.run('hamta'); lika([h.personer, h.anteckningar], [[], []]); assert.equal(v.skapade, 1); });
  test('60 påhittade personer', () => { const v = installerad(); fyll(v, v.klocka.nu); const h = v.run('hamta'); assert.equal(h.personer.length, 60); lika(v.formler(), []); lika(v.fel, []); assert(h.anteckningar.length > 20); assert(h.personer.some(p => p.namn === '=1+1')); });

  // ---------- den äldre versionens kalkylark ----------
  const gammalt = () => { const v = skapaFejk({ idag: '2027-01-05', apostrofITextcell: textcell }); v.ladda(gammalKod, { vm }); return v; };
  const uppgradera = v => { v.stall('2027-01-10'); v.mejl.length = 0; return v.ladda(kod, { vm }); };
  test('den äldre versionens ark tas över: alla svar flyttas en gång', () => {
    const v = gammalt(); v.fn.doGet(); v.post({ ...hel, namn: 'Vill till gruppen' }); v.post({ ...hel, namn: 'Klar redan', telefon: '0401112222', roller: ['red'], mote: 'träffas' }); v.post({ ...hel, namn: 'Utan grupp', whatsapp: false, alder: '15-17', vardnad: true, ovrigt: '=1+1' }); v.post({ ...hel, namn: 'Samma' }); v.post({ ...hel, namn: 'Samma' });
    const f = v.flik('Svar'); f._.celler[2][1] = 'Klar'; f._.celler[0][18] = 'Mina ord'; f._.celler[1][18] = 'Granne'; const gammal = v.egenskaper.ARK; uppgradera(v); v.fn.installera(); v.fn.installera();
    assert.equal(v.egenskaper.ARK, gammal); assert.equal(v.skapade, 1); assert.equal(v.bok().namn, 'Kampanj-CRM (privat)'); lika(v.bok().flikar.map(x => x._.namn), ['Personer', 'Anteckningar', 'Svar']); assert.match(v.logg[0], /flyttade till fliken Personer/); assert.equal(v.klockor.length, 2);
    const h = v.run('hamta'), p = h.personer; lika(p.map(x => [x.namn, x.status, x.whatsapp, x.sprak, x.skickat]).slice(0, 3), [['Vill till gruppen', 'Ny', 'Vill vara med', 'fi', '2027-01-05T10:00:00.000Z'], ['Klar redan', 'Kontaktad', 'Med i gruppen', 'fi', '2027-01-05T10:00:00.000Z'], ['Utan grupp', 'Ny', '', 'fi', '2027-01-05T10:00:00.000Z']]);
    lika([p[1].telefon, p[1].roller, p[1].mote, p[2].alder, p[2].vardnad, p[2].ovrigt, p[2].samtycke], ['0401112222', ['red'], 'träffas', '15-17', true, '=1+1', 'Ja, text 28.12.2026 (version 2, med WhatsApp-gruppen)']); lika(v.formler(), []);
    lika(h.anteckningar.map(a => [a.id === p[0].id ? 0 : a.id === p[1].id ? 1 : -1, a.text]), [[0, 'Från det gamla arket. Mina ord: Granne'], [1, 'Från det gamla arket. Status: Klar']]);
    assert.equal(p.filter(x => x.namn === 'Samma').length, 1, 'exakt likadana rader blir en'); assert.equal(v.tabell(f).slice(1).flat().filter(c => c !== '').length, 0); assert.equal(f._.dold, true);
    v.run('taBort', p[0].id); v.fn.installera(); assert(!/Vill till gruppen/.test(alltText(v)), 'raderad person kommer inte tillbaka');
  });
  test('svar som den gamla versionen skriver efter bytet följer också med', () => { const v = gammalt(); v.fn.doGet(); v.post(hel); uppgradera(v); v.fn.installera(); v.ladda(gammalKod, { vm }); v.vanta(60); v.post({ ...hel, namn: 'Sen' }); v.ladda(kod, { vm }); lika(personer(v).map(p => p.namn), ['Test Person', 'Sen']); lika(personer(v).map(p => p.namn), ['Test Person', 'Sen']); });
  test('avbruten flytt ger inga dubbletter', () => { const v = gammalt(); v.fn.doGet(); v.post(hel); v.post({ ...hel, namn: 'B' }); uppgradera(v); const f = v.flik('Svar'), del = f.deleteRows; f.deleteRows = () => { throw new Error('avbrott'); }; assert.throws(() => v.fn.installera()); f.deleteRows = del; assert(!v.las); v.fn.installera(); lika(personer(v).map(p => p.namn), ['Test Person', 'B']); });
  test('gammalt ark utan installera: svaren och de gamla finns där', () => { const v = gammalt(); v.fn.doGet(); v.post({ ...hel, namn: 'Gammal' }); uppgradera(v); assert.equal(v.post({ ...hel, namn: 'Ny' }).ok, true); lika(personer(v).map(p => p.namn).sort(), ['Gammal', 'Ny']); });
  test('din egen kopia av fliken Personer importeras inte', () => { const v = installerad(); v.post(hel); v.post({ ...hel, namn: 'B' }); v.nyFlik('Kopia av Personer', v.tabell(v.flik('Personer'))); v.egenskaper.GAMLA = '1'; v.run('hamta'); v.fn.installera(); lika(personer(v).map(p => p.namn), ['Test Person', 'B']); assert.equal(v.rader('Kopia av Personer').length, 2); assert.equal(v.flik('Kopia av Personer')._.dold, false); });
  test('ännu äldre rubriker med Kontakt, få kolumner, egna flikar orörda', () => {
    const v = varld(); v.las = true; const b = v.nyBok('Kampanjhjälpare – svar (privat)'); v.las = false; b.flikar.length = 0; const G = ['Skickat', 'Status', 'Roller', 'Egen idé', 'Namn', 'Kontakt', 'Ort', 'Ålder', 'Vårdnadshavare OK', 'Vill prata via', 'Länk', 'Kan hjälpa', 'Pratar', 'Övrigt', 'Formulärets språk', 'Samtycke'];
    v.nyFlik('Svar', [G, ['x', 'Ny', 'Flyers, Dela inlägg', '', 'Gammal Ett', '0401234567', 'Vasa'], ['3.1.2027', 'Ring på måndag', '', '', 'Gammal Två', 'g@example.com', 'Vasa'], ['', '', '', '', '', '', 'bara ort']], 50, 16); v.nyFlik('Egna listan', [['Någon', '040']]); v.nyFlik('Diagram', [], 0, 0, 'OBJECT');
    v.fn.installera(); const h = v.run('hamta'); lika(h.personer.map(p => [p.namn, p.telefon, p.epost, p.roller, p.status, p.skickat]), [['Gammal Ett', '0401234567', '', ['flyer', 'dela'], 'Ny', ''], ['Gammal Två', '', 'g@example.com', [], 'Kontaktad', '2027-01-03T10:00:00.000Z']]); lika(h.anteckningar.map(a => a.text), ['Från det gamla arket. Status: Ring på måndag']);
    lika(v.rader('Egna listan').length, 0); assert.equal(v.tabell(v.flik('Egna listan'))[0][0], 'Någon'); assert.equal(v.rader('Svar')[0].Ort, 'bara ort'); assert.equal(v.flik('Svar')._.dold, false); v.raknare = {}; v.run('hamta'); assert.equal(v.raknare.las, undefined);
  });

  // ---------- radering efter valet ----------
  const full = idag => { const v = installerad(); v.post(hel); v.run('anteckna', personer(v)[0].id, 'x'); v.nyFlik('Egna listan', [['Någon Annan', '040']]); v.nyFlik('Tom'); v.nyFlik('Diagram', [], 0, 0, 'OBJECT'); v.mejl.length = 0; v.stall(idag, 4); return v; };
  test('före datumet raderas inget', () => { const v = full('2027-05-23'), f = kompakt(v); v.fn.raderaNarValetArOver(); assert.equal(kompakt(v), f); assert.equal(v.mejl.length, 0); });
  test('efter datumet töms allt, rubrikerna står kvar, ett enda mejl', () => {
    const v = full('2027-05-24'); v.fn.raderaNarValetArOver(); v.fn.raderaNarValetArOver(); assert(!/Test Person|Annan|"x"/.test(alltText(v))); lika([...v.tabell(v.flik('Personer'))[0]], RUB); lika(v.bok().flikar.filter(f => f.getType() === 'GRID').map(f => f.getLastRow()), [1, 1, 0, 0]); assert.equal(v.mejl.length, 1); assert.match(v.mejl[0].amne, /raderade/); assert(!/Test Person/.test(v.mejl[0].text));
    v.skrivForHand('Personer', 0, { Namn: 'Sen' }); v.stall('2027-06-01', 4); v.fn.raderaNarValetArOver(); assert.equal(v.rader('Personer').length, 0); assert.equal(v.mejl.length, 1); lika(personer(v), []);
  });
  test('öppnas CRM:et efter datumet raderas allt även om klockan har strulat', () => { const v = full('2027-06-02'); lika(personer(v), []); assert(!/Test Person/.test(alltText(v))); });
  test('har du slängt kalkylarket efter raderingen blir det tyst', () => {
    const v = full('2027-05-24'); v.run('sparaInstallningar', { mejl: 'dagligen' }); v.arkTrasigt = true; assert.throws(() => v.fn.raderaNarValetArOver()); v.arkTrasigt = false; v.fn.raderaNarValetArOver(); assert.equal(v.mejl.length, 1); assert.match(v.mejl[0].text, /börjar med Kampanj/);
    v.arkTrasigt = true; v.stall('2027-06-01', 4); v.fn.raderaNarValetArOver(); v.stall('2027-06-01', 17); v.fn.dagligtMejl(); assert.equal(v.mejl.length, 1); assert.equal(v.skapade, 1);
  });
  test('nattens jobb skapar inget ark', () => { const v = varld({ idag: '2027-06-02' }); v.fn.raderaNarValetArOver(); assert.equal(v.skapade, 0); });
}
for (textcell of ['kvar', 'bort']) alla();

// ---------- den byggda filen ----------
test('den byggda filen fungerar och har sidan inuti', () => {
  require('child_process').execFileSync(process.execPath, [KALLA + '/crm/bygg.mjs']); const byggd = fs.readFileSync(KALLA + '/crm/kampanj-crm.gs', 'utf8'), v = skapaFejk({ idag: '2027-01-10' }).ladda(byggd, { vm }); v.fn.installera(); assert(!/Sidan för CRM:et saknas/.test(v.logg.join()));
  const html = v.fn.doGet({}).getContent(); if (fs.existsSync(KALLA + '/crm/crm.html')) assert.equal(html, fs.readFileSync(KALLA + '/crm/crm.html', 'utf8')); assert.equal(v.post(hel).ok, true); assert.equal(personer(v).length, 1);
  assert(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|srcdoc/.test(html), 'sidan ska aldrig göra HTML av text');
});
test('bygget klarar svår text', () => {
  const os = require('os'), m = fs.mkdtempSync(path.join(os.tmpdir(), 'bygg-')); fs.copyFileSync(KALLA + '/crm/bygg.mjs', m + '/bygg.mjs'); fs.writeFileSync(m + '/kod.gs', kod); const svar = '<!doctype html>\r\n<script>const a=`x${1+1}\\n\\u00e5 \\` $& $1 $$ \\${b}`;</script>\u2028\u2029 å🙂 */ \'";\n'; fs.writeFileSync(m + '/crm.html', svar);
  require('child_process').execFileSync(process.execPath, [m + '/bygg.mjs']); const v = skapaFejk({}).ladda(fs.readFileSync(m + '/kampanj-crm.gs', 'utf8'), { vm }); assert.equal(v.fn.doGet({}).getContent(), svar); fs.rmSync(m, { recursive: true });
});
test('koden använder inget som Apps Script saknar', () => { const utan = kod.replace(/\/\/.*$/gm, ''); assert(!/\?\.|\?\?|\.replaceAll\(|\.at\(|structuredClone|setTimeout|\bURL\(|await |async |^import |^export /m.test(utan)); assert.equal((kod.match(/^const SIDA = '';  \/\/ byggs in av bygg\.mjs$/gm) || []).length, 1); assert(!/@gmail|0?40 ?(?!000)\d{3} ?\d{4}/.test(kod)); });

console.log(`\n${ok} rätt, ${miss} fel`); process.exit(miss ? 1 : 0);
