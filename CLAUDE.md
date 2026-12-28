# jakoblaurila.fi

Statisk sida på svenska, finska och engelska. GitHub Pages visar grenen `main`, roten.

- Ändra bara i `_kalla/sajt/`. Roten skrivs över av bygget.
- Textfilerna får innehållsnamn i roten (`js/texts-….js`) så att ändringar syns direkt.
- Bygg: `cd _kalla && npm ci && node bygg.mjs`. Lägg sedan in både `_kalla/` och roten i samma commit.
- All text: `_kalla/sajt/js/texts.js` (sv, fi, en). Formulärets texter: `formtexts.js`. En ändrad text ändras på alla tre språken.
- Inställningar: `_kalla/sajt/js/config.js`: `formUrl` (länk till Google Apps Script), `kandidatnummer` (fastställs 18.3.2027), `epost`, `adress`.
- Adresser per språk: `js/vagar.js`. 3D: `stage.js`, `scenes.js`, `jakke.js`, `crowd.js`, `fx.js`, `parts.js`.
- Startsidan finns i två versioner med samma innehåll. `js/lage.js` väljer: starka enheter får 3D (`stage.js`), alla andra en färdigritad film av samma springtur (`js/film.js`, `sajt/film/`). Hackar 3D byter sidan själv till film. Prova med `?version=film` och `?version=3d`. Knappen `[data-byt]` längst ner byter för hand.
- Varje liten scroll ska synas, också när man är framme vid en text. Ändra inte det i `film.js` (`kamera`, `glid`) eller `app.js` utan att gå igenom hela sidan i små steg.
- Ändras 3D-scenerna eller skyltarnas text måste filmen ritas om: se `_kalla/film/LAS-MIG.md`.
- På datorer ritas 3D via `bild.js` (egen yta + kantutjämning i sista steget), inte direkt på duken: den inbyggda kantutjämningen gav trasiga block i figuren på en del grafikkort. Telefoner ritar direkt på duken.
- Antalet lampor i 3D-scenen ska vara konstant, annars kompileras alla material om och scrollen hackar.
- Skapa `CNAME` först när domänen är köpt.
- Projektet är offentligt: inga lösenord, telefonnummer eller privata uppgifter här.
