# jakoblaurila.fi

Statisk sida på svenska, finska och engelska. GitHub Pages visar grenen `main`, roten.

- Ändra bara i `_kalla/sajt/`. Roten skrivs över av bygget.
- Textfilerna får innehållsnamn i roten (`js/texts-….js`) så att ändringar syns direkt.
- Bygg: `cd _kalla && npm ci && node bygg.mjs`. Lägg sedan in både `_kalla/` och roten i samma commit.
- All text: `_kalla/sajt/js/texts.js` (sv, fi, en). Formulärets texter: `formtexts.js`. En ändrad text ändras på alla tre språken.
- Inställningar: `_kalla/sajt/js/config.js`: `formUrl` (länk till Google Apps Script), `kandidatnummer` (fastställs 18.3.2027), `epost`, `adress`.
- Adresser per språk: `js/vagar.js`.
- Besökarens dator räknar ingen 3D. Startsidan är 14 färdigritade filmklipp (`sajt/film/`, liggande `L-` och stående `P-`), ett per textruta, som `js/film.js` spelar: färden mellan två texter styrs av scrollen åt båda hållen, framme vid texten går en slinga av sig själv. Tider och kantfärger: `js/klipp.js` (skapas av skript).
- Undersidorna: `js/hylla.js` flyttar färdiga bilder av Jakke (`img/jakke/`) mellan hyllorna (`img/h/`, namn efter `data-color` och `data-prop` i `index.html`; en ny kombination måste ritas).
- Vanliga texter ligger ovanpå filmen och kan ändras fritt. Skyltarna i filmen (`wall`, `signs`, `hki` i `texts.js`) kräver att klippen ritas om: `_kalla/film/LAS-MIG.md`. Läggs en textruta till på startsidan behövs ett nytt klipp.
- Håll filmerna små: GitHub Pages tål ungefär 100 GB trafik i månaden, och ett helt besök är 10–12 MB.
- Skapa `CNAME` först när domänen är köpt.
- Projektet är offentligt: inga lösenord, telefonnummer eller privata uppgifter här.
