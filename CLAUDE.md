# jakoblaurila.fi

Statisk sida på svenska, finska och engelska. GitHub Pages visar grenen `main`, roten.

- Ändra bara i `_kalla/sajt/`. Roten och `prov/` skrivs över av bygget.
- En källa ger två versioner: den vanliga sidan i roten (`VERSION === '3d'`, alltid 3D) och provversionen i `prov/` (`VERSION === 'hybrid'`, 3D eller film efter enhet, `noindex`). Bygget gör båda på en gång, så `prov/` finns alltid kvar. En ändring i källan hamnar alltså i båda.
- Textfilerna får innehållsnamn i roten (`js/texts-….js`) så att ändringar syns direkt.
- Bygg: `cd _kalla && npm ci && node bygg.mjs`. Lägg sedan in både `_kalla/` och roten i samma commit.
- All text: `_kalla/sajt/js/texts.js` (sv, fi, en). Formulärets texter: `formtexts.js`. En ändrad text ändras på alla tre språken. Kör sedan `node synka.mjs`, så att de svenska texterna i `index.html` stämmer.
- Inställningar: `_kalla/sajt/js/config.js`: `formUrl` (länk till Google Apps Script), `kandidatnummer` (fastställs 18.3.2027), `epost`, `adress`.
- Adresser per språk: `js/vagar.js`. 3D: `stage.js`, `scenes.js`, `jakke.js`, `crowd.js`, `fx.js`, `parts.js`.
- Den vanliga sidan visar stillbilder i stället för 3D på datorer utan grafikkort (startskriptet i `bygg.mjs`). `?version=3d` visar 3D ändå, till exempel i test.
- I provversionen väljer `js/lage.js`: starka enheter får 3D (`stage.js`), alla andra en färdigritad film av samma springtur (`js/film.js`, `sajt/film/`). Hackar 3D byter sidan själv till film. Prova med `?version=film` och `?version=3d`. Knappen `[data-byt]` längst ner byter för hand.
- Affischen på första skärmen visar det riktiga porträttet (`img/jakob-laurila-affisch-*.webp`), figuren hoppar ut framför. `.plansch` är samma affisch i CSS medan 3D laddas. Stillbilderna `scen-rosta` och `scen-pedersore` och delningsbilden `dela` finns per språk. Använd aldrig `//` mitt i en lång kodrad: resten av raden försvinner.
- Mushjulet: `js/hjul.js`. Ett hack = nästa text på startsidan, långa steg på de andra sidorna. Styrplattor och telefoner lämnas i fred.
- Sökmotorer: titlar (högst 60 tecken) och beskrivningar (120–155) i `UI` i `texts.js`, strukturerad data och sidkarta i `_kalla/sok.mjs`.
- Formulärets mottagare och CRM:et är ett enda Google Apps Script: källan är `_kalla/crm/kod.gs` (motorn) och `_kalla/crm/crm.html` (sidan). `node _kalla/crm/bygg.mjs` gör `_kalla/crm/kampanj-crm.gs`, som Jakob klistrar in på script.google.com. Testa med `node _kalla/crm/prov/t_kod.cjs` och titta på sidan med `node _kalla/crm/prov/prov.mjs`. Ändras formulärets fält måste `kod.gs` ändras också, och samtyckestexten har ett datum i `SAMTYCKE`. Allt raderas från `RADERA_EFTER`. Inga `//` i mallsträngar i `crm.html`: Google läser dem som kommentarer.
- Varje liten scroll ska synas, också när man är framme vid en text. Ändra inte det i `film.js` (`kamera`, `glid`) eller `app.js` utan att gå igenom hela sidan i små steg.
- Ändras 3D-scenerna eller skyltarnas text måste filmen ritas om: se `_kalla/film/LAS-MIG.md`.
- På datorer ritas 3D via `bild.js` (egen yta + kantutjämning i sista steget), inte direkt på duken: den inbyggda kantutjämningen gav trasiga block i figuren på en del grafikkort. Telefoner ritar direkt på duken.
- Antalet lampor i 3D-scenen ska vara konstant, annars kompileras alla material om och scrollen hackar.
- Sidan ligger på jakoblaurila.fi sedan 29.12.2026 (domänen köpt hos Zoner, `CNAME` i roten ska vara kvar). Provversionen: jakoblaurila.fi/prov/.
- Projektet är offentligt: inga lösenord, telefonnummer eller privata uppgifter här.
