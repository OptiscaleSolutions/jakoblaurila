// MOTTAGAREN FÖR FORMULÄRET PÅ JAKOBLAURILA.FI
// Svaren sparas i ett kalkylark i din egen Google Drive: "Kampanjhjälpare – svar (privat)".
//
// Så kopplar du ihop det (en gång):
// 1. Gå till script.google.com, skapa ett nytt projekt, ta bort det som står där och klistra in hela den här filen. Spara.
// 2. Tryck på Implementera > Ny implementering och välj typen Webbapp. Kör som: Jag. Åtkomst: Alla (inte "Alla med Google-konto").
// 3. Tryck på Implementera och godkänn att skriptet får använda ditt konto. Varnar Google för att appen inte är verifierad
//    trycker du på Avancerat och går vidare: det är ditt eget skript.
// 4. Kopiera länken som slutar på /exec och öppna den i webbläsaren. Står det "Mottagaren fungerar" finns kalkylarket i din Drive.
// 5. Klistra in länken i _kalla/sajt/js/config.js, efter formUrl, och bygg om sidan.
//
// Så byter du till en ny version av den här filen (länken förblir densamma, så sidan behöver inte ändras):
// 1. Öppna samma projekt på script.google.com, byt ut all kod mot den nya filen och spara.
// 2. Tryck på Implementera > Hantera implementeringar, på pennan och välj Ny version under Version. Tryck på Implementera.
//    Välj inte Ny implementering: då får du en ny länk och sidan skickar fortfarande till den gamla.
// 3. Öppna länken i webbläsaren och kolla att det står "Mottagaren fungerar".
//
// Så använder du kalkylarket:
// - Står det "Lägg till i WhatsApp-gruppen" i Status är personen inte tillagd än. Ändra texten när du har gjort det, till exempel till "Klar".
// - Ändra inte rubrikerna eller kolumnernas ordning. Egna kolumner lägger du längst till höger.
// - Har rubrikerna ändrats sparas nya svar i en ny flik längst till vänster ("Svar 2"). De gamla svaren finns kvar i sin flik.

const RADERA_EFTER = '2027-05-31';
const FLIK = 'Svar';
const RUBRIKER = ['Skickat', 'Status', 'WhatsApp', 'Namn', 'Telefon', 'E-post', 'Ort', 'Ålder', 'Vårdnadshavare OK', 'Roller', 'Egen idé', 'Vill prata via', 'Länk', 'Kan hjälpa', 'Pratar', 'Övrigt', 'Formulärets språk', 'Samtycke'];
// Byt datum och version när samtyckestexten på sidan ändras, så att du kan visa vad folk har sagt ja till.
const SAMTYCKE = 'Ja, text 28.12.2026 (version 2, med WhatsApp-gruppen)';
const ROLLER = { klipp: 'Clipper', post: 'Lägga ut klipp', red: 'Redigerare', stod: 'Stödgrupp', dela: 'Dela inlägg', flyer: 'Flyers', skylt: 'Skyltar', mark: 'Plats för skylt', foto: 'Foto och film', kor: 'Körning', event: 'Evenemang', bjud: 'Bjuda in Jakob', ide: 'Egen idé', allt: 'Allt går' };
const NAR = { vardagar: 'vardagar', 'kvällar': 'kvällar', veckoslut: 'veckoslut', 'hemifrån': 'hemifrån', allt: 'allt går' };
const TAL = { svenska: 'svenska', finska: 'finska', engelska: 'engelska' };

// Skapar kalkylarket där svaren sparas, första gången någon öppnar länken.
function ark_() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ARK')) {
    const las = LockService.getScriptLock();
    las.waitLock(20000);
    try {
      if (!p.getProperty('ARK')) {
        const ny = SpreadsheetApp.create('Kampanjhjälpare – svar (privat)');
        rubriker_(ny.getSheets()[0].setName(FLIK));
        ScriptApp.newTrigger('raderaNarValetArOver').timeBased().everyDays(1).atHour(4).create();
        p.setProperty('ARK', ny.getId());
      }
    } finally { las.releaseLock(); }
  }
  return SpreadsheetApp.openById(p.getProperty('ARK'));
}

// Skriver rubrikerna i en ny, tom flik.
function rubriker_(flik) {
  flik.appendRow(RUBRIKER);
  flik.setFrozenRows(1);
  flik.getRange(1, 1, 1, RUBRIKER.length).setFontWeight('bold');
  return flik;
}

// Vanliga flikar. En flik med bara ett diagram har inga celler och hoppas över.
function flikar_(ark) {
  return ark.getSheets().filter(f => f.getType() === SpreadsheetApp.SheetType.GRID);
}

// Fliken som har exakt dagens rubriker. Finns ingen (kalkylarket är från en äldre version) skapas en ny, så att inget hamnar i fel kolumn.
function flik_(ark) {
  const ratt = flikar_(ark).find(f => f.getMaxColumns() >= RUBRIKER.length && f.getRange(1, 1, 1, RUBRIKER.length).getValues()[0].join('|') === RUBRIKER.join('|'));
  if (ratt) return ratt;
  const upptagna = ark.getSheets().map(f => f.getName().toLowerCase());
  let namn = FLIK;
  for (let nr = 2; upptagna.includes(namn.toLowerCase()); nr++) namn = FLIK + ' ' + nr;
  return rubriker_(ark.insertSheet(namn, 0));
}

function skicka(d) {
  d = d || {};
  if (d.hp) return true; // robotar fyller i det dolda fältet
  const text = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  const val = (v, namn) => [].concat(v || []).filter(x => Object.prototype.hasOwnProperty.call(namn, x));
  const roller = val(d.roller, ROLLER), whatsapp = d.whatsapp === true;
  const namn = text(d.namn, 80), telefon = text(d.telefon, 41), epost = text(d.epost, 121), ort = text(d.ort, 80);
  const telefonOk = telefon.length <= 40 && /^\+?[\d\s()-]+$/.test(telefon) && /^\d{7,15}$/.test(telefon.replace(/\D/g, ''));
  const epostOk = epost.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(epost);
  const alderOk = d.alder === '18+' || (d.alder === '15-17' && d.vardnad === true);
  if (!(roller.length || whatsapp) || !namn || !telefonOk || !epostOk || !ort || !alderOk || d.samtycke !== true) throw new Error('Ofullständigt svar');

  const video = roller.includes('klipp') || roller.includes('red');
  const attGora = [whatsapp && 'Lägg till i WhatsApp-gruppen', video && 'Boka samtal'].filter(Boolean);
  const lista = (v, namn) => val(v, namn).map(x => namn[x]).join(', ');
  // Apostrofen först gör att Google sparar svaret som vanlig text: inget blir en formel, och +358 och nollan i 040 finns kvar. Den syns inte i rutan.
  const rad = [
    new Date(), attGora.join(' + ') || 'Ny', whatsapp ? 'Ja' : '', namn, telefon, epost, ort, d.alder, d.alder === '15-17' ? 'Ja' : '',
    lista(roller, ROLLER), roller.includes('ide') ? text(d.ide, 200) : '', video && ['träffas', 'ringa', 'video'].includes(d.mote) ? d.mote : '', video ? text(d.lank, 300) : '',
    lista(d.nar, NAR), lista(d.tal, TAL), text(d.ovrigt, 300), ['sv', 'fi', 'en'].includes(d.sprak) ? d.sprak : 'sv', SAMTYCKE
  ].map(v => typeof v === 'string' && v ? "'" + v : v);

  const ark = ark_(), las = LockService.getScriptLock();
  let flik;
  las.waitLock(20000);
  try {
    flik = flik_(ark);
    flik.appendRow(rad);
    SpreadsheetApp.flush(); // allt ska vara sparat innan nästa svar släpps fram
  } finally { las.releaseLock(); }

  // Mejlet säger bara vad du ska göra. Namn och kontaktuppgifter finns bara i kalkylarket.
  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
      video ? 'Ny clipper eller redigerare att boka samtal med' : whatsapp ? 'Ny person till WhatsApp-gruppen' : 'Ny kampanjhjälpare',
      'Någon har fyllt i formuläret.\n'
      + (whatsapp ? 'Personen vill vara med i WhatsApp-gruppen. Lägg till numret i gruppen och ändra sedan Status.\n' : '')
      + (video ? 'Personen vill klippa eller redigera videor. Boka ett samtal.\n' : '')
      + 'Svaret finns längst ner i fliken "' + flik.getName() + '":\n' + ark.getUrl() + '#gid=' + flik.getSheetId());
  } catch (err) { console.error(err); } // svaret är redan sparat
  return true;
}

// Körs varje natt. När valet är över töms alla flikar, också de från äldre versioner och de som du har gjort själv.
function raderaNarValetArOver() {
  const idag = Utilities.formatDate(new Date(), 'Europe/Helsinki', 'yyyy-MM-dd');
  if (idag < RADERA_EFTER) return;
  const ark = ark_();
  let tomda = 0;
  flikar_(ark).forEach(f => {
    if (f.getLastRow() < 1) return;
    const forsta = f.getRange(1, 1).getValue() === RUBRIKER[0] ? 2 : 1; // rubrikraden får stå kvar
    const antal = f.getLastRow() - forsta + 1;
    if (antal < 1) return;
    f.getRange(forsta, 1, antal, f.getLastColumn()).clearContent();
    tomda++;
  });
  if (!tomda) return;
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Svaren från kampanjhjälparna är raderade',
    'Alla flikar är tömda. Släng också hela kalkylarket och töm papperskorgen, för gamla versioner kan finnas kvar i det:\n' + ark.getUrl());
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
