// Låtsasversioner av Googles tjänster, så att kod.gs kan köras i node (vm) och i en webbläsarsida.
// node:       const { skapaFejk } = require('./fejk.js'); const v = skapaFejk({ idag: '2027-01-10' }); v.ladda(kod, { vm: require('vm') });
// webbläsare: <script src="fejk.js"></script>; const v = skapaFejk({}); v.ladda(kod);
// v.run('hamta') beter sig som google.script.run: bara JSON-värden in, och ett Date någonstans i svaret gör hela svaret null.
(function (rot) {
  'use strict';
  const ZON = 'Europe/Helsinki';

  function delar(tid, zon) {
    const o = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: zon, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(tid).forEach(p => { o[p.type] = p.value; });
    return o;
  }
  function formatera(tid, zon, monster) {
    const d = delar(tid, zon);
    return monster.replace(/yyyy|MM|M|dd|d|HH|H|mm|ss/g, t => ({ yyyy: d.year, MM: d.month, M: String(+d.month), dd: d.day, d: String(+d.day), HH: d.hour, H: String(+d.hour), mm: d.minute, ss: d.second }[t]));
  }
  // Klockslag i en tidszon -> tidpunkt
  function lokal(ar, man, dag, tim, min, zon) {
    const gissning = Date.UTC(ar, man - 1, dag, tim, min), d = delar(new Date(gissning), zon);
    return new Date(gissning - (Date.UTC(+d.year, +d.month - 1, +d.day, +d.hour, +d.minute) - gissning));
  }
  const arDatum = v => Object.prototype.toString.call(v) === '[object Date]';

  function skapaFejk(val) {
    val = Object.assign({ agare: true, idag: '', epost: 'agaren@example.com', url: 'https://script.google.com/macros/s/PRIVAT/exec', apostrofITextcell: 'kvar', kravLas: true, appZon: 'America/New_York' }, val);
    const klocka = { nu: val.idag ? lokal(+val.idag.slice(0, 4), +val.idag.slice(5, 7), +val.idag.slice(8, 10), 12, 0, ZON).getTime() : Date.now(), riktig: !val.idag };
    const nuMs = () => klocka.riktig ? Date.now() : klocka.nu;
    class FejkDate extends Date {
      constructor(...a) { if (a.length) super(...a); else super(nuMs()); }
      static now() { return nuMs(); }
    }
    const v = {
      val, klocka, ark: {}, mejl: [], fel: [], logg: [], egenskaper: {}, cache: {}, klockor: [], las: false, skapade: 0, raknare: {}, fn: {},
      // Krokar för test: vid(tjänst) körs strax före låset, sparandet osv.
      vidLas: null, lasUpptaget: false, mejlTrasigt: false, arkTrasigt: false, skrivfel: false
    };
    const rakna = n => { v.raknare[n] = (v.raknare[n] || 0) + 1; };
    const maste = (villkor, text) => { if (!villkor) throw new Error('FEJK: ' + text); };
    const skriver = () => { if (val.kravLas) maste(v.las, 'skriver utan lås'); if (v.skrivfel) throw new Error('Service Spreadsheets failed while accessing document'); };

    // ----- celler -----
    // Ungefär som Google tolkar det som skrivs i en cell.
    function tolka(x, format, zon) {
      if (x === null || x === undefined) return '';
      if (arDatum(x)) { maste(!isNaN(x.getTime()), 'ogiltigt datum i cell'); return new FejkDate(x.getTime()); }
      if (typeof x === 'number' || typeof x === 'boolean') return x;
      maste(typeof x === 'string', 'går inte att skriva i en cell: ' + typeof x);
      if (x.length > 50000) throw new Error('Your input contains more than the maximum of 50000 characters in a single cell.');
      if (format === '@') {
        if (x[0] === '=') return { formel: x };
        return x[0] === "'" && val.apostrofITextcell !== 'kvar' ? x.slice(1) : x; // osäkert hos Google: båda sätten går att prova
      }
      if (x[0] === "'") return x.slice(1);
      return tolkaInskrivet(x, zon);
    }
    function tolkaInskrivet(x, zon) {
      const t = x.trim();
      let m;
      if (/^[+-]?\d+([.,]\d+)?$/.test(t)) return Number(t.replace(',', '.'));
      if (/^\d+(\.\d+)?e\d+$/i.test(t)) return Number(t);
      if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t))) return new FejkDate(lokal(+m[1], +m[2], +m[3], 0, 0, zon).getTime());
      if ((m = /^(\d{1,2})[./](\d{1,2})[./](\d{4})$/.exec(t))) return new FejkDate(lokal(+m[3], +m[2], +m[1], 0, 0, zon).getTime());
      if ((m = /^(\d{1,2})[-/](\d{1,2})$/.exec(t))) return new FejkDate(lokal(2027, Math.min(12, +m[2]), Math.min(28, +m[1]), 0, 0, zon).getTime());
      if (/^[=+@-]/.test(t)) return { formel: t };
      if (/^(true|sant)$/i.test(t)) return true;
      if (/^(false|falskt)$/i.test(t)) return false;
      return x;
    }

    function nyFlik(bok, namn, rader, kolumner, typ) {
      const f = { namn, id: Math.floor(Math.random() * 1e9), celler: [], format: [], valid: [], maxR: rader || 1000, maxK: kolumner || 26, frusna: 0, dold: false, regler: [], bredd: {}, noter: [] };
      const cell = (r, k) => { const x = f.celler[r - 1] && f.celler[r - 1][k - 1]; return x === undefined ? '' : x; };
      const lagg = (lista, r, k, x) => { (lista[r - 1] = lista[r - 1] || [])[k - 1] = x; };
      const las = x => x && x.formel ? '#ERROR!' : arDatum(x) ? new FejkDate(x.getTime()) : x;
      const rutnat = () => maste(typ !== 'OBJECT', 'en diagramflik har inga celler');
      const api = {
        _: f,
        getType: () => typ || 'GRID', getName: () => f.namn, getSheetId: () => f.id,
        setName(n) { skriver(); maste(!bok.flikar.some(x => x !== api && x._.namn.toLowerCase() === n.toLowerCase()), 'fliknamnet finns redan'); f.namn = n; return api; },
        getMaxRows() { rutnat(); return f.maxR; }, getMaxColumns() { rutnat(); return f.maxK; },
        getLastRow() { let n = 0; f.celler.forEach((r, i) => { if (r && r.some(c => c !== undefined && c !== '')) n = i + 1; }); return n; },
        getLastColumn() { let n = 0; f.celler.forEach(r => r && r.forEach((c, i) => { if (c !== undefined && c !== '') n = Math.max(n, i + 1); })); return n; },
        getFrozenRows: () => f.frusna, setFrozenRows(n) { skriver(); f.frusna = n; },
        setColumnWidth(k, b) { maste(k >= 1 && k <= f.maxK && b > 0, 'kolumnbredd utanför'); f.bredd[k] = b; return api; },
        hideSheet() { skriver(); maste(bok.flikar.some(x => x !== api && !x._.dold), 'sista synliga fliken går inte att dölja'); f.dold = true; return api; }, isSheetHidden: () => f.dold,
        setConditionalFormatRules(r) { skriver(); f.regler = r; },
        getDataRange() { rutnat(); return api.getRange(1, 1, Math.max(1, api.getLastRow()), Math.max(1, api.getLastColumn())); },
        appendRow(r) { skriver(); rutnat(); const nr = api.getLastRow() + 1; if (nr > f.maxR) f.maxR = nr; r.forEach((x, i) => lagg(f.celler, nr, i + 1, tolka(x, (f.format[nr - 1] || [])[i], bok.zon))); return api; },
        insertRowBefore(n) { skriver(); [f.celler, f.format, f.valid].forEach(l => { l.length = Math.max(l.length, n); l.splice(n - 1, 0, undefined); }); f.maxR++; return api; },
        insertRowsAfter(n, antal) { skriver(); maste(n <= f.maxR && antal > 0, 'rad utanför'); if (n < f.maxR) [f.celler, f.format, f.valid].forEach(l => { if (l.length > n) l.splice(n, 0, ...Array(antal).fill(undefined)); }); f.maxR += antal; return api; },
        insertColumnsAfter(n, antal) { skriver(); maste(n === f.maxK && antal > 0, 'bara sist i fejken'); f.maxK += antal; return api; },
        deleteRow(n) { api.deleteRows(n, 1); return api; },
        deleteRows(n, antal) {
          skriver(); rutnat(); maste(Number.isInteger(n) && n >= 1 && antal >= 1 && n + antal - 1 <= f.maxR, 'rad utanför');
          if (f.maxR - antal <= f.frusna || f.maxR - antal < 1) throw new Error('Sorry, it is not possible to delete all non-frozen rows.');
          [f.celler, f.format, f.valid].forEach(l => { if (l.length >= n) l.splice(n - 1, antal); }); f.maxR -= antal;
        },
        getRange(r, k, nr, nk) {
          rutnat(); nr = nr === undefined ? 1 : nr; nk = nk === undefined ? 1 : nk;
          if (![r, k, nr, nk].every(x => Number.isInteger(x) && x >= 1)) throw new Error('The starting row/column or the number of rows/columns of the range is too small.');
          if (r + nr - 1 > f.maxR || k + nk - 1 > f.maxK) throw new Error('The coordinates of the range are outside the dimensions of the sheet.');
          const varje = fn => { for (let i = 0; i < nr; i++) for (let j = 0; j < nk; j++) fn(r + i, k + j, i, j); };
          const matt = m => { if (!Array.isArray(m) || m.length !== nr || m.some(x => !Array.isArray(x) || x.length !== nk)) throw new Error('The number of rows or columns in the data does not match the range. The range has ' + nr + ' rows and ' + nk + ' columns.'); };
          const o = {
            getValues() { rakna('getValues'); return Array.from({ length: nr }, (_, i) => Array.from({ length: nk }, (_, j) => las(cell(r + i, k + j)))); },
            getValue: () => o.getValues()[0][0],
            setValues(m) {
              skriver(); rakna('setValues'); matt(m);
              varje((a, b, i, j) => {
                const x = tolka(m[i][j], (f.format[a - 1] || [])[b - 1], bok.zon), regel = (f.valid[a - 1] || [])[b - 1];
                if (regel && !regel.tillat && x !== '' && !regel.lista.includes(x)) throw new Error('The data you entered in cell violates the data validation rules set on this cell.');
                lagg(f.celler, a, b, x);
              });
              return o;
            },
            setValue(x) { return o.setValues(Array.from({ length: nr }, () => Array(nk).fill(x))); },
            setNumberFormat(x) { skriver(); maste(typeof x === 'string', 'format'); varje((a, b) => lagg(f.format, a, b, x === 'General' ? undefined : x)); return o; },
            setNumberFormats(m) { skriver(); matt(m); varje((a, b, i, j) => lagg(f.format, a, b, m[i][j])); return o; },
            getNumberFormats: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nk }, (_, j) => (f.format[r + i - 1] || [])[k + j - 1] || 'General')),
            setDataValidation(x) { skriver(); varje((a, b) => lagg(f.valid, a, b, x)); return o; },
            setFontWeight(x) { skriver(); if (r === 1) f.fet = x; return o; }, setBackground: () => o, setVerticalAlignment: () => o, setWrapStrategy(x) { maste(['CLIP', 'WRAP'].includes(x), 'radbrytning'); return o; },
            clearContent() { skriver(); varje((a, b) => { if (f.celler[a - 1]) f.celler[a - 1][b - 1] = ''; }); return o; },
            clearNote() { skriver(); f.noter = []; return o; },
            _: { r, k, nr, nk }
          };
          return o;
        }
      };
      return api;
    }

    function nyBok(namn, id) {
      const bok = { namn, id, flikar: [], zon: val.appZon };
      bok.flikar.push(nyFlik(bok, 'Blad1'));
      bok.api = {
        _: bok, getId: () => id, getUrl: () => 'https://docs.google.com/spreadsheets/d/' + id + '/edit', getName: () => bok.namn,
        rename(n) { skriver(); bok.namn = n; }, getSheets: () => bok.flikar.slice(), getSpreadsheetTimeZone: () => bok.zon, setSpreadsheetTimeZone(z) { bok.zon = z; },
        getSheetByName: n => bok.flikar.find(f => f._.namn === n) || null,
        insertSheet(n, i) { skriver(); maste(!bok.flikar.some(f => f._.namn.toLowerCase() === n.toLowerCase()), 'fliknamnet finns redan: ' + n); const f = nyFlik(bok, n); bok.flikar.splice(i === undefined ? bok.flikar.length : i, 0, f); return f; },
        deleteSheet(f) { skriver(); maste(bok.flikar.length > 1, 'sista fliken'); bok.flikar.splice(bok.flikar.indexOf(f), 1); }
      };
      return bok;
    }

    // ----- tjänsterna -----
    const kedja = (klar, namn) => { const o = {}; namn.forEach(n => { o[n] = (...a) => { (o.a = o.a || {})[n] = a; return o; }; }); o.create = o.build = () => klar(o.a || {}); return o; };
    const sha256 = rot.fejkSha256;
    const G = {
      Date: FejkDate,
      console: { error: (...a) => v.fel.push(a[0]), log: (...a) => v.logg.push(a.join(' ')), warn: (...a) => v.logg.push(a.join(' ')) },
      PropertiesService: {
        getScriptProperties: () => ({
          getProperty: k => Object.prototype.hasOwnProperty.call(v.egenskaper, k) ? v.egenskaper[k] : null, getProperties: () => Object.assign({}, v.egenskaper),
          setProperty(k, x) { x = String(x); if (new TextEncoder().encode(x).length > 9216) throw new Error('Argument too large: value'); v.egenskaper[k] = x; },
          setProperties(o) { Object.keys(o).forEach(k => this.setProperty(k, o[k])); }, deleteProperty(k) { delete v.egenskaper[k]; }
        })
      },
      CacheService: {
        getScriptCache: () => ({
          get: k => { const c = v.cache[k]; return c && c.till > nuMs() ? c.x : null; },
          put(k, x, s) { maste(k.length <= 250 && s >= 1 && s <= 21600 && typeof x === 'string', 'cache: nyckel, tid eller värde'); v.cache[k] = { x, till: nuMs() + s * 1000 }; }, remove(k) { delete v.cache[k]; }
        })
      },
      LockService: {
        getScriptLock: () => ({
          tryLock(ms) { maste(ms > 0, 'tid'); if (v.vidLas) { const fn = v.vidLas; v.vidLas = null; fn(); } if (v.lasUpptaget) return false; maste(!v.las, 'dubbelt lås'); v.las = true; rakna('las'); return true; },
          waitLock(ms) { if (!this.tryLock(ms)) throw new Error('Lock timeout: another process was holding the lock for too long.'); }, releaseLock() { v.las = false; }, hasLock: () => v.las
        })
      },
      SpreadsheetApp: {
        create(namn) { v.skapade++; const id = 'ark' + v.skapade; v.ark[id] = nyBok(namn, id); return v.ark[id].api; },
        openById(id) { rakna('openById'); if (v.arkTrasigt || !v.ark[id]) throw new Error('Unexpected error while getting the method or property openById on object SpreadsheetApp.'); return v.ark[id].api; },
        flush() { rakna('flush'); }, SheetType: { GRID: 'GRID', OBJECT: 'OBJECT' }, WrapStrategy: { CLIP: 'CLIP', WRAP: 'WRAP', OVERFLOW: 'OVERFLOW' },
        newDataValidation: () => kedja(a => ({ lista: a.requireValueInList[0], tillat: a.setAllowInvalid ? a.setAllowInvalid[0] : true }), ['requireValueInList', 'setAllowInvalid', 'setHelpText']),
        newConditionalFormatRule: () => kedja(a => a, ['whenTextEqualTo', 'setBackground', 'setFontColor', 'setRanges'])
      },
      ScriptApp: {
        newTrigger: namn => kedja(a => { v.klockor.push({ namn, a, getHandlerFunction: () => namn }); }, ['timeBased', 'everyDays', 'atHour', 'nearMinute', 'inTimezone']),
        getProjectTriggers: () => v.klockor.slice(), deleteTrigger(t) { v.klockor.splice(v.klockor.indexOf(t), 1); }, getService: () => ({ getUrl: () => val.url })
      },
      MailApp: { sendEmail(till, amne, text) { if (v.mejlTrasigt) throw new Error('Service invoked too many times for one day: email.'); maste(typeof till === 'string' && typeof amne === 'string' && typeof text === 'string', 'mejl'); v.mejl.push({ till, amne, text }); } },
      Session: { getActiveUser: () => ({ getEmail: () => val.agare === true ? val.epost : val.agare || '' }), getEffectiveUser: () => ({ getEmail: () => val.epost }) },
      Utilities: {
        formatDate(d, zon, m) { maste(arDatum(d) && !isNaN(d.getTime()), 'formatDate behöver ett datum'); return formatera(d, zon, m); }, sleep() {},
        getUuid: () => 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => Math.floor((val.slump || Math.random)() * 16).toString(16)),
        computeDigest: (a, t) => sha256(t).map(b => b > 127 ? b - 256 : b), DigestAlgorithm: { SHA_256: 1 }, Charset: { UTF_8: 1 }
      },
      HtmlService: {
        createHtmlOutput(html) {
          const o = { typ: 'html', titel: '', meta: {}, getContent: () => html, setTitle(t) { o.titel = t; return o; }, addMetaTag(n, c) { maste(['apple-mobile-web-app-capable', 'apple-mobile-web-app-status-bar-style', 'google-site-verification', 'mobile-web-app-capable', 'viewport'].includes(n), 'metataggen är inte tillåten'); o.meta[n] = c; return o; } };
          return o;
        }
      },
      ContentService: { createTextOutput: t => ({ typ: 'text', getContent: () => t, setMimeType(m) { this.mime = m; return this; } }), MimeType: { JSON: 'JSON', TEXT: 'TEXT' } }
    };
    v.globaler = G;

    // ----- köra koden -----
    v.ladda = function (kod, extra) {
      const namn = [...kod.matchAll(/^function\s+(\w+)/gm)].map(m => m[1]), ut = '({' + namn.map(n => n + ": typeof " + n + " === 'function' ? " + n + ' : null').join(',') + '})'; // funktioner inne i SIDA räknas inte
      if (extra && extra.vm) {
        const ctx = extra.vm.createContext(Object.assign({}, G));
        extra.vm.runInContext(kod, ctx, { filename: 'kod.gs' });
        v.fn = extra.vm.runInContext(ut, ctx); v.varde = uttryck => extra.vm.runInContext(uttryck, ctx);
      } else {
        const saknas = ['window', 'document', 'self', 'globalThis', 'fetch', 'setTimeout', 'setInterval', 'URL', 'localStorage', 'crypto', 'TextEncoder', 'process', 'require', 'Buffer', 'btoa', 'atob']; // finns inte i Apps Script
        v.fn = new Function(...Object.keys(G), ...saknas, kod + '\nreturn ' + ut + ';')(...Object.values(G));
      }
      v.funktioner = namn.filter((n, i) => v.fn[n] && namn.indexOf(n) === i);
      return v;
    };
    const koll = svar => { maste(!v.las, 'låset släpptes inte'); return svar; };
    // Som ett anrop från en utloggad besökare på formuläret (kör = Jag, åtkomst = Alla)
    v.post = d => {
      const fore = val.agare; val.agare = false;
      try { return koll(JSON.parse(v.fn.doPost({ postData: { contents: typeof d === 'string' ? d : JSON.stringify(d), type: 'text/plain' } }).getContent())); } finally { val.agare = fore; }
    };
    const inOk = x => x === null || x === undefined || ['string', 'number', 'boolean'].includes(typeof x) || (Array.isArray(x) ? x.every(inOk) : typeof x === 'object' && !arDatum(x) && Object.values(x).every(inOk));
    v.run = function (namn, ...args) {
      if (/_$/.test(namn) || !v.funktioner.includes(namn)) throw new TypeError('google.script.run.' + namn + ' is not a function');
      if (!args.every(inOk)) throw new TypeError('Failed due to illegal value in property');
      const svar = koll2(() => v.fn[namn](...JSON.parse(JSON.stringify(args)).map(x => x)));
      return svar === undefined || !inOk(svar) ? null : JSON.parse(JSON.stringify(svar));
    };
    const koll2 = fn => { try { return fn(); } finally { maste(!v.las, 'låset släpptes inte'); } };
    // Hjälp för test och provsidan
    v.flik = namn => Object.values(v.ark)[Object.keys(v.ark).length - 1].flikar.find(f => f._.namn === namn);
    v.bok = () => Object.values(v.ark)[Object.keys(v.ark).length - 1];
    v.tabell = f => f._.celler.map(r => (r || []).map(c => c === undefined ? '' : c));
    v.rader = namn => { const f = v.flik(namn), t = v.tabell(f), r = t[0]; return t.slice(1).filter(x => x.some(c => c !== '')).map(x => Object.fromEntries(r.map((k, i) => [k, x[i] === undefined ? '' : x[i]]))); };
    v.formler = () => Object.values(v.ark).flatMap(b => b.flikar.flatMap(f => f._.celler.flatMap(r => (r || []).filter(c => c && c.formel).map(c => c.formel))));
    // Som när någon skriver i kalkylarket med tangentbordet. rad = 0 betyder nästa lediga.
    v.skrivForHand = (namn, rad, celler) => {
      const f = v.flik(namn), t = v.tabell(f), rubriker = t[0], nr = rad || f.getLastRow() + 1;
      Object.keys(celler).forEach(k => {
        const i = rubriker.indexOf(k); maste(i >= 0, 'rubriken finns inte: ' + k);
        const fmt = (f._.format[nr - 1] || [])[i], x = celler[k];
        (f._.celler[nr - 1] = f._.celler[nr - 1] || [])[i] = typeof x !== 'string' || fmt === '@' ? x : tolkaInskrivet(x, v.bok().zon);
      });
      for (let i = 0; i < nr; i++) f._.celler[i] = f._.celler[i] || [];
      return nr;
    };
    v.nyFlik = (namn, tabell, rader, kol, typ) => { const b = v.bok(), f = nyFlik(b, namn, rader, kol, typ); (tabell || []).forEach((r, i) => { f._.celler[i] = r.slice(); }); b.flikar.push(f); return f; };
    v.nyBok = namn => { v.skapade++; const id = 'ark' + v.skapade; v.ark[id] = nyBok(namn, id); v.egenskaper.ARK = id; return v.ark[id]; };
    v.stall = (dag, tim, min) => { klocka.riktig = false; klocka.nu = lokal(+dag.slice(0, 4), +dag.slice(5, 7), +dag.slice(8, 10), tim === undefined ? 12 : tim, min || 0, ZON).getTime(); };
    v.vanta = sekunder => { klocka.nu = nuMs() + sekunder * 1000; klocka.riktig = false; };
    return v;
  }

  // SHA-256 i ren JavaScript (webbläsarens är asynkron, Googles är det inte)
  rot.fejkSha256 = function (text) {
    const m = Array.from(new TextEncoder().encode(text)), n = m.length * 8, K = [], H = [], rr = (x, k) => (x >>> k) | (x << (32 - k));
    for (let p = 2, i = 0; i < 64; p++) { let prim = true; for (let q = 2; q * q <= p; q++) if (p % q === 0) prim = false; if (prim) { if (i < 8) H.push((Math.pow(p, 1 / 2) * 4294967296) | 0); K.push((Math.pow(p, 1 / 3) * 4294967296) | 0); i++; } }
    m.push(128); while (m.length % 64 !== 56) m.push(0);
    for (let i = 7; i >= 0; i--) m.push(Math.floor(n / Math.pow(2, 8 * i)) & 255);
    for (let o = 0; o < m.length; o += 64) {
      const w = []; for (let i = 0; i < 64; i++) w[i] = i < 16 ? (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3] : ((rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10)) + w[i - 7] + (rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 16]) | 0;
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) { const t1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0; }
      [a, b, c, d, e, f, g, h].forEach((x, i) => { H[i] = (H[i] + x) | 0; });
    }
    return H.flatMap(x => [24, 16, 8, 0].map(s => (x >>> s) & 255));
  };

  rot.skapaFejk = skapaFejk;
  if (typeof module !== 'undefined' && module.exports) module.exports = { skapaFejk, fejkSha256: rot.fejkSha256 };
})(typeof globalThis !== 'undefined' ? globalThis : this);
