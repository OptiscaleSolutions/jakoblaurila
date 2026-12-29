// Påhittade personer till provsidan. Svaren går genom den riktiga doPost, och resten genom samma funktioner som CRM:et använder.
(function (rot) {
  'use strict';
  function fyll(v, slut) {
    let fro = 7;
    const r = () => { fro = (fro * 16807) % 2147483647; return fro / 2147483647; }, ur = l => l[Math.floor(r() * l.length)], nagra = (l, n) => l.slice().sort(() => r() - .5).slice(0, n);
    const fornamn = { sv: ['Linnea', 'Oskar', 'Ida', 'Emil', 'Sofia', 'Viktor', 'Ellen', 'Anton', 'Matilda', 'Rasmus', 'Hanna', 'Elias', 'Alva', 'Benjamin', 'Wilma', 'Kasper', 'Saga', 'Lukas', 'Moa', 'Jonas', 'Åsa', 'Göran'], fi: ['Aino', 'Eetu', 'Veera', 'Onni', 'Siiri', 'Leevi', 'Helmi', 'Väinö', 'Pihla', 'Aleksi', 'Kerttu', 'Miro'], en: ['Amara', 'Daniel', 'Priya', 'Tomasz'] };
    const efternamn = { sv: ['Backlund', 'Nygård', 'Sandström', 'Häggblom', 'Österberg', 'Lindqvist', 'Ahlskog', 'Storbacka', 'Knutar', 'Furu', 'Björkskog', 'Enlund', 'Sundqvist', 'Löfholm', 'Kronqvist'], fi: ['Mäkelä', 'Korpi', 'Hautala', 'Rintala', 'Koskela', 'Yli-Hukka', 'Peltola', 'Saarinen'], en: ['Okafor', 'Miller', 'Sharma', 'Nowak'] };
    const orter = { sv: ['Pedersöre', 'Jakobstad', 'Nykarleby', 'Vasa', 'Korsholm', 'Vörå', 'Larsmo', 'Kronoby', 'Närpes', 'Malax', 'Kristinestad', 'Karleby', 'Esse', 'Purmo'], fi: ['Pietarsaari', 'Vaasa', 'Kokkola', 'Seinäjoki', 'Mustasaari', 'Laihia'], en: ['Vaasa', 'Jakobstad'] };
    const ascii = t => t.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/[^a-z]+/g, '-');
    const ovrigt = ['', '', '', '', 'Jag kan bara på veckoslut fram till februari.', 'Jag går i samma skola som din kusin!', 'Har en skåpbil som kan lånas.', 'Olen harjoitellut editointia CapCutilla noin vuoden.', 'Kan nog ställa upp mer i april när proven är över.', 'Jag jobbar skift, så ring helst efter klockan 16.'];
    const ideer = ['Baka bullar till valstugan', 'Spela musik på ett evenemang', 'Göra en podd om Österbotten', 'Haastatella sinua koululehteen'];
    const svar = [];
    for (let i = 0; i < 48; i++) {
      const s = i % 9 === 8 ? 'en' : i % 3 === 1 ? 'fi' : 'sv', f = ur(fornamn[s]), e = ur(efternamn[s]), nr = '040 000 ' + String(i + 1).padStart(4, '0');
      const ung = i % 6 === 2, video = i % 4 === 0;
      const roller = nagra(['flyer', 'skylt', 'event', 'kor', 'bjud', 'ide', 'post', 'allt'], i % 5).concat(video ? ['red'] : i % 11 === 3 ? ['klipp'] : []);
      svar.push({ roller, ide: roller.includes('ide') ? ur(ideer) : '', namn: f + ' ' + e, telefon: i % 7 === 3 ? '+358 ' + nr.slice(1) : i % 7 === 5 ? nr.replace(/ /g, '') : nr, epost: ascii(f) + '.' + ascii(e) + '@example.com', whatsapp: !roller.length || r() < .7, ort: ur(orter[s]), nar: nagra(['vardagar', 'kvällar', 'veckoslut', 'hemifrån'], i % 4).concat(i % 13 === 0 ? ['allt'] : []), tal: s === 'sv' ? nagra(['svenska', 'finska', 'engelska'], 1 + i % 3) : s === 'fi' ? ['finska'].concat(i % 2 ? ['engelska'] : []) : ['engelska'], ovrigt: ur(ovrigt), alder: ung ? '15-17' : '18+', vardnad: ung, lank: video && i % 3 ? 'https://www.tiktok.com/@exempel' + i : '', mote: video ? ur(['träffas', 'ringa', 'video']) : '', samtycke: true, sprak: s, hp: '' });
    }
    const bas = { roller: ['flyer'], ide: '', whatsapp: true, ort: 'Vasa', nar: [], tal: ['svenska'], ovrigt: '', alder: '18+', vardnad: false, lank: '', mote: '', samtycke: true, sprak: 'sv', hp: '' };
    const egen = (namn, nr, epost, mer) => Object.assign({}, bas, { namn, telefon: nr, epost: epost + '@example.com' }, mer);
    svar.push(
      egen('<img src=x onerror=alert(1)>', '040 000 0101', 'elak1', { ovrigt: '<script>alert(2)</script>', roller: ['red', 'ide'], ide: '"><svg onload=alert(3)>', lank: 'javascript:alert(4)', mote: 'ringa', ort: "'; DROP TABLE" }),
      egen('=1+1', '040 000 0102', 'elak2', { ovrigt: '=HYPERLINK("http://example.com","klicka")', ort: '@SUM(A1:A9)' }),
      egen('Maximiliana-Alexandra von Långtnamn-Överallsström af Österbotten', '040 000 0103', 'maximiliana-alexandra.von.langtnamn-overallsstrom.af.osterbotten', { ort: 'Kristiinankaupunki / Kristinestad (Lappfjärd)', ovrigt: 'Jag har varit med i två kampanjer förut och vet hur mycket jobb det är. Jag kan hjälpa till med flyers, skyltar, kaffekokning, körning och nästan vad som helst, men inte i februari för då är jag på resa. Ring gärna på kvällen efter att barnen har somnat, helst inte på torsdagar. Hälsningar!', roller: ['red', 'klipp', 'post', 'flyer', 'skylt', 'event', 'kor', 'bjud', 'ide', 'allt'], ide: 'Ordna en stor grillkväll i byn med musik, lotteri, frågesport och ett litet tal, och kanske bjuda in alla andra unga kandidater från hela Österbotten så att det blir en riktig fest', mote: 'träffas', nar: ['vardagar', 'kvällar', 'veckoslut', 'hemifrån', 'allt'], tal: ['svenska', 'finska', 'engelska'] }),
      egen('Emoji 🙂 Person 👨‍👩‍👧', '040 000 0104', 'emoji', { ovrigt: 'Heja 🎉🎉🎉\nRad två' }),
      egen('{lank} {namn}', '040 000 0105', 'mall', {}),
      egen('ida', '040 000 0106', 'ida', { roller: ['stod', 'dela', 'mark', 'foto'] })
    );
    // Samma person två gånger: samma nummer skrivet på ett annat sätt, och samma e-post med ett annat namn
    svar.push(Object.assign({}, svar[3], { roller: ['red'], mote: 'ringa', telefon: svar[3].telefon.replace(/\s|-/g, '').replace(/^\+358/, '0'), epost: 'annan.adress@example.com', ovrigt: 'Jag glömde säga att jag också kan redigera.' }));
    svar.push(Object.assign({}, svar[10], { namn: svar[10].namn.split(' ')[0], telefon: '050 000 0011', epost: svar[10].epost.toUpperCase(), whatsapp: true }));

    const dag = 864e5, start = slut - 13 * dag;
    v.klocka.riktig = false;
    svar.forEach((d, i) => { v.klocka.nu = start + Math.round((i + r() * .8) * 12.8 * dag / svar.length); const s = v.post(d); if (!s.ok) throw new Error('data ' + i + ': ' + s.fel); });

    const datum = n => new Date(slut + n * dag).toISOString().slice(0, 10);
    const p = v.run('hamta').personer, namn = ['Jakob', 'Mira', 'Teo'], noter = ['Pratade i telefon. Verkar jättebra, vill börja direkt.', 'Svarade inte. Försök igen på kvällen.', 'Soitin, ei vastannut.', 'Kan bara hjälpa till i Jakobstad.', 'Har egen bil och kan hämta skyltar.\nFråga om släpvagn.', 'Vill ha mer information om vad gruppen är till för.'];
    p.slice(0, 40).forEach((x, i) => {
      if (i % 3 === 2) return;
      v.klocka.nu = Math.min(slut - 36e5, Date.parse(x.skickat) + (1 + r() * 2) * dag);
      const a = { status: ['Kontaktad', 'Aktiv', 'Kontaktad', 'Aktiv', 'Vilande', 'Aktiv', 'Nej tack'][i % 7], ansvarig: ur(namn) };
      if (x.whatsapp) a.whatsapp = ['Med i gruppen', 'Inbjuden', 'Med i gruppen', 'Vill vara med'][i % 4];
      if (a.status !== 'Nej tack' && i % 2 === 0) { a.nasta = ur(['Ring igen', 'Skicka mappen med klipp', 'Hämta flyers', 'Träffas på kaffe', 'Lär ut systemet']); a.nastaDatum = datum(i % 8 - 3); }
      v.run('spara', x.id, a);
      for (let n = 0; n < i % 4; n++) { v.klocka.nu += 6e5; v.run('anteckna', x.id, ur(noter)); }
    });
    v.klocka.nu = slut - 2 * dag;
    v.run('laggTill', { namn: 'Mormor Test', telefon: '040 000 0201', ort: 'Esse', roller: ['bjud'], samtycke: true });
    v.run('laggTill', { namn: 'Kaffeansvarig Prov', epost: 'kaffe@example.com', roller: ['event'], ovrigt: 'Träffades på torget.', samtycke: true, status: 'Aktiv' });
    // Skrivet direkt i kalkylarket, utan ID
    v.skrivForHand('Personer', 0, { Namn: 'Handskriven Ett', Telefon: '0400000301', Ort: 'Oravais', Roller: 'skyltar, FLYERS; Baka', Status: 'Ring igen', 'Nästa datum': '5.1.2027' });
    v.skrivForHand('Personer', 0, { Namn: 'Handskriven Två', 'E-post': 'tva@example.com', 'Ålder': '17', WhatsApp: 'ja' });
    v.run('sparaInstallningar', { gruppLank: 'https://chat.whatsapp.com/PROVGRUPPEN' });
    v.klocka.nu = slut; v.mejl.length = 0; v.logg.length = 0;
  }
  rot.fyll = fyll;
  if (typeof module !== 'undefined' && module.exports) module.exports = { fyll };
})(typeof globalThis !== 'undefined' ? globalThis : this);
