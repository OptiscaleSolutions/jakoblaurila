// MOTTAGAREN FÖR FORMULÄRET PÅ JAKOBLAURILA.FI
// Svaren sparas i ett kalkylark i din egen Google Drive: "Kampanjhjälpare – svar (privat)".
//
// Så kopplar du ihop det (en gång):
// 1. Gå till script.google.com, skapa ett nytt projekt och klistra in hela den här filen.
// 2. Tryck på Implementera > Ny implementering > Webbapp. Kör som: Jag. Åtkomst: Alla.
// 3. Kopiera länken som slutar på /exec och klistra in den i js/config.js, efter formUrl.

const RADERA_EFTER = '2027-05-31';
const FLIK = 'Svar';
const RUBRIKER = ['Skickat', 'Status', 'Roller', 'Egen idé', 'Namn', 'Kontakt', 'Ort', 'Ålder', 'Vårdnadshavare OK', 'Vill prata via', 'Länk', 'Kan hjälpa', 'Pratar', 'Övrigt', 'Formulärets språk', 'Samtycke'];
const SAMTYCKE = 'Ja, text 28.12.2026'; // byt datum när samtyckestexten på sidan ändras, så att du kan visa vad folk har sagt ja till
const ROLLER = { klipp: 'Clipper', post: 'Lägga ut klipp', red: 'Redigerare', stod: 'Stödgrupp', dela: 'Dela inlägg', flyer: 'Flyers', skylt: 'Skyltar', mark: 'Plats för skylt', foto: 'Foto och film', sprak: 'Översättning', kor: 'Körning', event: 'Evenemang', bjud: 'Bjuda in Jakob', ide: 'Egen idé' };

// Skapar kalkylarket där svaren sparas, första gången någon öppnar länken.
function ark_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ARK')) {
    const las = LockService.getScriptLock();
    las.waitLock(20000);
    try {
      if (!p.getProperty('ARK')) {
        const ny = SpreadsheetApp.create('Kampanjhjälpare – svar (privat)');
        const f = ny.getSheets()[0].setName(FLIK);
        f.appendRow(RUBRIKER);
        f.setFrozenRows(1);
        f.getRange(1, 1, 1, RUBRIKER.length).setFontWeight('bold');
        ScriptApp.newTrigger('raderaNarValetArOver').timeBased().everyDays(1).atHour(4).create();
        p.setProperty('ARK', ny.getId());
      }
    } finally { las.releaseLock(); }
  }
  return SpreadsheetApp.openById(p.getProperty('ARK'));
}

function skicka(d) {
  if (!d || d.hp) return true; // robotar fyller i det dolda fältet
  const text = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  const roller = [].concat(d.roller || []).filter(r => Object.prototype.hasOwnProperty.call(ROLLER, r));
  const namn = text(d.namn, 80), kontakt = text(d.kontakt, 120), ort = text(d.ort, 80);
  const siffror = kontakt.replace(/\D/g, '').length;
  const kontaktOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(kontakt) || (/^\+?[\d\s()-]+$/.test(kontakt) && siffror >= 7 && siffror <= 15);
  const alderOk = d.alder === '18+' || (d.alder === '15-17' && d.vardnad === true);
  if (!roller.length || !namn || !kontaktOk || !ort || !alderOk || d.samtycke !== true) throw new Error('Ofullständigt svar');
  const val = (v, ok) => [].concat(v || []).filter(x => ok.includes(x)).join(', ');
  const klipp = roller.includes('klipp'), video = klipp || roller.includes('red');
  const rad = [
    new Date(), video ? 'Boka samtal' : 'Ny', roller.map(r => ROLLER[r]).join(', '), roller.includes('ide') ? text(d.ide, 200) : '', namn, kontakt, ort, d.alder,
    d.alder === '15-17' ? 'Ja' : '', video && ['träffas', 'ringa', 'video'].includes(d.mote) ? d.mote : '',
    video ? text(d.lank, 300) : '', val(d.nar, ['vardagar', 'kvällar', 'veckoslut', 'hemifrån', 'valveckorna']), val(d.tal, ['svenska', 'finska', 'engelska']), text(d.ovrigt, 300), ['sv', 'fi', 'en'].includes(d.sprak) ? d.sprak : 'sv', SAMTYCKE
  ].map(v => typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v); // inget svar får bli en formel

  const flik = ark_().getSheetByName(FLIK);
  const las = LockService.getScriptLock();
  las.waitLock(20000);
  try { flik.appendRow(rad); } finally { las.releaseLock(); }

  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
      video ? 'Ny clipper eller redigerare att boka samtal med' : 'Ny kampanjhjälpare',
      'Någon har fyllt i formuläret. Öppna svaren här:\n' + ark_().getUrl());
  } catch (err) { console.error(err); } // svaret är redan sparat
  return true;
}

function raderaNarValetArOver() {
  const idag = Utilities.formatDate(new Date(), 'Europe/Helsinki', 'yyyy-MM-dd');
  if (idag < RADERA_EFTER) return;
  const a = ark_(), f = a.getSheetByName(FLIK);
  if (f.getLastRow() < 2) return;
  f.getRange(2, 1, f.getLastRow() - 1, f.getLastColumn()).clearContent();
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Svaren från kampanjhjälparna är raderade',
    'Raderna är tömda. Släng också hela kalkylarket och töm papperskorgen, för gamla versioner kan finnas kvar i det:\n' + a.getUrl());
}

// Webbplatsen skickar svaren hit.
function doPost(e) {
  let svar;
  try { skicka(JSON.parse(e.postData.contents)); svar = { ok: true }; } catch (err) { console.error(err); svar = { ok: false, fel: String(err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(svar)).setMimeType(ContentService.MimeType.JSON);
}

// Öppnar du länken i webbläsaren ser du om allt är klart. Då skapas också kalkylarket.
function doGet() {
  ark_();
  return ContentService.createTextOutput('Mottagaren fungerar. Kalkylarket finns i din Google Drive.');
}
