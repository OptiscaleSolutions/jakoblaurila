// KAMPANJ-CRM FÖR JAKOBLAURILA.FI
// Tar emot svaren från formuläret på hemsidan och visar dem i ditt eget CRM. Allt sparas i ett kalkylark i din egen
// Google Drive: "Kampanj-CRM (privat)". Den fullständiga guiden är ett eget dokument. Kort:
//
// 1. Skapa ett nytt projekt på script.google.com, ta bort det som står där, klistra in hela filen kampanj-crm.gs och spara.
// 2. Välj funktionen "installera" uppe i listan, tryck på Kör och godkänn. Loggen berättar vad du gör sedan.
// 3. Implementera två gånger (Implementera > Ny implementering > Webbapp, Kör som: Jag):
//    - Formuläret: Åtkomst "Alla" (inte "Alla som har ett Google-konto"). Den länken ska in på hemsidan.
//    - CRM:et: Åtkomst "Bara jag". Den länken öppnar du själv.
//    Prova formulärets länk i en privat flik, där du inte är inloggad. Där ska det bara stå "Mottagaren fungerar."
// 4. Ny version av filen? Byt ut all kod, spara och kör "installera" en gång till. Gå sedan till Implementera > Hantera
//    implementeringar, tryck på pennan, välj Ny version och Implementera. Gör det för båda. Då ändras inte länkarna.
//    Välj inte Ny implementering, för då får du en ny länk.
//
// Du får gärna skriva i kalkylarket för hand, flytta kolumner och lägga till egna. Ändra bara inte rubrikernas namn.

const VERSION = '2026-12-29b';
const RADERA_EFTER = '2027-05-24'; // från och med den dagen tas inga nya svar emot, och allt raderas på natten. En vecka före löftet på hemsidan (31.5.2027), så att du hinner slänga kalkylarket
// Byt datum och version när samtyckestexten på hemsidan ändras, så att du kan visa vad folk har sagt ja till.
const SAMTYCKE = 'Ja, text 29.12.2026 (version 3, med WhatsApp-gruppen och anteckningar)';
const SIDA = '';  // byggs in av bygg.mjs

const ZON = 'Europe/Helsinki';
const ARKNAMN = 'Kampanj-CRM (privat)';
const MAX = { minut: 60, dag: 1000, mejl: 90 };

const STATUS = ['Ny', 'Kontaktad', 'Aktiv', 'Vilande', 'Nej tack'];
const STEG = ['Ny', 'Kontaktad', 'Vilande', 'Aktiv', 'Nej tack']; // när två rader slås ihop gäller den som står längst till höger
const WHATSAPP = ['', 'Vill vara med', 'Inbjuden', 'Med i gruppen'];
const ROLLER = { red: 'Redigerare', klipp: 'Clipper', post: 'Lägga ut klipp', flyer: 'Flyers', skylt: 'Skyltar', event: 'Evenemang', kor: 'Körning', bjud: 'Bjuda in Jakob', ide: 'Egen idé', allt: 'Allt går', stod: 'Stödgrupp', dela: 'Dela inlägg', mark: 'Plats för skylt', foto: 'Foto och film' };
const NAR = { vardagar: 'vardagar', 'kvällar': 'kvällar', veckoslut: 'veckoslut', 'hemifrån': 'hemifrån', allt: 'allt går' };
const TAL = { svenska: 'svenska', finska: 'finska', engelska: 'engelska' };
const MOTE = { 'träffas': 'träffas', ringa: 'ringa', video: 'videosamtal' };
const SPRAK = { sv: 'svenska', fi: 'finska', en: 'engelska' };
const ALDER = { '15-17': '15-17', '18+': '18+' };

// Flikarna och deras kolumner. max = längsta text som går att spara från CRM:et.
const PERSONER = { namn: 'Personer', falt: {
  id: { rubrik: 'ID', bredd: 95 },
  skickat: { rubrik: 'Skickat', slag: 'tid', bredd: 125 },
  status: { rubrik: 'Status', slag: 'status', bredd: 100 },
  whatsapp: { rubrik: 'WhatsApp', slag: 'whatsapp', bredd: 120 },
  namn: { rubrik: 'Namn', max: 80, bredd: 170 },
  telefon: { rubrik: 'Telefon', max: 40, bredd: 135 },
  epost: { rubrik: 'E-post', max: 120, bredd: 210 },
  ort: { rubrik: 'Ort', max: 80, bredd: 110 },
  alder: { rubrik: 'Ålder', slag: 'val', namn: ALDER, bredd: 60 },
  vardnad: { rubrik: 'Vårdnadshavare OK', slag: 'ja', bredd: 90 },
  roller: { rubrik: 'Roller', slag: 'lista', namn: ROLLER, bredd: 220 },
  ide: { rubrik: 'Egen idé', max: 200, bredd: 200 },
  mote: { rubrik: 'Vill prata via', slag: 'val', namn: MOTE, bredd: 100 },
  lank: { rubrik: 'Länk', max: 300, bredd: 160 },
  nar: { rubrik: 'Kan hjälpa', slag: 'lista', namn: NAR, bredd: 160 },
  tal: { rubrik: 'Pratar', slag: 'lista', namn: TAL, bredd: 140 },
  ovrigt: { rubrik: 'Övrigt', max: 2000, bredd: 260 },
  sprak: { rubrik: 'Språk', slag: 'val', namn: SPRAK, bredd: 80 },
  samtycke: { rubrik: 'Samtycke', bredd: 160 },
  ansvarig: { rubrik: 'Ansvarig', max: 60, bredd: 110 },
  nasta: { rubrik: 'Nästa steg', max: 200, bredd: 200 },
  nastaDatum: { rubrik: 'Nästa datum', slag: 'datum', bredd: 100 },
  kalla: { rubrik: 'Källa', bredd: 120 },
  uppdaterad: { rubrik: 'Uppdaterad', slag: 'tid', bredd: 125 }
} };
const ANTECKNINGAR = { namn: 'Anteckningar', falt: {
  id: { rubrik: 'ID', bredd: 95 },
  tid: { rubrik: 'Tid', slag: 'tid', bredd: 125 },
  text: { rubrik: 'Text', max: 1000, bredd: 600 }
} };
const FAR_ANDRAS = ['status', 'whatsapp', 'ansvarig', 'nasta', 'nastaDatum', 'namn', 'telefon', 'epost', 'ort', 'roller', 'nar', 'tal', 'sprak', 'alder', 'vardnad', 'ide', 'mote', 'lank', 'ovrigt'];

// Färdiga meddelanden. {namn} blir förnamnet och {lank} länken till gruppen. Du kan ändra dem i CRM:et.
const MALLAR = {
  sv: {
    grupp: 'Hej {namn}! Jakob Laurila här. Vad kul att du vill vara med i min stödgrupp på WhatsApp! Gå med här: {lank}\n\nI gruppen berättar jag när jag har lagt ut en ny video, så att du kan gilla, kommentera och dela den. Tack för att du är med!',
    red: 'Hej {namn}! Jakob Laurila här. Vad kul att du vill redigera videor åt mig! Jag lär dig hela systemet, och du bestämmer själv hur mycket du gör. Det är betalt. När passar det att vi pratar? Föreslå gärna en dag och en tid.',
    hej: 'Hej {namn}! Jakob Laurila här. Tack för att du vill hjälpa till i min kampanj, det betyder mycket! Har du tid att prata en stund i veckan? Då berättar jag vad som är på gång, och du får välja vad du vill göra.'
  },
  fi: {
    grupp: 'Hei {namn}! Jakob Laurila tässä. Kiva, että haluat mukaan tukiryhmääni WhatsAppissa! Liity tästä: {lank}\n\nKerron ryhmässä, kun olen julkaissut uuden videon, jotta voit tykätä siitä, kommentoida ja jakaa sitä. Kiitos, että olet mukana!',
    red: 'Hei {namn}! Jakob Laurila tässä. Kiva, että haluat editoida videoita minulle! Opetan sinulle koko systeemin, ja päätät itse, kuinka paljon teet. Saat siitä palkkion. Milloin sinulle sopisi jutella? Ehdota vaikka päivää ja kellonaikaa.',
    hej: 'Hei {namn}! Jakob Laurila tässä. Kiitos, että haluat auttaa kampanjassani, se merkitsee paljon! Ehtisitkö jutella hetken tällä viikolla? Kerron, mitä on tulossa, ja saat valita, mitä haluat tehdä.'
  },
  en: {
    grupp: 'Hi {namn}! This is Jakob Laurila. It’s great that you want to join my supporters’ group on WhatsApp! Join here: {lank}\n\nIn the group I tell you when I have posted a new video, so you can like, comment on and share it. Thank you for being part of this!',
    red: 'Hi {namn}! This is Jakob Laurila. It’s great that you want to edit videos for me! I’ll teach you the whole system, and you decide how much you do. It’s paid. When would be a good time to talk? Feel free to suggest a day and a time.',
    hej: 'Hi {namn}! This is Jakob Laurila. Thank you for wanting to help in my campaign, it means a lot! Do you have time to talk for a bit this week? I’ll tell you what’s coming up, and you can choose what you want to do.'
  }
};

// ---------- Körs för hand, en gång efter varje ny version ----------

function installera() {
  const p = PropertiesService.getScriptProperties();
  let ark, gammalt = '';
  try { ark = ark_(); } catch (err) {
    Utilities.sleep(3000);
    try { ark = ark_(); } catch (err2) {
      // Ett tillfälligt fel hos Google ska inte ge ett nytt, tomt kalkylark. Det skapas bara om du ber om det en gång till.
      const id = p.getProperty('ARK'), cache = CacheService.getScriptCache();
      if (!id) throw err2;
      gammalt = 'https://docs.google.com/spreadsheets/d/' + id;
      if (cache.get('borta') !== id) {
        cache.put('borta', id, 600);
        throw new Error('Kalkylarket går inte att öppna: ' + gammalt + '\nHar du inte slängt det är det troligen ett tillfälligt fel hos Google. Vänta en timme och kör installera igen.\nHar du slängt det kan du ta tillbaka det ur papperskorgen. Vill du hellre ha ett nytt, tomt kalkylark kör du installera en gång till inom tio minuter.');
      }
      p.deleteProperty('ARK');
      try { ark = ark_(); } catch (err3) { p.setProperty('ARK', id); throw err3; }
    }
  }
  let flyttade = 0, provOk = false;
  medLas_(() => {
    if (/^Kampanjhjälpare/.test(ark.getName())) ark.rename(ARKNAMN);
    ordnad_(ark, PERSONER); ordnad_(ark, ANTECKNINGAR);
    flyttade = flyttaGamla_(ark);
    gerId_(ordnad_(ark, PERSONER));
    provOk = prov_(ark);
  });
  klockor_();
  console.log([
    'Klart! Kalkylarket "' + ark.getName() + '" finns i din Google Drive:', ark.getUrl(), '',
    flyttade ? flyttade + ' svar från det gamla arket är flyttade till fliken Personer.' : '',
    gammalt ? 'Obs! Det förra kalkylarket gick inte att öppna, så ett nytt är skapat. Finns det förra kvar måste du själv slänga det efter valet: ' + gammalt : '',
    provOk ? '' : 'Obs! Provet av hur Google sparar telefonnummer gav fel svar. Kontrollera att numren ser rätt ut i kalkylarket.',
    SIDA ? '' : 'Obs! Sidan för CRM:et saknas. Klistra in filen kampanj-crm.gs, inte kod.gs.',
    agare_() ? '' : 'Obs! Google berättar inte för skriptet vem du är, och då går CRM:et inte att öppna. Kör installera en gång till och godkänn allt.', '',
    'Första gången: gör två implementeringar (Implementera > Ny implementering > Webbapp, Kör som: Jag).',
    '1. Formuläret. Åtkomst: Alla. Den länken ska in på hemsidan. Prova den i en privat flik: där ska det bara stå "Mottagaren fungerar."',
    '2. CRM:et. Åtkomst: Bara jag. Den länken öppnar du själv, till exempel från hemskärmen på telefonen.', '',
    'Har du redan länkarna? Välj Implementera > Hantera implementeringar, pennan, Ny version och Implementera. Gör det för båda.'
  ].filter((r, i, alla) => r || (i && alla[i - 1])).join('\n'));
}

// Provar på en egen flik att Google sparar text precis som den är, och tar sedan bort fliken.
function prov_(ark) {
  const svar = ['0400000000', '+358 40 000 0000', '=1+1', '15-17', "'hej"];
  const flik = ark.insertSheet(ledigtNamn_(ark, 'Prov'));
  try {
    const plats = flik.getRange(1, 1, 1, svar.length);
    skriv_(plats, [svar], [svar.map(() => '@')]);
    SpreadsheetApp.flush();
    return JSON.stringify(plats.getValues()[0]) === JSON.stringify(svar);
  } finally { ark.deleteSheet(flik); }
}

// Ser till att nattens radering och det dagliga mejlet körs, en gång var.
function klockor_() {
  const timmar = { raderaNarValetArOver: 4, dagligtMejl: 17 }, finns = {};
  ScriptApp.getProjectTriggers().forEach(t => {
    const namn = t.getHandlerFunction();
    if (finns[namn] && timmar[namn]) ScriptApp.deleteTrigger(t);
    finns[namn] = true;
  });
  Object.keys(timmar).filter(namn => !finns[namn]).forEach(namn => {
    ScriptApp.newTrigger(namn).timeBased().everyDays(1).atHour(timmar[namn]).nearMinute(5).inTimezone(ZON).create();
  });
}

// ---------- Hemsidans formulär och CRM:ets sida ----------

function doPost(e) {
  let svar;
  try {
    taEmot_(e && e.postData && e.postData.contents);
    svar = { ok: true };
  } catch (err) {
    if (!err.visa) { console.error(err); varna_('Ett svar från formuläret kunde inte sparas', 'Någon försökte skicka formuläret, men svaret kunde inte sparas. Personen fick veta det och kan försöka igen. Prova formuläret själv. Går det inte, kör funktionen installera på script.google.com.'); }
    svar = { ok: false, fel: err.visa ? err.message : 'Det gick inte att spara svaret' };
  }
  return ContentService.createTextOutput(JSON.stringify(svar)).setMimeType(ContentService.MimeType.JSON);
}

// Bara du ser CRM:et. Alla andra får en rad text.
function doGet() {
  if (!agare_()) return ContentService.createTextOutput('Mottagaren fungerar.');
  try {
    const url = ScriptApp.getService().getUrl(), p = PropertiesService.getScriptProperties();
    if (/\/exec$/.test(url || '') && p.getProperty('CRM') !== url) p.setProperty('CRM', url); // till mejlen
  } catch (err) { console.error(err); }
  return HtmlService.createHtmlOutput(SIDA || '<p>Sidan saknas. Klistra in filen kampanj-crm.gs, inte kod.gs.</p>')
    .setTitle('Kampanj-CRM').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function taEmot_(kropp) {
  let d = null;
  try { if (String(kropp).length <= 20000) d = JSON.parse(kropp); } catch (err) { /* inte JSON */ }
  d = d || {};
  if (d.hp) return; // robotar fyller i det dolda fältet
  const val = (v, namn) => [].concat(v || []).filter((x, i, alla) => typeof x === 'string' && har_(namn, x) && alla.indexOf(x) === i);
  const roller = val(d.roller, ROLLER), whatsapp = d.whatsapp === true;
  const namn = text_(d.namn, 80), telefon = text_(d.telefon, 41), epost = text_(d.epost, 121), ort = text_(d.ort, 80);
  const alderOk = d.alder === '18+' || (d.alder === '15-17' && d.vardnad === true);
  if (!(roller.length || whatsapp) || !namn || !telefonOk_(telefon) || !epostOk_(epost) || !ort || !alderOk || d.samtycke !== true) throw fel_('Ofullständigt svar');
  if (idag_() >= RADERA_EFTER) throw fel_('Kampanjen är slut och inga nya svar sparas');

  const video = roller.includes('klipp') || roller.includes('red');
  const person = {
    status: 'Ny', whatsapp: whatsapp ? 'Vill vara med' : '', namn, telefon, epost, ort, alder: d.alder, vardnad: d.alder === '15-17',
    roller, ide: roller.includes('ide') ? text_(d.ide, 200) : '', mote: video && typeof d.mote === 'string' && har_(MOTE, d.mote) ? d.mote : '', lank: video ? text_(d.lank, 300) : '',
    nar: val(d.nar, NAR), tal: val(d.tal, TAL), ovrigt: text_(d.ovrigt, 300), sprak: typeof d.sprak === 'string' && har_(SPRAK, d.sprak) ? d.sprak : 'sv',
    samtycke: SAMTYCKE, ansvarig: '', nasta: '', nastaDatum: '', kalla: 'Hemsidan'
  };
  const nyckel = 'svar' + hash_(JSON.stringify(person)), cache = CacheService.getScriptCache();
  if (cache.get(nyckel)) return; // samma svar en gång till inom två minuter
  raknaSvar_(cache, false); // en flod av svar stoppas redan här, så att den inte håller låset upptaget för dig
  const ark = ark_();
  let mejla = false, sista = false;
  medLas_(() => {
    if (cache.get(nyckel)) return;
    const antal = raknaSvar_(cache, true);
    nyRad_(ordnad_(ark, PERSONER), person);
    SpreadsheetApp.flush(); // allt ska vara sparat innan svaret räknas som mottaget
    cache.put(nyckel, '1', 120);
    mejla = installningar_().mejl === 'direkt' && antal.mejl < MAX.mejl;
    if (mejla) { antal.mejl++; sista = antal.mejl === MAX.mejl; }
    PropertiesService.getScriptProperties().setProperty('DAGENS', JSON.stringify(antal));
  });
  if (!mejla) return;
  try { // namnet står först i ämnesraden, så att det syns i notisen på telefonen. Nummer och e-post står bara i CRM:et
    const vill = [whatsapp && 'vara med i WhatsApp-gruppen', video && 'redigera videor'].filter(Boolean);
    mejla_(namn + ' vill ' + (vill.length ? vill.join(' och ') : 'hjälpa till i kampanjen'),
      namn + ' har fyllt i formuläret på hemsidan.\n'
      + (video ? 'Kom överens om en tid att prata om redigeringen.\n' : '')
      + (sista ? 'Det här är dagens sista mejl. Kommer det fler svar i dag ser du dem i CRM:et.\n' : ''), ark);
  } catch (err) { console.error(err); } // svaret är redan sparat
}

// Dagens siffror står i en egenskap, för cachen glömmer efter sex timmar.
function dagens_() {
  let antal = null;
  try { antal = JSON.parse(PropertiesService.getScriptProperties().getProperty('DAGENS')); } catch (err) { /* börja om */ }
  return antal && antal.dag === idag_() ? antal : { dag: idag_(), svar: 0, mejl: 0 };
}

// Stoppar bara om det kommer orimligt många svar på en gång. rakna = svaret sparas nu (med lås), annars bara en koll.
function raknaSvar_(cache, rakna) {
  const antal = dagens_(), minut = 'minut' + Math.floor(Date.now() / 60000), denna = Number(cache.get(minut)) || 0;
  if (denna >= MAX.minut || antal.svar >= MAX.dag) throw fel_('För många svar just nu. Försök igen om en stund.');
  if (!rakna) return antal;
  cache.put(minut, String(denna + 1), 120);
  antal.svar++;
  if (antal.svar >= MAX.dag) varna_('Formuläret är stoppat för i dag', 'Det har kommit ' + MAX.dag + ' svar i dag, och nu stoppas nya. Öppna CRM:et och se om svaren är riktiga. När du gör det börjar räkningen om, och formuläret tar emot svar igen.\nSkräp blir du snabbast av med om du tar bort raderna i kalkylarket.');
  else if (denna + 1 >= MAX.minut) varna_('Ovanligt många svar från formuläret', 'Det har kommit så många svar på kort tid att nya stoppas en stund. Titta i CRM:et om svaren ser riktiga ut.');
  return antal;
}

// ---------- Det som CRM:ets sida använder ----------

function hamta() {
  return api_(() => {
    if (idag_() >= RADERA_EFTER) raderaNarValetArOver();
    const ark = ark_(), gamla = PropertiesService.getScriptProperties().getProperty('GAMLA') && gamlaFlikar_(ark).length;
    let l = las_(ark, PERSONER), a = las_(ark, ANTECKNINGAR);
    if (!l || !a || l.saknas.length || a.saknas.length || gamla || utanId_(l).length) {
      medLas_(() => {
        ordnad_(ark, PERSONER); ordnad_(ark, ANTECKNINGAR);
        flyttaGamla_(ark);
        gerId_(ordnad_(ark, PERSONER));
      });
      l = las_(ark, PERSONER); a = las_(ark, ANTECKNINGAR);
    }
    const antal = dagens_(); // har dagens gräns stoppat formuläret öppnas det igen när du tittar in
    if (antal.svar >= MAX.dag) PropertiesService.getScriptProperties().setProperty('DAGENS', JSON.stringify(Object.assign(antal, { svar: 0 })));
    return {
      personer: l.rader.slice(1).filter(rad => finns_(l, rad)).map(rad => person_(l, rad)),
      anteckningar: a.rader.slice(1).map(rad => anteckning_(a, rad)).filter(x => x.id && x.text),
      installningar: installningar_(), nu: new Date().toISOString(), arkUrl: ark.getUrl(), version: VERSION
    };
  });
}

function spara(id, andringar) {
  return api_(() => andra_(ark => {
    const l = ordnad_(ark, PERSONER), i = radFor_(l, id), fore = person_(l, l.rader[i]);
    const nytt = granska_(andringar, fore);
    if (('telefon' in nytt || 'epost' in nytt) && !Object.assign({}, fore, nytt).telefon && !Object.assign({}, fore, nytt).epost) throw fel_('Det behövs ett telefonnummer eller en e-postadress.');
    if (!Object.keys(nytt).length) return fore;
    return skrivPerson_(l, i, nytt);
  }));
}

function anteckna(id, text) {
  return api_(() => andra_(ark => {
    const t = text_(text, 1001);
    if (!t) throw fel_('Skriv något först.');
    if (t.length > 1000) throw fel_('Anteckningen är för lång. Den får ha högst 1 000 tecken.');
    const l = ordnad_(ark, PERSONER);
    const rad = { id: txt_(l.rader[radFor_(l, id)][l.kol.id]), tid: nu_(), text: t }, a = ordnad_(ark, ANTECKNINGAR);
    skrivRader_(a, ledigRad_(a), [rad]);
    return { id: rad.id, tid: rad.tid.toISOString(), text: t };
  }));
}

function laggTill(person) {
  return api_(() => andra_(ark => {
    const p = person || {}, delar = {};
    if (p.samtycke !== true) throw fel_('Fråga först om personen vill att du sparar uppgifterna.');
    FAR_ANDRAS.filter(f => p[f] !== undefined && p[f] !== null).forEach(f => { delar[f] = p[f]; });
    const tom = { status: 'Ny', whatsapp: '', namn: '', telefon: '', epost: '', ort: '', alder: '', vardnad: false, roller: [], ide: '', mote: '', lank: '', nar: [], tal: [], ovrigt: '', sprak: 'sv', ansvarig: '', nasta: '', nastaDatum: '' };
    const ny = Object.assign({}, tom, granska_(delar, tom));
    if (!ny.namn) throw fel_('Skriv ett namn.');
    if (!ny.telefon && !ny.epost) throw fel_('Det behövs ett telefonnummer eller en e-postadress.');
    ny.samtycke = 'Ja, har sagt ja till att sparas (tillagd för hand ' + Utilities.formatDate(new Date(), ZON, 'd.M.yyyy') + ')';
    ny.kalla = 'Tillagd för hand';
    const l = ordnad_(ark, PERSONER);
    return person_(l, omlast_(l, nyRad_(l, ny)));
  }));
}

function taBort(id) {
  return api_(() => andra_(ark => {
    const l = ordnad_(ark, PERSONER), i = radFor_(l, id), a = ordnad_(ark, ANTECKNINGAR);
    raderaRader_(a.flik, raderFor_(a, id));
    raderaRader_(l.flik, [i + 1]);
    return { ok: true };
  }));
}

function slaIhop(behallId, bortId) {
  return api_(() => andra_(ark => {
    if (txt_(behallId) === txt_(bortId)) throw fel_('Välj två olika personer.');
    const l = ordnad_(ark, PERSONER), a = ordnad_(ark, ANTECKNINGAR);
    const i = radFor_(l, behallId), j = radFor_(l, bortId), kvar = person_(l, l.rader[i]), bort = person_(l, l.rader[j]);
    const nytt = {}, olika = [];
    Object.keys(PERSONER.falt).filter(f => !['id', 'uppdaterad', 'kalla'].includes(f)).forEach(f => {
      const slag = PERSONER.falt[f].slag, x = kvar[f], y = bort[f];
      if (slag === 'lista') nytt[f] = Object.keys(PERSONER.falt[f].namn).filter(k => x.includes(k) || y.includes(k));
      else if (slag === 'status') nytt[f] = STEG[Math.max(STEG.indexOf(x), STEG.indexOf(y))];
      else if (slag === 'whatsapp') nytt[f] = WHATSAPP[Math.max(WHATSAPP.indexOf(x), WHATSAPP.indexOf(y))];
      else if (slag === 'ja') nytt[f] = x || y;
      else if (slag === 'tid') nytt[f] = [x, y].filter(Boolean).sort()[0] || '';
      else if (f === 'nasta' || f === 'nastaDatum') nytt[f] = kvar.nasta || kvar.nastaDatum ? x : y; // steget och datumet hör ihop
      else if (f === 'ovrigt') nytt[f] = x && y && x !== y ? x + '\n' + y : x || y;
      else nytt[f] = x || y;
      if (!['lista', 'status', 'whatsapp', 'ja', 'tid'].includes(slag) && !['ovrigt', 'sprak', 'samtycke'].includes(f) && y && y !== nytt[f]) olika.push(PERSONER.falt[f].rubrik + ': ' + tillCell_(f, y, ''));
    });
    // Det som skiljer sig och egna kolumner sparas som en anteckning, så att inget försvinner.
    egna_(l).filter(k => txt_(l.rader[j][k])).forEach(k => olika.push(txt_(l.rader[0][k]) + ': ' + txt_(l.rader[j][k])));
    if (nytt.skickat) nytt.skickat = new Date(nytt.skickat);
    raderFor_(a, bort.id).forEach(nr => skrivRader_(a, nr, [{ id: kvar.id }]));
    if (olika.length) skrivRader_(a, ledigRad_(a), [{ id: kvar.id, tid: nu_(), text: 'Från den andra raden när två slogs ihop. ' + olika.join('. ') }]);
    const klar = skrivPerson_(l, i, nytt);
    raderaRader_(l.flik, [j + 1]);
    return klar;
  }));
}

function sparaInstallningar(delar) {
  return api_(() => andra_(() => {
    const d = delar || {}, p = PropertiesService.getScriptProperties(), nya = {}, bort = [];
    if (d.gruppLank !== undefined) {
      const l = text_(d.gruppLank, 1000), hittad = /https:\/\/(chat\.whatsapp\.com|(www\.)?whatsapp\.com|wa\.me)\/[^\s"'<>]+/.exec(l); // det går bra att klistra in hela inbjudan
      if (l && (!hittad || hittad[0].length > 300)) throw fel_('Länken till gruppen ska börja med https://chat.whatsapp.com/');
      nya.GRUPPLANK = hittad ? hittad[0] : '';
    }
    if (d.mejl !== undefined) {
      if (!['direkt', 'dagligen', 'nej'].includes(d.mejl)) throw fel_('Välj hur ofta du vill få mejl.');
      nya.MEJL = d.mejl;
    }
    const m = d.mallar || {};
    Object.keys(MALLAR).filter(s => m[s]).forEach(s => Object.keys(MALLAR[s]).filter(k => m[s][k] !== undefined).forEach(k => {
      const t = text_(m[s][k], 2001), nyckel = 'MALL_' + s + '_' + k;
      if (t.length > 2000) throw fel_('Meddelandet är för långt. Det får ha högst 2 000 tecken.');
      if (!t || t === MALLAR[s][k]) bort.push(nyckel); else nya[nyckel] = t; // tomt = tillbaka till den färdiga texten
    }));
    if (Object.keys(nya).length) p.setProperties(nya);
    bort.forEach(nyckel => p.deleteProperty(nyckel));
    return installningar_();
  }));
}

// ---------- Körs av klockan ----------

// En gång per dag vid 17-tiden, om du har valt det. Bara antal, inga namn.
function dagligtMejl() {
  const p = PropertiesService.getScriptProperties(), dag = idag_();
  if (dag >= RADERA_EFTER || installningar_().mejl !== 'dagligen' || p.getProperty('DAGLIGT') === dag || Number(Utilities.formatDate(new Date(), ZON, 'H')) < 12) return;
  const ark = ark_(), l = las_(ark, PERSONER);
  if (!l) return;
  const alla = l.rader.slice(1).filter(rad => finns_(l, rad)).map(rad => person_(l, rad)).filter(x => x.status !== 'Nej tack');
  const antal = fn => alla.filter(fn).length, rad = (n, en, flera) => n ? '- ' + n + ' ' + (n === 1 ? en : flera) + '\n' : '';
  const text = rad(antal(x => x.status === 'Ny'), 'ny person att höra av dig till', 'nya personer att höra av dig till')
    + rad(antal(x => x.whatsapp === 'Vill vara med'), 'person att bjuda in till WhatsApp-gruppen', 'personer att bjuda in till WhatsApp-gruppen')
    + rad(antal(x => x.nastaDatum && x.nastaDatum <= dag), 'nästa steg som är inplanerat till i dag eller tidigare', 'nästa steg som är inplanerade till i dag eller tidigare');
  if (!text) return;
  p.setProperty('DAGLIGT', dag);
  mejla_('Att göra i kampanjen i dag', 'Det här väntar på dig:\n' + text, ark);
}

// Varje natt. När valet är över töms alla flikar, också de från äldre versioner och de som du har gjort själv.
function raderaNarValetArOver() {
  if (idag_() < RADERA_EFTER) return;
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ARK')) return;
  const kanda = rubriker_(PERSONER).concat(rubriker_(ANTECKNINGAR)).map(norm_);
  let ark, tomda = 0;
  try { ark = ark_(); } catch (err) {
    if (p.getProperty('RADERAT')) return; // du har slängt kalkylarket, som mejlet bad dig om
    throw err;
  }
  medLas_(() => vanligaFlikar_(ark).forEach(f => {
    const rader = f.getLastRow(), kolumner = f.getLastColumn();
    if (rader < 1 || kolumner < 1) return;
    const forsta = f.getRange(1, 1, 1, kolumner).getValues()[0].filter(c => kanda.includes(norm_(c))).length > 1 ? 2 : 1; // rubrikraden får stå kvar
    if (rader < forsta) return;
    f.getRange(forsta, 1, rader - forsta + 1, kolumner).clearContent().clearNote();
    tomda++;
  }));
  if (!tomda || p.getProperty('RADERAT')) return;
  p.setProperty('RADERAT', idag_());
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Uppgifterna om kampanjhjälparna är raderade',
    'Valet är över och alla flikar i kalkylarket är tömda. Släng också hela kalkylarket och töm papperskorgen, för gamla versioner kan finnas kvar i det:\n' + ark.getUrl()
    + '\n\nMejlen om nya anmälningar har namn i sig. Sök på "fyllt i formuläret på hemsidan" i din Gmail, radera dem och töm papperskorgen.'
    + '\n\nHar du sparat kontakter i telefonen som börjar med Kampanj ska de också bort.');
}

// ---------- Kalkylarket ----------

// Öppnar kalkylarket. Första gången skapas det.
function ark_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ARK')) medLas_(() => {
    if (p.getProperty('ARK')) return;
    const ny = SpreadsheetApp.create(ARKNAMN);
    ny.setSpreadsheetTimeZone(ZON);
    skapaFlik_(ny, PERSONER, ny.getSheets()[0].setName(PERSONER.namn));
    skapaFlik_(ny, ANTECKNINGAR);
    klockor_();
    p.setProperty('ARK', ny.getId());
  });
  return SpreadsheetApp.openById(p.getProperty('ARK'));
}

// Vanliga flikar. En flik med bara ett diagram har inga celler och hoppas över.
function vanligaFlikar_(ark) {
  return ark.getSheets().filter(f => f.getType() === SpreadsheetApp.SheetType.GRID);
}

function ledigtNamn_(ark, namn) {
  const upptagna = ark.getSheets().map(f => norm_(f.getName()));
  let ledigt = namn;
  for (let nr = 2; upptagna.includes(norm_(ledigt)); nr++) ledigt = namn + ' ' + nr;
  return ledigt;
}

// Hittar fliken på namnet. Har den bytt namn känns den igen på rubrikerna.
function hittaFlik_(ark, vad) {
  const flikar = vanligaFlikar_(ark), viktiga = Object.keys(vad.falt).filter(f => ['id', 'namn', 'telefon', 'tid', 'text'].includes(f)).map(f => norm_(vad.falt[f].rubrik));
  return flikar.find(f => norm_(f.getName()) === norm_(vad.namn))
    || flikar.find(f => { const r = f.getDataRange().getValues()[0].map(norm_); return viktiga.every(v => r.includes(v)); }) || null;
}

function skapaFlik_(ark, vad, flik) {
  const f = flik || ark.insertSheet(ledigtNamn_(ark, vad.namn), vad === PERSONER ? 0 : 1), nycklar = Object.keys(vad.falt), rader = f.getMaxRows() - 1;
  const saknas = nycklar.length - f.getMaxColumns();
  if (saknas > 0) f.insertColumnsAfter(f.getMaxColumns(), saknas);
  f.getRange(1, 1, 1, nycklar.length).setValues([rubriker_(vad)]).setFontWeight('bold');
  f.setFrozenRows(1);
  nycklar.forEach((falt, i) => {
    f.setColumnWidth(i + 1, vad.falt[falt].bredd);
    f.getRange(2, i + 1, rader, 1).setNumberFormat(format_(vad.falt[falt])); // textformat gör att +358 och nollan i 040 finns kvar också när du skriver för hand
  });
  f.getRange(2, 1, rader, nycklar.length).setVerticalAlignment('top').setWrapStrategy(vad === PERSONER ? SpreadsheetApp.WrapStrategy.CLIP : SpreadsheetApp.WrapStrategy.WRAP);
  if (vad !== PERSONER) return f;
  const kolumn = falt => f.getRange(2, nycklar.indexOf(falt) + 1, rader, 1);
  const lista = varden => SpreadsheetApp.newDataValidation().requireValueInList(varden, true).setAllowInvalid(true).build();
  kolumn('status').setDataValidation(lista(STATUS));
  kolumn('whatsapp').setDataValidation(lista(WHATSAPP.filter(Boolean)));
  const farg = (falt, varde, bakgrund) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(varde).setBackground(bakgrund).setRanges([kolumn(falt)]).build();
  f.setConditionalFormatRules([farg('status', 'Ny', '#FFF2CC'), farg('whatsapp', 'Vill vara med', '#D9EAD3')]);
  return f;
}

// Läser en hel flik på en gång. kol säger var varje fält står, räknat från noll. Kolumnerna hittas på rubriken.
function las_(ark, vad) {
  const flik = hittaFlik_(ark, vad);
  if (!flik) return null;
  const rader = flik.getDataRange().getValues(), rubriker = rader[0].map(norm_), kol = {}, saknas = [];
  Object.keys(vad.falt).forEach(f => { const i = rubriker.indexOf(norm_(vad.falt[f].rubrik)); if (i < 0) saknas.push(f); else kol[f] = i; });
  return { vad, flik, rader, kol, saknas, zon: ark.getSpreadsheetTimeZone() };
}

// Som las_, men skapar fliken och rubriker som saknas. Används bara med lås.
function ordnad_(ark, vad) {
  let l = las_(ark, vad);
  if (!l) {
    skapaFlik_(ark, vad);
    PropertiesService.getScriptProperties().setProperty('GAMLA', '1'); // arket kan vara från den äldre versionen: se flyttaGamla_
    l = las_(ark, vad);
  }
  if (!l.saknas.length) return l;
  const f = l.flik, nycklar = Object.keys(vad.falt);
  let nya = l.saknas, start = l.rader[0].length + 1;
  if (nya.length === nycklar.length) { // hela rubrikraden är borta
    if (l.rader[0].some(c => txt_(c))) f.insertRowBefore(1);
    start = 1;
  }
  const extra = start + nya.length - 1 - f.getMaxColumns();
  if (extra > 0) f.insertColumnsAfter(f.getMaxColumns(), extra);
  f.getRange(1, start, 1, nya.length).setNumberFormat('@').setValues([nya.map(k => vad.falt[k].rubrik)]).setFontWeight('bold');
  if (start > 1) nya.forEach((k, i) => f.getRange(2, start + i, f.getMaxRows() - 1, 1).setNumberFormat(format_(vad.falt[k])));
  f.setFrozenRows(1);
  return las_(ark, vad);
}

// Skriver text precis som den är. Apostrofen först gör att inget blir en formel, ett tal eller ett datum. Den fungerar säkert bara
// i en vanlig cell, så textformatet sätts efteråt.
function skriv_(plats, rader, format) {
  plats.setNumberFormat('General');
  plats.setValues(rader.map(rad => rad.map(v => typeof v === 'string' && v ? "'" + v : v)));
  plats.setNumberFormats(format);
}

// Skriver fälten i flera rader under varandra. Bara de fälten rörs, inte dina egna kolumner.
function skrivRader_(l, radnr, lista) {
  const falt = Object.keys(lista[0]).sort((a, b) => l.kol[a] - l.kol[b]);
  for (let i = 0, j; i < falt.length; i = j) {
    for (j = i + 1; j < falt.length && l.kol[falt[j]] === l.kol[falt[j - 1]] + 1;) j++;
    const del = falt.slice(i, j), format = del.map(f => format_(l.vad.falt[f]));
    skriv_(l.flik.getRange(radnr, l.kol[del[0]] + 1, lista.length, del.length), lista.map(rad => del.map(f => rad[f])), lista.map(() => format));
  }
}

function ledigRad_(l, antal) {
  let n = l.rader.length;
  while (n > 1 && !Object.keys(l.kol).some(f => txt_(l.rader[n - 1][l.kol[f]]))) n--;
  const saknas = n + (antal || 1) - l.flik.getMaxRows();
  if (saknas > 0) l.flik.insertRowsAfter(l.flik.getMaxRows(), saknas + 100);
  return n + 1;
}

// Tar bort hela rader. Google vägrar ta bort den sista raden under rubrikerna, därför kan en tom rad behövas.
function raderaRader_(flik, nummer) {
  if (!nummer.length) return;
  if (flik.getMaxRows() - nummer.length <= Math.max(1, flik.getFrozenRows())) flik.insertRowsAfter(flik.getMaxRows(), 1);
  const nr = nummer.slice().sort((a, b) => b - a);
  for (let i = 0, j; i < nr.length; i = j) {
    for (j = i + 1; j < nr.length && nr[j] === nr[j - 1] - 1;) j++;
    flik.deleteRows(nr[j - 1], j - i);
  }
}

// Lägger till en person och ger radens nummer.
function nyRad_(l, person) {
  const tid = nu_(), rad = { id: nyttId_(l), skickat: tid };
  Object.keys(person).forEach(f => { rad[f] = tillCell_(f, person[f], ''); });
  rad.uppdaterad = tid;
  const nr = ledigRad_(l);
  skrivRader_(l, nr, [rad]);
  return nr;
}

function skrivPerson_(l, i, nytt) {
  const rad = {};
  Object.keys(nytt).forEach(f => { rad[f] = arDatum_(nytt[f]) ? nytt[f] : tillCell_(f, nytt[f], l.rader[i][l.kol[f]]); });
  rad.uppdaterad = nu_();
  skrivRader_(l, i + 1, [rad]);
  return person_(l, omlast_(l, i + 1));
}

function omlast_(l, radnr) {
  return l.flik.getRange(radnr, 1, 1, l.rader[0].length).getValues()[0];
}

function radFor_(l, id) {
  const i = txt_(id) ? l.rader.findIndex((rad, nr) => nr && txt_(rad[l.kol.id]) === txt_(id)) : -1;
  if (i < 0) throw fel_('Personen finns inte längre i kalkylarket. Ladda om sidan.');
  return i;
}

function raderFor_(l, id) {
  return l.rader.map((rad, i) => i && txt_(rad[l.kol.id]) === txt_(id) ? i + 1 : 0).filter(Boolean);
}

function egna_(l) {
  const vara = Object.keys(l.kol).map(f => l.kol[f]);
  return l.rader[0].map((c, k) => k).filter(k => !vara.includes(k));
}

// En rad räknas som en person om det går att se vem det är.
function finns_(l, rad) {
  const c = f => txt_(rad[l.kol[f]]);
  return !!(c('namn') || c('telefon') || c('epost') || (c('id') && ['ort', 'roller', 'ide', 'ovrigt', 'nasta'].some(c)));
}

// Personer som du har skrivit direkt i kalkylarket saknar ID, och kopierade rader har samma ID som originalet.
function utanId_(l) {
  const sedda = {};
  return l.rader.map((rad, i) => {
    if (!i || !finns_(l, rad)) return 0;
    const id = 'x' + txt_(rad[l.kol.id]);
    if (id !== 'x' && !sedda[id]) { sedda[id] = true; return 0; }
    return i;
  }).filter(Boolean);
}

function gerId_(l) {
  utanId_(l).forEach(i => {
    const c = f => txt_(l.rader[i][l.kol[f]]), ny = { id: nyttId_(l) };
    if (!c('skickat')) ny.skickat = nu_();
    if (!c('status')) ny.status = 'Ny';
    if (!c('kalla')) ny.kalla = 'Tillagd för hand';
    skrivRader_(l, i + 1, [ny]);
    l.rader[i][l.kol.id] = ny.id;
  });
}

function nyttId_(l) {
  const upptagna = l.rader.map(rad => txt_(rad[l.kol.id]));
  let id;
  do { id = 'p' + Utilities.getUuid().replace(/-/g, '').slice(0, 10); } while (upptagna.includes(id));
  return id;
}

// Flikar från den äldre versionen som det finns svar i. Den kan skriva fler svar ända tills den nya versionen är implementerad.
// En flik med ID är inte från den, utan din egen kopia av Personer. Den lämnas i fred.
function gamlaFlikar_(ark) {
  const nya = [PERSONER, ANTECKNINGAR].map(v => hittaFlik_(ark, v)).filter(Boolean).map(f => f.getSheetId());
  return vanligaFlikar_(ark).filter(f => !nya.includes(f.getSheetId()) && f.getLastRow() > 1).map(flik => {
    const rader = flik.getDataRange().getValues();
    return { flik, rader, rubriker: rader[0].map(norm_) };
  }).filter(g => !g.rubriker.includes('id') && ['skickat', 'namn', 'samtycke'].every(r => g.rubriker.includes(r))
    && g.rader.some((rad, i) => i && g.rubriker.some((r, k) => ['namn', 'telefon', 'e-post', 'kontakt'].includes(r) && txt_(rad[k]))));
}

// Flyttar svaren från den äldre versionens flikar till Personer. ID:t räknas ut av radens innehåll, så att en rad inte kan komma med
// två gånger om något avbryts. Det som inte har en egen kolumn blir en anteckning.
function flyttaGamla_(ark) {
  const gamla = gamlaFlikar_(ark);
  if (!gamla.length) return 0;
  const l = las_(ark, PERSONER), a = ordnad_(ark, ANTECKNINGAR), personer = [], noter = [], klara = [];
  const upptagna = l.rader.map(rad => txt_(rad[l.kol.id])), falt = Object.keys(PERSONER.falt);
  gamla.forEach(g => {
    const flyttas = [];
    g.rader.forEach((rad, i) => {
      const c = rubrik => { const k = g.rubriker.indexOf(norm_(rubrik)); return k < 0 ? '' : rad[k]; };
      const kontakt = txt_(c('Kontakt')), telefon = telefon_(c('Telefon')) || (/@/.test(kontakt) ? '' : telefon_(c('Kontakt'))), epost = txt_(c('E-post')) || (/@/.test(kontakt) ? kontakt : '');
      if (!i || !(txt_(c('Namn')) || telefon || epost)) return;
      flyttas.push(i + 1);
      const id = 'g' + hash_(JSON.stringify(rad)).slice(0, 12);
      if (upptagna.includes(id)) return;
      upptagna.push(id);
      const status = txt_(c('Status')), vill = /^ja$/i.test(txt_(c('WhatsApp'))), vantar = /lägg till i whatsapp/i.test(status), orord = !status || vantar || /^(ny|boka samtal)$/i.test(status);
      const ny = {
        id, skickat: arDatum_(c('Skickat')) ? c('Skickat') : tid_(c('Skickat'), l.zon) ? new Date(tid_(c('Skickat'), l.zon)) : '', status: orord ? 'Ny' : 'Kontaktad',
        whatsapp: vill ? (orord ? 'Vill vara med' : 'Med i gruppen') : '', telefon, epost, sprak: har_(SPRAK, txt_(c('Formulärets språk'))) ? SPRAK[txt_(c('Formulärets språk'))] : '', kalla: 'Hemsidan', uppdaterad: nu_()
      };
      falt.filter(f => !(f in ny)).forEach(f => { ny[f] = txt_(c(PERSONER.falt[f].rubrik)); });
      personer.push(falt.reduce((o, f) => { o[f] = ny[f]; return o; }, {}));
      const kanda = falt.filter(f => f !== 'status').map(f => norm_(PERSONER.falt[f].rubrik)).concat('kontakt', 'formulärets språk', orord ? 'status' : '');
      const mer = rad.map((v, k) => txt_(v) && !kanda.includes(g.rubriker[k]) ? (txt_(g.rader[0][k]) || 'Utan rubrik') + ': ' + txt_(v) : '').filter(Boolean);
      if (mer.length) noter.push({ id, tid: nu_(), text: 'Från det gamla arket. ' + mer.join('. ') });
    });
    klara.push([g.flik, flyttas]);
  });
  if (personer.length) skrivRader_(l, ledigRad_(l, personer.length), personer);
  if (noter.length) skrivRader_(a, ledigRad_(a, noter.length), noter);
  SpreadsheetApp.flush(); // först när allt är sparat i de nya flikarna tas de gamla raderna bort
  klara.forEach(([flik, nummer]) => { raderaRader_(flik, nummer); if (flik.getLastRow() < 2) flik.hideSheet(); });
  return personer.length;
}

// ---------- Mellan celler och CRM:et ----------

function person_(l, rad) {
  const c = f => rad[l.kol[f]], p = {};
  Object.keys(PERSONER.falt).forEach(f => {
    const vad = PERSONER.falt[f], t = f === 'telefon' ? telefon_(c(f)) : txt_(c(f));
    if (vad.slag === 'tid') p[f] = tid_(c(f), l.zon);
    else if (vad.slag === 'datum') p[f] = datum_(c(f), l.zon);
    else if (vad.slag === 'lista') p[f] = nycklar_(t, vad.namn);
    else if (vad.slag === 'ja') p[f] = /^(ja|j|x|ok)$/i.test(t);
    else if (f === 'alder') p[f] = parseInt(t, 10) >= 18 ? '18+' : parseInt(t, 10) >= 15 ? '15-17' : '';
    else if (vad.slag === 'val') p[f] = nycklar_(t, vad.namn)[0] || '';
    else p[f] = t;
  });
  const status = STATUS.find(s => norm_(s) === norm_(p.status)), whatsapp = WHATSAPP.find(w => norm_(w) === norm_(p.whatsapp));
  if (!status && p.status) p.statusText = p.status; // egen text i kalkylarket, till exempel "Ring igen"
  if (whatsapp === undefined && !/^(ja|nej)$/i.test(p.whatsapp)) p.whatsappText = p.whatsapp;
  p.whatsapp = whatsapp !== undefined ? whatsapp : /^ja$/i.test(p.whatsapp) ? 'Vill vara med' : '';
  p.status = status || 'Ny';
  p.sprak = p.sprak || 'sv';
  p.kalla = p.kalla || 'Tillagd för hand';
  return p;
}

function anteckning_(a, rad) {
  return { id: txt_(rad[a.kol.id]), tid: tid_(rad[a.kol.tid], a.zon), text: txt_(rad[a.kol.text]) };
}

// Från CRM:ets värde till läsbar svenska i cellen. Ord som CRM:et inte känner till finns kvar i cellen.
function tillCell_(falt, v, forr) {
  const vad = PERSONER.falt[falt];
  if (vad.slag === 'lista') return Object.keys(vad.namn).filter(k => v.includes(k)).map(k => vad.namn[k]).concat(delar_(txt_(forr)).filter(x => !nyckel_(x, vad.namn))).join(', ');
  if (vad.slag === 'val') return v ? vad.namn[v] : '';
  if (vad.slag === 'ja') return v ? 'Ja' : '';
  return v;
}

// Går igenom det som CRM:et vill ändra. Bara kända fält, rimliga längder och riktiga värden släpps igenom.
function granska_(delar, fore) {
  const nytt = {}, d = delar && typeof delar === 'object' ? delar : {};
  Object.keys(d).forEach(f => {
    if (!FAR_ANDRAS.includes(f)) throw fel_('Fältet "' + text_(f, 30) + '" går inte att ändra.');
    const vad = PERSONER.falt[f], namn = vad.rubrik, v = d[f];
    if (v === undefined) return;
    if (vad.slag === 'lista') {
      if (!Array.isArray(v)) throw fel_('Något blev fel med ' + namn + '. Ladda om sidan.');
      const valda = Object.keys(vad.namn).filter(k => v.includes(k));
      if (valda.join() !== fore[f].join()) nytt[f] = valda;
      return;
    }
    if (vad.slag === 'ja') { if (fore[f] !== (v === true)) nytt[f] = v === true; return; }
    const t = text_(v, (vad.max || 100) + 1);
    if (t === fore[f] && !(f === 'status' && fore.statusText) && !(f === 'whatsapp' && fore.whatsappText)) return;
    if (vad.slag === 'status' && !STATUS.includes(t)) throw fel_('Välj en status i listan.');
    if (vad.slag === 'whatsapp' && !WHATSAPP.includes(t)) throw fel_('Välj ett alternativ för WhatsApp i listan.');
    if (vad.slag === 'val' && t && !har_(vad.namn, t)) throw fel_('Välj ett alternativ i listan för ' + namn + '.');
    if (vad.slag === 'datum' && t && (!/^\d{4}-\d{2}-\d{2}$/.test(t) || datum_(t) !== t)) throw fel_('Välj ett riktigt datum.');
    if (vad.max && t.length > vad.max) throw fel_(namn + ' är för långt. Högst ' + vad.max + ' tecken.');
    if (f === 'namn' && !t) throw fel_('Skriv ett namn.');
    if (f === 'telefon' && t && !telefonOk_(t)) throw fel_('Kolla telefonnumret. Det ska ha 7–15 siffror.');
    if (f === 'epost' && t && !epostOk_(t)) throw fel_('Kolla e-postadressen. Den ska se ut så här: namn@exempel.fi');
    nytt[f] = t;
  });
  return nytt;
}

// ---------- Småsaker ----------

function agare_() {
  try {
    const den = Session.getActiveUser().getEmail();
    return !!den && den === Session.getEffectiveUser().getEmail();
  } catch (err) { return false; }
}

// Runt allt som CRM:ets sida anropar: bara du, och alla fel blir en begriplig mening.
function api_(fn) {
  if (!agare_()) throw new Error('Inte behörig');
  try { return fn(); } catch (err) {
    if (err.visa) throw err;
    console.error(err);
    throw new Error('Något gick fel hos Google. Försök igen om en stund.');
  }
}

function andra_(fn) {
  const ark = ark_();
  return medLas_(() => fn(ark));
}

// En i taget får skriva. Allt är sparat innan nästa släpps fram.
function medLas_(fn) {
  const las = LockService.getScriptLock();
  if (!las.tryLock(20000)) throw fel_('Något annat sparas just nu. Försök igen om en stund.');
  try { return fn(); } finally {
    try { SpreadsheetApp.flush(); } finally { las.releaseLock(); }
  }
}

function fel_(text) { const e = new Error(text); e.visa = true; return e; }

function mejla_(amne, text, ark) {
  const crm = PropertiesService.getScriptProperties().getProperty('CRM');
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), amne, text + '\n' + (crm ? 'CRM:et: ' + crm + '\n' : '') + 'Kalkylarket: ' + ark.getUrl(), { name: 'Kampanj-CRM' });
}

// Säger till när något är fel, högst en gång på sex timmar.
function varna_(amne, text) {
  try {
    const cache = CacheService.getScriptCache(), nyckel = 'varning' + hash_(amne);
    if (cache.get(nyckel)) return;
    cache.put(nyckel, '1', 21600);
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), amne, text);
  } catch (err) { console.error(err); }
}

function installningar_() {
  const p = PropertiesService.getScriptProperties().getProperties(), mallar = {};
  Object.keys(MALLAR).forEach(s => { mallar[s] = {}; Object.keys(MALLAR[s]).forEach(k => { mallar[s][k] = p['MALL_' + s + '_' + k] || MALLAR[s][k]; }); });
  return { gruppLank: p.GRUPPLANK || '', mejl: p.MEJL || 'direkt', mallar };
}

function rubriker_(vad) { return Object.keys(vad.falt).map(f => vad.falt[f].rubrik); }
function format_(vad) { return vad.slag === 'tid' ? 'd.m.yyyy hh:mm' : '@'; }
function har_(objekt, nyckel) { return Object.prototype.hasOwnProperty.call(objekt, nyckel); }
function norm_(v) { return txt_(v).toLowerCase(); }
function nu_() { return new Date(Math.floor(Date.now() / 1000) * 1000); }
function idag_() { return Utilities.formatDate(new Date(), ZON, 'yyyy-MM-dd'); }
function arDatum_(v) { return Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime()); }
function hash_(t) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8).map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join(''); }

// Text från besökare och från CRM:et: aldrig längre än n, och utan styrtecken och osynliga tecken. Sådana kan till exempel visa ett
// namn baklänges, och de följer ofta med när man kopierar ett telefonnummer.
function text_(v, n) {
  return (typeof v === 'string' || typeof v === 'number' ? String(v) : '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u00AD\u061C\u200B\u200E\u200F\u2028-\u202E\u2060-\u2069\uFEFF]/g, '').trim().slice(0, n).replace(/[\uD800-\uDBFF]$/, '');
}

// En cell som text, vad någon än har skrivit i den.
function txt_(v) {
  if (v === null || v === undefined || v === false) return '';
  if (v === true) return 'Ja';
  if (arDatum_(v)) return Utilities.formatDate(v, ZON, 'd.M.yyyy');
  return String(v).trim();
}

function telefonOk_(t) { return t.length <= 40 && /^\+?[\d\s()-]+$/.test(t) && /^\d{7,15}$/.test(t.replace(/\D/g, '')); }
function epostOk_(t) { return t.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t); }

// Har Google gjort om ett inskrivet nummer till ett tal är plustecknet eller nollan borta.
function telefon_(v) {
  const t = txt_(v).replace(/^'/, '');
  return typeof v !== 'number' ? t : /^358\d{7,}$/.test(t) ? '+' + t : /^[45]\d{7,9}$/.test(t) ? '0' + t : t;
}

function delar_(t) { return t.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean); }
function nyckel_(t, namn) { return Object.keys(namn).find(k => norm_(namn[k]) === norm_(t) || norm_(k) === norm_(t)); }
function nycklar_(t, namn) { const hittade = delar_(t).map(x => nyckel_(x, namn)); return Object.keys(namn).filter(k => hittade.includes(k)); }

// Datum som yyyy-MM-dd, också när någon har skrivit 5.1.2027 eller 5.1. för hand.
function datum_(v, zon) {
  if (arDatum_(v)) return Utilities.formatDate(v, zon || ZON, 'yyyy-MM-dd');
  const t = txt_(v);
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(t), ar, man, dag;
  if (m) { ar = +m[1]; man = +m[2]; dag = +m[3]; } else {
    m = /^(\d{1,2})[./-](\d{1,2})(?:[./-](\d{4}|\d{2})?)?(?!\d)/.exec(t);
    if (!m) return '';
    dag = +m[1]; man = +m[2]; ar = m[3] ? +m[3] + (m[3].length === 2 ? 2000 : 0) : +idag_().slice(0, 4);
  }
  const d = new Date(Date.UTC(ar, man - 1, dag)), iso = x => x.toISOString().slice(0, 10);
  if (ar < 1900 || ar > 2100 || d.getUTCMonth() !== man - 1 || d.getUTCDate() !== dag) return '';
  if (!m[3] && Date.now() - d.getTime() > 180 * 864e5) return iso(new Date(Date.UTC(ar + 1, man - 1, dag))); // utan år i december betyder 5.1. nästa år
  return iso(d);
}

// Tidpunkt som ISO-text. Datum som Date-objekt kan inte skickas till sidan.
function tid_(v, zon) {
  if (arDatum_(v)) return v.toISOString();
  const t = txt_(v);
  if (/^\d{4}-\d{2}-\d{2}T/.test(t) && !isNaN(new Date(t).getTime())) return new Date(t).toISOString();
  const d = datum_(t, zon);
  return d ? d + 'T10:00:00.000Z' : '';
}
