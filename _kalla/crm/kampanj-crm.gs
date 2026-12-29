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
const SIDA = `<!DOCTYPE html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Kampanj-CRM</title>
<style>
:root{--natt:#0F1A33;--natt2:#1E2C4E;--bla:#007AC9;--lank:#00609F;--ljus:#94CAED;--blek:#C6DEF5;--bak:#EAF2FA;--is:#F5F9FD;--linje:#CBD8E6;--kant:#6F809C;--text2:#475672;--gul:#FFB81C;--gulbak:#FFF1CC;--gron:#25D366;--rod:#B3261E;--rodbak:#FCEAE8;
 --topp:54px;--flik:62px;--nere:env(safe-area-inset-bottom,0px);--rubrik:"Abril Fatface",Georgia,"Times New Roman",serif;--brod:"Open Sans",-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color-scheme:light}
*,*::before,*::after{box-sizing:border-box}[hidden]{display:none!important}
html,body{height:100%;margin:0;overflow:hidden;background:var(--bak);-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{color:var(--natt);font:400 16px/1.42 var(--brod);font-stretch:88%;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
h1,h2,h3,p,ul,ol,dl,dd,fieldset,legend{margin:0;padding:0;border:0;min-width:0}ul{list-style:none}
button,input,select,textarea{font:inherit;font-stretch:inherit;color:inherit;letter-spacing:inherit}button{cursor:pointer;background:none;border:0;padding:0;text-align:inherit}
a{color:var(--lank);text-underline-offset:.16em}svg{display:block;flex:none}
h1,h2:focus,h3:focus{outline:0}:focus-visible{outline:3px solid var(--bla);outline-offset:2px;border-radius:6px}
.dold{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

/* stomme: flikar nere på telefonen, till vänster på datorn */
#app{height:100%;display:grid;grid-template:var(--topp) minmax(0,1fr) calc(var(--flik) + var(--nere))/minmax(0,1fr);grid-template-areas:"topp" "yta" "flikar"}
#topp{grid-area:topp;background:var(--natt);color:#fff;display:flex;align-items:center;gap:4px;padding:0 6px 0 16px;padding-left:max(16px,env(safe-area-inset-left))}
#topp h1{font:400 25px/1 var(--rubrik);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:4px 0 6px}
#tillbaka{display:flex;align-items:center;gap:4px;min-height:48px;margin-left:-10px;padding:0 14px 0 4px;font-weight:700;flex:1}
#lage{font-size:14px;color:var(--ljus);white-space:nowrap}
.rund{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;flex:none}#topp :focus-visible,#flikar :focus-visible,.remsa :focus-visible{outline-color:var(--gul);outline-offset:-3px}
#yta{grid-area:yta;position:relative;overflow:hidden}
.vy{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.vy:focus{outline:0}
#flikar{grid-area:flikar;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:#fff;border-top:1px solid var(--linje);padding-bottom:var(--nere)}
#flikar button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:var(--text2);font-size:12px;line-height:1.1;font-weight:600;font-stretch:80%}
#flikar button[aria-current]{color:var(--lank)}#flikar button[aria-current]::before{content:"";position:absolute;inset:-1px 18% auto;height:3px;background:var(--bla);border-radius:0 0 3px 3px}
#flikar i{position:absolute;top:5px;left:calc(50% + 5px);min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--gul);color:var(--natt);font:800 12px/19px var(--brod);font-stretch:85%;text-align:center}

/* personkortet glider in över listan på telefonen */
#kort{position:absolute;inset:0;z-index:3;background:var(--bak);overflow-y:auto;overscroll-behavior:contain;transform:translateX(100%);visibility:hidden;transition:transform .22s cubic-bezier(.2,.8,.3,1),visibility 0s .22s}
#kort.pa{transform:none;visibility:visible;transition:transform .22s cubic-bezier(.2,.8,.3,1)}

/* knappar */
.knapp{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:8px 18px;border-radius:8px;background:var(--gul);color:var(--natt);font-weight:700;font-size:17px;line-height:1.15;font-stretch:84%;text-decoration:none;text-align:center;user-select:none;-webkit-user-select:none}
.knapp:active{filter:brightness(.93)}.knapp.gron{background:var(--gron)}.knapp.vit{background:#fff;box-shadow:inset 0 0 0 1.5px var(--kant)}.knapp.rod{background:var(--rod);color:#fff}.knapp.stor{min-height:60px;font-size:20px;width:100%}.knapp.full{width:100%}
.knapp:disabled,.knapp[aria-disabled=true]{background:#DCE4EE;color:#4F5D78;box-shadow:none;cursor:default}
.liten{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:6px 10px;color:var(--lank);font-weight:700;font-size:15px;font-stretch:84%;line-height:1.15;border-radius:6px;text-align:center;text-decoration:none}
.liten.rod{color:var(--rod)}.liten:active{background:var(--blek)}
.kryss{color:var(--text2)}

/* Att göra: fyra köer */
.remsa{background:var(--natt);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:2px 10px 12px;position:sticky;top:0;z-index:2}
.remsa button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:68px;padding:5px 2px 7px;border-radius:8px;background:var(--natt2);color:#fff;font-size:14px;line-height:1.1;font-weight:600;font-stretch:80%;text-align:center}
.remsa b{font:400 29px/1 var(--rubrik)}.remsa .noll{color:#A9B9D3}.remsa button[aria-pressed=true]{background:var(--gul);color:var(--natt)}
.ko>.varning{margin-top:10px}.ko{padding:14px 12px 28px;max-width:640px;margin:0 auto}
.ruta{background:#fff;border-radius:10px;padding:16px}
.uppgift h2{font-size:23px;line-height:1.18;font-weight:800;font-stretch:82%;overflow-wrap:anywhere}.uppgift .rad1{color:var(--text2);margin-top:2px;overflow-wrap:anywhere}
.uppgift .steg{font-size:23px;line-height:1.2;font-weight:800;font-stretch:82%;overflow-wrap:anywhere}
.uppgift .knappar{margin-top:14px}.smaknappar{display:flex;justify-content:space-between;margin:8px -6px -8px;gap:2px}.smaknappar>*{flex:1 1 auto}
.par{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.in{animation:in .24s cubic-bezier(.2,.8,.3,1)}@keyframes in{from{transform:translateY(18px);opacity:.2}}
.fraga{margin-top:14px;padding:12px;border-radius:8px;background:var(--gulbak)}.fraga p{font-weight:700;margin-bottom:8px}
.fakta{display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 14px;margin-top:10px}.fakta dt{color:var(--text2);font-size:15px;line-height:1.5}.fakta dd{overflow-wrap:anywhere;white-space:pre-line}
.mellan{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 4px 4px;min-height:34px}.mellan h2,.mellan h3{font-size:16px;font-weight:700}
.lista{background:#fff;border-radius:10px;overflow:hidden}
.rad{display:flex;align-items:center;width:100%;min-height:60px}.rad+.rad,.lista>li+li{border-top:1px solid var(--linje)}
.rad>.oppna{flex:1;min-width:0;align-self:stretch;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 10px;padding:8px 14px}
.rad .namn{font-weight:700;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rad .under{color:var(--text2);font-size:14.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rad .traff{grid-column:1/-1;font-size:14px;line-height:1.3;color:var(--text2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rad .hoger{display:flex;flex-direction:column;align-items:flex-end;gap:3px;font-size:13px;line-height:1.2;color:var(--text2)}.rad .oppna[aria-current]{background:var(--blek)}.rad .oppna[aria-current] :is(.under,.hoger,.traff){color:var(--natt)}
.rad .oppna:focus-visible{outline-offset:-3px}.rad .gor{display:grid;place-items:center;width:48px;height:48px;margin-right:8px;border-radius:8px;background:var(--gron);color:var(--natt);flex:none}.rad .gor.gul{background:var(--gul)}
.val{list-style:none}.val button,.val a{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:8px 14px;font-weight:600;color:inherit;text-decoration:none}.val button:active{background:var(--blek)}.val small{display:block;font-size:14px;font-weight:400;color:var(--text2);line-height:1.3}.val button:focus-visible{outline-offset:-3px}
.tomt{text-align:center;padding:38px 18px}.tomt h2{font:400 27px/1.15 var(--rubrik);margin-bottom:8px;text-wrap:balance}.tomt p{color:var(--text2);max-width:34ch;margin:0 auto 18px;text-wrap:pretty}.tomt .knapp{margin:4px}
.lankruta h2{font-size:19px;font-weight:800;font-stretch:84%;line-height:1.25}.steglista{margin:8px 0 12px;padding-left:22px}.steglista li{margin:4px 0;padding-left:2px}
.faltrad{display:flex;gap:8px}.faltrad .falt{flex:1;min-width:0}

/* märken */
.marke{display:inline-block;padding:2px 8px;border-radius:4px;font-size:13px;line-height:1.4;font-weight:700;font-stretch:84%;white-space:nowrap;background:var(--blek);color:var(--natt)}
.marke.s-ny{background:var(--gul)}.marke.s-kontaktad{background:var(--blek)}.marke.s-aktiv{background:var(--natt);color:#fff}.marke.s-vilande{background:#fff;box-shadow:inset 0 0 0 1px var(--kant);color:var(--text2)}.marke.s-nej{background:#E3E8EF;color:var(--text2)}
.ung{color:#6B4600;font-weight:700}.ung.fel,.sen{color:var(--rod);font-weight:700}

/* Alla */
.sokdel{position:sticky;top:0;z-index:2;background:var(--bak);padding:10px 12px 6px;border-bottom:1px solid var(--linje)}
.sokfalt{position:relative}.sokfalt svg{position:absolute;left:12px;top:12px;color:var(--text2);pointer-events:none}.sokfalt input{padding-left:42px;padding-right:44px}.sokfalt button{position:absolute;right:0;top:0;width:44px;height:48px;display:grid;place-items:center;color:var(--text2)}
.sokfalt input::-webkit-search-cancel-button{display:none}
.filterrad{display:flex;gap:7px;overflow-x:auto;margin:8px -12px 0;padding:2px 12px 4px;scrollbar-width:none}.filterrad::-webkit-scrollbar{display:none}
.chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:4px 13px;border-radius:8px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--kant);font-size:15px;font-weight:600;font-stretch:84%;white-space:nowrap;flex:none;line-height:1.2}
.chip{max-width:100%}.chip>span{overflow:hidden;text-overflow:ellipsis}.chip small{font-size:14px;font-weight:400;color:var(--text2)}.chip[aria-pressed=true]{background:var(--natt);box-shadow:none;color:#fff}.chip[aria-pressed=true] small{color:var(--blek)}.chip:disabled{opacity:1;color:var(--text2);box-shadow:inset 0 0 0 1.5px var(--linje);cursor:default}
.antal{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 0 0 2px;min-height:44px;font-size:15px;color:var(--text2)}.antal strong{color:var(--natt)}
.antal select{border:0;background:transparent;min-height:44px;font-size:16px;font-weight:700;font-stretch:84%;color:var(--lank);max-width:150px;padding:0 2px;text-align-last:right}
.listdel{padding:0 0 24px}.listdel .lista{border-radius:0;background:#fff;border-bottom:1px solid var(--linje)}.ortrubrik{background:var(--bak);padding:12px 14px 5px;font-weight:700;font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:8px}

/* personkortet */
.inre{padding:16px 12px 36px;max-width:1080px;margin:0 auto}
.phuvud{padding:0 4px}.phuvud h2{font:400 30px/1.12 var(--rubrik);overflow-wrap:anywhere;text-wrap:balance}.phuvud p{color:var(--text2);margin-top:4px;overflow-wrap:anywhere}
.varning{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 10px 8px 12px;border-radius:8px;background:var(--gulbak);line-height:1.3}.varning span{flex:1;overflow-wrap:anywhere;padding:4px 0}.phuvud .varning{margin-left:-4px;margin-right:-4px}.varning.fel{background:var(--rodbak)}.varning .liten{flex:none;max-width:45%}
.kontakt{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin:14px 0}
.kontakt a,.kontakt button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:64px;border-radius:8px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--kant);color:var(--natt);font-size:15px;font-weight:700;font-stretch:82%;text-decoration:none;line-height:1.1}.kontakt .gron{background:var(--gron);box-shadow:none}.kontakt .gul{background:var(--gul);box-shadow:none}
.kontakt:empty{display:none}.del{background:#fff;border-radius:10px;padding:14px;margin-top:10px}.del>h2,.del>h3,.del>.huvudrad h3{font-size:16px;font-weight:700;line-height:1.3}.del>h2,.del>h3{margin-bottom:8px}.del .fakta{margin-top:0}.del>h3.lagre{margin-top:16px}.ansvar{display:flex;align-items:center;gap:12px;margin-top:12px}.ansvar .etikett{margin:0}
.huvudrad{display:flex;align-items:center;justify-content:space-between;min-height:30px;margin-bottom:6px}.huvudrad .liten{margin:-8px -8px -8px 0}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,auto);background:var(--bak);border-radius:8px;padding:3px;gap:2px}.seg label{position:relative;display:grid}.seg input{position:absolute;inset:0;opacity:0;margin:0;width:100%;height:100%;cursor:pointer}
.seg span{display:grid;place-items:center;text-align:center;min-height:44px;padding:2px 5px;border-radius:6px;font-size:15px;line-height:1.1;font-weight:600;font-stretch:78%}.seg input:checked+span{background:var(--natt);color:#fff}.seg input:focus-visible+span{outline:3px solid var(--bla);outline-offset:1px}
.seg.wa input:checked+span{background:var(--gron);color:var(--natt)}.seg.wa label:first-child input:checked+span{background:var(--natt);color:#fff}
.datum{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.datum .chip{flex:1 1 auto;justify-content:center;padding:4px 8px}.datumruta{position:relative;flex:1 1 140px}.datumruta span{display:none;position:absolute;left:13px;top:13px;pointer-events:none;color:#5E6D88;line-height:1.35}@supports(-webkit-touch-callout:none){.datumruta.tom span{display:block}} /* iPhone visar annars en tom ruta */

.falt{display:block;width:100%;min-height:48px;padding:10px 12px;border:1.5px solid var(--kant);border-radius:8px;background:#fff;font-size:16px;line-height:1.35;appearance:none;-webkit-appearance:none}.falt::placeholder{color:#5E6D88;opacity:1}.falt:focus{outline:3px solid var(--ljus);outline-offset:0;border-color:var(--bla)}
textarea.falt{resize:none;min-height:76px}select.falt{appearance:auto;-webkit-appearance:auto}.falt[aria-invalid=true]{border-color:var(--rod);border-width:2px}
.etikett{display:block;font-weight:700;font-size:15px;margin:0 0 5px}.etikett small{font-weight:400;color:var(--text2);font-size:14px}.hjalp{font-size:14.5px;color:var(--text2);line-height:1.38}.feltext{color:var(--rod);font-weight:600;font-size:15px;margin-top:5px}
.antnod{margin-top:8px;display:flex;justify-content:flex-end}.anteckningar{margin-top:4px}.anteckningar li{padding:10px 0;border-top:1px solid var(--linje)}.anteckningar li:first-child{border-top:0}.anteckningar p{white-space:pre-wrap;overflow-wrap:anywhere}.anteckningar time,.anteckningar .tid{font-size:14px;color:var(--text2)}
.slut{display:flex;justify-content:space-between;margin:12px 0 0;gap:8px;flex-wrap:wrap}

.numret{display:flex;flex-wrap:wrap;gap:2px 12px;margin:10px 4px -6px;font-size:18px;font-weight:700;font-variant-numeric:tabular-nums}.numret .sen{font-size:15px;align-self:center}.egentext{margin-top:7px}.knapp small{display:block;font-size:13.5px;font-weight:600;margin-top:2px}.egen{max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rad .under.ung{color:var(--rod)}

/* formulär */
.form .seg{background:#fff;box-shadow:inset 0 0 0 1.5px var(--kant)}.form{padding:14px 12px 36px;max-width:640px;margin:0 auto}.grupp{margin-top:16px}.grupp:first-child{margin-top:0}.vagg{display:grid;gap:16px}.grupp .chips{margin-top:2px}
.kryssrad{display:flex;gap:12px;align-items:flex-start;padding:12px;border-radius:8px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--kant);cursor:pointer;line-height:1.35}.kryssrad input,.bock input{width:24px;height:24px;margin:0;accent-color:var(--bla);flex:none}.kryssrad.fel{box-shadow:inset 0 0 0 2px var(--rod)}
.kryssrad.gronkant:has(:checked){background:#E3F9EB}
.klart{text-align:center;padding:30px 18px}.klart h2{font:400 28px/1.15 var(--rubrik);margin-bottom:16px;overflow-wrap:anywhere}.klart .knapp{margin-top:8px}

/* dialoger */
dialog{border:0;padding:0;color:inherit;background:#fff;width:100%;max-width:560px;max-height:min(92%,860px);margin:auto auto 0;border-radius:14px 14px 0 0;overflow:hidden}dialog[open]{display:flex;flex-direction:column;animation:upp .2s cubic-bezier(.2,.8,.3,1)}dialog::backdrop{background:rgba(15,26,51,.55)}@keyframes upp{from{transform:translateY(40px);opacity:.3}}
dialog header{display:flex;align-items:center;padding:8px 6px 6px 16px;border-bottom:1px solid var(--linje)}dialog header h2{flex:1;font-size:19px;font-weight:800;font-stretch:84%;line-height:1.2;overflow-wrap:anywhere;padding:6px 0}
.dkropp{padding:16px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto}.dkropp>*+*{margin-top:14px}.dfot{display:flex;gap:8px;padding:10px 16px calc(12px + var(--nere));border-top:1px solid var(--linje)}.dfot .knapp{flex:1}.dfot .knapp.stor{width:auto}
.bock{display:flex;align-items:center;gap:12px;min-height:52px;padding:6px 14px;cursor:pointer}.bock span{min-width:0;overflow-wrap:anywhere;line-height:1.25}.bock small{color:var(--text2);font-size:14px;display:block}

/* bubblor */
#bubblor{position:fixed;z-index:20;left:10px;right:10px;bottom:calc(var(--flik) + var(--nere) + 10px);display:grid;gap:8px;justify-items:center;pointer-events:none}
.bubbla{pointer-events:auto;display:flex;align-items:center;gap:6px;width:100%;max-width:520px;min-height:52px;padding:4px 6px 4px 16px;border-radius:8px;background:var(--natt);color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.35),0 6px 20px rgba(15,26,51,.35);line-height:1.3;animation:in .2s}.bubbla span{flex:1;padding:8px 0;overflow-wrap:anywhere}.bubbla button{min-height:44px;padding:0 12px;color:var(--gul);font-weight:700;flex:none}.bubbla .rund{width:44px;padding:0;color:#fff}.bubbla.fel{background:var(--rod)}.bubbla.fel button{color:#fff;text-decoration:underline;text-underline-offset:.2em}.bubbla :focus-visible{outline-color:#fff;outline-offset:-2px}

.hjalp.sen{color:var(--rod)}

/* siffror */
.siffror{padding:14px 12px 32px;max-width:1080px;margin:0 auto;display:grid;gap:10px}.stora{display:grid;grid-template-columns:1fr 1fr;gap:10px}.stora button,.stora>div{display:flex;flex-direction:column;justify-content:flex-start;gap:4px;width:100%;line-height:1.3}.stora b{display:block;font:400 46px/1 var(--rubrik)}.siffror .del{margin:0}
.stapel{display:grid;grid-template-columns:118px minmax(0,1fr) 34px;align-items:center;gap:10px;width:100%;min-height:44px;padding:2px 0;font-size:15px;line-height:1.2}.stapel>span:first-child{overflow-wrap:anywhere}.stapel .spar{height:12px}.stapel .fyll{display:block;height:12px;min-width:2px;border-radius:0 4px 4px 0;background:var(--bla)}.stapel b{text-align:right;font-variant-numeric:tabular-nums}
.andelar{display:flex;gap:2px;height:20px;margin:4px 0 6px}.andelar i{display:block;border-radius:2px;min-width:3px}.andelar i:first-child{border-radius:6px 2px 2px 6px}.andelar i:last-child{border-radius:2px 6px 6px 2px}.forklar{width:100%;display:flex;align-items:center;gap:10px;min-height:44px}.forklar i{width:14px;height:14px;border-radius:3px;flex:none}.forklar span{flex:1}.forklar b{font-variant-numeric:tabular-nums}
.f1{background:#0E8F4B}.f2{background:var(--bla)}.f3{background:var(--gul)}

/* inställningar */
.inst{padding:14px 12px 36px;max-width:640px;margin:0 auto;display:grid;gap:10px}.inst .del{margin:0}.inst .grupp{margin-top:14px}.stoppa{display:flex;gap:2px;flex-wrap:wrap;align-items:center;font-size:14.5px;color:var(--text2)}
.radio{display:flex;gap:12px;align-items:center;min-height:48px;cursor:pointer}.radio input{width:22px;height:22px;margin:0;accent-color:var(--bla);flex:none}

/* medan sidan laddar */
.skelett{padding:14px 12px;display:grid;gap:12px}.skelett i{display:block;border-radius:8px;background:#D7E4F1;animation:blek 1.3s ease-in-out infinite alternate}@keyframes blek{to{opacity:.45}}
.snurr{animation:snurr .9s linear infinite}@keyframes snurr{to{transform:rotate(360deg)}}

@media(max-width:370px){.seg span{font-size:14px;font-stretch:75%;padding:2px 3px}.stapel{grid-template-columns:100px minmax(0,1fr) 32px}.remsa button{font-size:13px}.liten{font-size:14.5px;padding:6px 6px}}
@media(min-width:900px){
 :root{--topp:60px;--flik:0px}body{font-size:15.5px}
 #app{grid-template:var(--topp) minmax(0,1fr)/212px minmax(0,1fr);grid-template-areas:"flikar topp" "flikar yta"}
 #topp{padding-left:20px}#topp h1{font-size:28px}#tillbaka{display:none}
 #flikar{grid-template-columns:none;grid-auto-rows:50px;align-content:start;gap:4px;background:var(--natt);border:0;border-right:1px solid var(--natt2);padding:72px 10px 10px}
 #flikar button{flex-direction:row;justify-content:flex-start;gap:12px;padding:0 14px;font-size:16px;color:#fff;border-radius:8px;font-stretch:84%}#flikar button:hover{background:var(--natt2)}#flikar button[aria-current]{background:var(--bla);color:#fff}#flikar button[aria-current]::before{display:none}#flikar i{position:static;margin-left:auto}
 .delad .vy{right:auto;width:clamp(390px,34vw,470px);border-right:1px solid var(--linje)}
 #kort{transform:none;visibility:visible;transition:none;left:clamp(390px,34vw,470px);display:none}.delad #kort{display:block}
 .inre{padding:22px 24px 40px}.numret{margin-left:0}.kontakt a,.kontakt button{font-size:14px;font-stretch:78%}.phuvud{padding:0}.phuvud .varning{margin-left:0;margin-right:0}.del{padding:16px 18px}
 .remsa{padding:2px 12px 12px}.knapp:hover{filter:brightness(.96)}.liten:hover{background:var(--blek)}.rad .oppna:hover:not([aria-current]){background:var(--is)}.val button:hover,.val a:hover{background:var(--is)}.stapel:hover,.forklar:hover{background:var(--is)}
 .personfalt{grid-template-columns:1fr 1fr}.personfalt>:nth-child(n+5){grid-column:1/-1}
 dialog{margin:auto;border-radius:14px}.dfot{padding-bottom:14px}
 #bubblor{left:auto;right:20px;bottom:20px;width:440px}
 .siffror{grid-template-columns:1fr 1fr;padding:22px 24px;align-items:start}.siffror .bred{grid-column:1/-1}.form,.inst{padding:22px 24px 48px;margin:0;max-width:720px}.stapel{min-height:36px}
}
@media(min-width:1180px){.inre{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:14px;align-items:start}.phuvud{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}}
@media(forced-colors:active){.seg input:checked+span,.chip[aria-pressed=true],.remsa button[aria-pressed=true]{outline:2px solid}}
</style>
</head>
<body>
<div id="app">
<header id="topp"></header>
<main id="yta"><div id="kort"></div></main>
<nav id="flikar" aria-label="Meny"></nav>
</div>
<div id="bubblor" role="status"></div>
<datalist id="orter"></datalist><datalist id="ansvariga"></datalist>
<script>
(function () {
'use strict';
/* Kampanj-CRM: hela gränssnittet. Allt som kommer utifrån visas med textContent (el och ikon), aldrig som HTML. */
var D = document, W = window;
var FORMULAR = 'https://optiscalesolutions.github.io/jakoblaurila/hang-med/';
var RADERAS = '2027-05-31';
var STATUS = ['Ny', 'Kontaktad', 'Aktiv', 'Vilande', 'Nej tack'];
var GRUPP = [['', 'Inte med'], ['Vill vara med', 'Vill med'], ['Inbjuden', 'Inbjuden'], ['Med i gruppen', 'Med']];
var ROLLER = { red: 'Redigerare', klipp: 'Clipper', post: 'Lägga ut klipp', flyer: 'Flyers', skylt: 'Skyltar', event: 'Evenemang', kor: 'Körning', bjud: 'Bjuda in Jakob', ide: 'Egen idé', allt: 'Allt går', stod: 'Stödgrupp', dela: 'Dela inlägg', mark: 'Plats för skylt', foto: 'Foto och film' };
var ROLLVAL = ['red', 'flyer', 'skylt', 'event', 'kor', 'bjud', 'klipp', 'post', 'ide', 'allt'];
var NAR = { vardagar: 'Vardagar', 'kvällar': 'Kvällar', veckoslut: 'Veckoslut', 'hemifrån': 'Hemifrån', allt: 'Allt går' };
var TAL = { svenska: 'Svenska', finska: 'Finska', engelska: 'Engelska' };
var MOTE = { 'träffas': 'när ni träffas', ringa: 'på telefon', video: 'i ett videosamtal' };
var SPRAK = { sv: 'Svenska', fi: 'Finska', en: 'Engelska' };
var SPRAKTAL = { sv: 'svenska', fi: 'finska', en: 'engelska' };
var ALDER = { '15-17': '15–17 år', '18+': '18 år eller äldre' };
var MALLNAMN = { grupp: 'Inbjudan', red: 'Redigering', hej: 'Hej' };
var ORTER = ['Vasa/Vaasa', 'Korsholm/Mustasaari', 'Pedersöre/Pedersören kunta', 'Jakobstad/Pietarsaari', 'Nykarleby/Uusikaarlepyy', 'Vörå/Vöyri', 'Larsmo/Luoto', 'Kronoby/Kruunupyy', 'Malax/Maalahti', 'Korsnäs/Korsnas', 'Närpes/Närpiö', 'Kristinestad/Kristiinankaupunki', 'Kaskö/Kaskinen', 'Karleby/Kokkola', 'Laihela/Laihia', 'Storkyro/Isokyrö', 'Seinäjoki', 'Helsingfors/Helsinki', 'Åbo/Turku', 'Esbo/Espoo', 'Tammerfors/Tampere'];
var AMNE = { sv: 'Hälsningar från Jakob Laurilas kampanj', fi: 'Terveisiä Jakob Laurilan kampanjasta', en: 'Hello from Jakob Laurila’s campaign' };
var ARGUMENT = {
  spara: function (o) { return [o.id, o.andr]; }, anteckna: function (o) { return [o.id, o.text]; }, laggTill: function (o) { return [o.person]; },
  taBort: function (o) { return [o.id]; }, slaIhop: function (o) { return [o.id, o.bort]; }, sparaInstallningar: function (o) { return [o.delar]; }
};

/* ---------- små hjälpare ---------- */
function satt(n, namn, v) {
  if (v == null || v === false) return;
  if (namn.slice(0, 2) === 'on') n.addEventListener(namn.slice(2), v);
  else if (namn === 'href') { if (/^(https?|tel|sms|mailto|blob):/i.test(v)) n.setAttribute('href', v); }
  else if (namn === 'value' || namn === 'checked' || namn === 'disabled' || namn === 'hidden') n[namn] = v;
  else n.setAttribute(namn, v === true ? '' : v);
}
function fyll(n, barn) {
  if (barn == null || barn === false || barn === '') return;
  if (Array.isArray(barn)) barn.forEach(function (b) { fyll(n, b); });
  else n.appendChild(barn.nodeType ? barn : D.createTextNode(String(barn)));
}
/* el('button.knapp.gron', {onclick: f}, 'text', nod, [fler]) */
function el(tagg, egenskaper) {
  var delar = tagg.split('.'), n = D.createElement(delar.shift()), i = 1;
  if (delar.length) n.className = delar.join(' ');
  if (n.tagName === 'BUTTON') n.type = 'button';
  if (egenskaper && typeof egenskaper === 'object' && !egenskaper.nodeType && !Array.isArray(egenskaper)) { Object.keys(egenskaper).forEach(function (k) { satt(n, k, egenskaper[k]); }); i = 2; }
  for (; i < arguments.length; i++) fyll(n, arguments[i]);
  return n;
}
var IKON = {
  ring: 'M6 3h3l2 5-2.500 1.700a12 12 0 0 0 5.800 5.800L16 13l5 2v3a3 3 0 0 1-3.200 3A15.500 15.500 0 0 1 3 6.200 3 3 0 0 1 6 3z',
  wa: 'M12 3a9 9 0 0 0-7.800 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3z M9.300 7.800c-1.200.8-1.200 2.400 0 4.200 1.200 1.900 3 3.200 4.600 3.300 1 0 1.900-.6 2.100-1.500l-2-1.200-1 .8c-1-.5-1.800-1.300-2.300-2.300l.8-1z',
  sms: 'M4 5h16v11H11l-4.500 4v-4H4z M8 9h8 M8 12.500h5', mejl: 'M3 6h18v13H3z M3.500 6.500 12 13l8.500-6.500',
  lista: 'M4 6h.01 M4 12h.01 M4 18h.01 M9 6h11 M9 12h11 M9 18h11', gora: 'M4 12.500l5 5L20 6.500', plus: 'M12 5v14 M5 12h14', siffror: 'M5 20v-7 M12 20V4 M19 20v-11', folk: 'M9 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400z M2.500 20c.3-3.700 3-5.700 6.500-5.700s6.200 2 6.500 5.700 M16 4.600a3.600 3.600 0 0 1 0 6.600 M18 14.600c2 .8 3.300 2.600 3.500 5.400',
  inst: 'M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 4.500v5 M9 14.500v5', om: 'M20 5v5h-5 M20 10a8 8 0 1 0 .3 4.500', bak: 'M14.500 5 8 12l6.500 7', fram: 'M9 5l6.500 7L9 19', kryss: 'M6 6l12 12 M18 6 6 18', sok: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13z M15.500 15.500 20.500 20.500',
  filter: 'M4 6h16 M7 12h10 M10 18h4', kopia: 'M8 8h12v12H8z M16 8V4H4v12h4', kort: 'M5 3h14v18H5z M12 12a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600z M8.500 17c.4-2 1.700-3 3.500-3s3.100 1 3.500 3', varna: 'M12 4 2.800 20h18.400z M12 10v4.500 M12 17.200v.1', ut: 'M14 4h6v6 M20 4l-9 9 M17 14v6H4V7h6'
};
function ikon(namn, storlek) {
  var ns = 'http://www.w3.org/2000/svg', s = D.createElementNS(ns, 'svg'), p = D.createElementNS(ns, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', storlek || 22); s.setAttribute('height', storlek || 22); s.setAttribute('aria-hidden', 'true');
  p.setAttribute('d', IKON[namn]); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', namn === 'lista' ? 2.4 : 2); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
  s.appendChild(p); return s;
}
function minns(namn, v) {
  try { if (v === undefined) return JSON.parse(W.localStorage.getItem('kampanj-' + namn)); if (v === null) W.localStorage.removeItem('kampanj-' + namn); else W.localStorage.setItem('kampanj-' + namn, JSON.stringify(v)); } catch (e) { return null; }
}
/* tar bort osynliga tecken som kan vända på text eller gömma sig i nummer */
function ren(s) { return String(s == null ? '' : s).replace(/[\\u00ad\\u061c\\u200b\\u200e\\u200f\\u2028-\\u202e\\u2060-\\u2069\\ufeff]/g, ''); }
function norm(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/\\s+/g, ' ').trim(); }
function stor(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function flertal(n, en, fler) { return n + ' ' + (n === 1 ? en : fler); }
function fornamn(p) { return (String(p.namn || '').trim().split(/\\s+/)[0]) || 'personen'; }
function smal() { return !W.matchMedia('(min-width:900px)').matches; }
function har(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
/* slår upp ett namn, bara bland de egna */
function ur(o, k) { return har(o, k) ? o[k] : k; }
function visaNamn(p) { return p.namn || visaNummer(p.telefon) || p.epost || 'Utan namn'; }
function lika(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

/* ---------- datum (alltid finsk tid) ---------- */
var FDAG = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit' });
var FTID = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit' });
function dag(d) { try { return FDAG.format(d || new Date()); } catch (e) { return ''; } }
function plus(d, n) { var t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
function dagarTill(d) { return Math.round((Date.parse(d + 'T12:00:00Z') - Date.parse(dag() + 'T12:00:00Z')) / 864e5); }
function kortDatum(d) { var x = d.split('-'); return +x[2] + '.' + +x[1] + '.' + (x[0] === dag().slice(0, 4) ? '' : x[0]); }
function datumText(d) {
  if (!/^\\d{4}-\\d\\d-\\d\\d$/.test(d)) return '';
  var n = dagarTill(d);
  if (n === 0) return 'i dag'; if (n === 1) return 'i morgon'; if (n === -1) return 'i går';
  return ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'][new Date(d + 'T12:00:00Z').getUTCDay()] + ' ' + kortDatum(d);
}
function tidText(iso) {
  var t = new Date(iso); if (!iso || isNaN(t)) return '';
  var d = dag(t), kl = ' kl. ' + FTID.format(t).replace(':', '.'), n = dagarTill(d);
  return (n === 0 ? 'i dag' : n === -1 ? 'i går' : kortDatum(d)) + kl;
}
function sedan(iso) {
  var t = new Date(iso); if (!iso || isNaN(t)) return '';
  var n = -dagarTill(dag(t)); return n <= 0 ? 'i dag' : n === 1 ? 'i går' : n < 14 ? 'för ' + n + ' dagar sedan' : kortDatum(dag(t));
}

/* ---------- nummer, orter, länkar, texter ---------- */
function nummer(t) {
  t = ren(t); var plusForst = /^\\s*\\+/.test(t), s = t.replace(/\\D/g, '');
  if (!s) return '';
  if (!plusForst) { if (s.slice(0, 2) === '00') s = s.slice(2); else if (s.charAt(0) === '0') s = '358' + s.slice(1); else if (/^(4|50)/.test(s) && s.length <= 10) s = '358' + s; }
  if (s.slice(0, 4) === '3580') s = '358' + s.slice(4);
  return s.length >= 7 && s.length <= 15 ? s : '';
}
/* Säger till om numret är utländskt eller kan kosta extra */
function dyrt(t) { var s = nummer(t); return !s ? '' : s.slice(0, 3) !== '358' ? 'Utländskt nummer' : /^358(600|700|100|200|300)/.test(s) ? 'Numret kan kosta extra' : ''; }
function visaNummer(t) {
  var s = nummer(t); if (!s) return String(t || '');
  if (s.slice(0, 3) === '358') { var r = '0' + s.slice(3); return r.slice(0, 3) + ' ' + r.slice(3).replace(/(\\d{3})(?=\\d{2,})/g, '$1 '); }
  return String(t).trim().charAt(0) === '+' ? String(t).trim() : '+' + s;
}
var ORTNYCKEL = {}; ORTER.forEach(function (o) { var d = o.split('/'); d.forEach(function (x) { ORTNYCKEL[norm(x)] = d[0]; }); });
function ortNamn(o) { var k = norm(o); if (!k) return ''; if (har(ORTNYCKEL, k)) return ORTNYCKEL[k];
  var del = k.split(/[\\/,()]/).map(norm).filter(function (x) { return har(ORTNYCKEL, x); })[0]; return del ? ORTNYCKEL[del] : stor(String(o).trim().replace(/\\s+/g, ' ')); }
function ortSok(o) { var n = norm(ortNamn(o)); return o + ' ' + (ORTER.filter(function (x) { return norm(x.split('/')[0]) === n; })[0] || ''); } /* svenska och finska namnet */
function webblank(v) {
  v = ren(v).trim(); if (!v || /\\s/.test(v)) return null;
  if (!/^https?:/i.test(v)) { if (/^[a-z][a-z0-9+.-]*:/i.test(v) || !/^[^\\/@]+\\.[a-z]{2,}([\\/?#]|$)/i.test(v)) return null; v = 'https://' + v; }
  try { var u = new URL(v); return (u.protocol === 'https:' || u.protocol === 'http:') && !u.username ? u.href : null; } catch (e) { return null; }
}
function grupplank(v) { var m = /chat\\.whatsapp\\.com\\/((?:invite\\/)?[A-Za-z0-9_-]{8,})/.exec(String(v || '')); return m ? 'https://chat.whatsapp.com/' + m[1] : ''; }
function sprakFor(p) { return har(SPRAK, p.sprak) ? p.sprak : 'sv'; }
function mallText(namn, p, sprak) {
  var m = S.inst.mallar || {}, t = ((m[sprak] || {})[namn] || (m.sv || {})[namn] || 'Hej {namn}!');
  return t.replace(/\\{(namn|lank)\\}/g, function (_, v) { return v === 'lank' ? S.inst.gruppLank || '' : p.namn ? fornamn(p) : ''; }).trim();
}
function kanalLank(kanal, p, text, sprak) {
  var n = nummer(p.telefon), t = encodeURIComponent(text || '');
  if (kanal === 'ring') return 'tel:+' + n;
  if (kanal === 'wa') return 'https://wa.me/' + n + (t ? '?text=' + t : '');
  if (kanal === 'sms') return 'sms:+' + n + (t ? '?&body=' + t : '');
  return 'mailto:' + encodeURIComponent(String(p.epost).trim()).replace('%40', '@') + '?subject=' + encodeURIComponent(AMNE[sprak || 'sv']) + (t ? '&body=' + t.replace(/%0A/g, '%0D%0A') : '');
}
/* WhatsApp öppnas i en ny flik. Telefon, sms och e-post måste gå via _top för att fungera i Googles ram. */
function mal(kanal) { return kanal === 'wa' ? { target: '_blank', rel: 'noopener' } : { target: '_top', rel: 'noopener' }; }
function lank(klass, kanal, href, extra, barn) { return el('a' + klass, Object.assign({ href: href }, mal(kanal), extra), barn); }
function harMejl(p) { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(p.epost || '').trim()); }

/* ---------- läget ---------- */
var S = {
  laddat: false, fel: '', bas: new Map(), ant: [], inst: { gruppLank: '', mejl: 'direkt', mallar: {} }, arkUrl: '', version: '', hamtad: 0, hamtar: false, klocka: 0,
  bekr: {}, borta: {}, ops: [], miss: [], vy: minns('vy') || 'gora', ko: '', valda: null, senare: {}, ringde: {}, sort: minns('sort') || 'nyast', sok: '', filter: tomtFilter(minns('filter')),
  utkast: minns('utkast') || {}, mallar: minns('mallar'), mallsprak: 'sv', lankUtkast: ''
};
function tomtFilter(f) { var u = {}; ['status', 'whatsapp', 'roller', 'ort', 'alder', 'sprak', 'nar', 'ansvarig', 'annat'].forEach(function (k) { u[k] = f && Array.isArray(f[k]) ? f[k] : []; }); return u; }
if (['gora', 'alla', 'ny', 'siffror', 'inst'].indexOf(S.vy) < 0 || S.vy === 'ny') S.vy = 'gora';

function snygga(p) {
  var u = {};
  ['id', 'skickat', 'status', 'whatsapp', 'namn', 'telefon', 'epost', 'ort', 'alder', 'ide', 'mote', 'lank', 'ovrigt', 'sprak', 'samtycke', 'ansvarig', 'nasta', 'nastaDatum', 'kalla', 'uppdaterad', 'statusText', 'whatsappText'].forEach(function (k) { u[k] = ren(p[k]); });
  ['roller', 'nar', 'tal'].forEach(function (k) { u[k] = Array.isArray(p[k]) ? p[k].map(String) : []; });
  u.vardnad = p.vardnad === true; u.status = STATUS.indexOf(u.status) < 0 ? 'Ny' : u.status; if (!GRUPP.some(function (g) { return g[0] === u.whatsapp; })) u.whatsapp = ''; return u;
}
var minne = null; /* räknas ut på nytt när något har ändrats */
function data() {
  if (minne) return minne;
  var m = minne = { alla: [], per: new Map(), ant: Object.create(null), tel: Object.create(null), mejl: Object.create(null) };
  S.bas.forEach(function (p, id) { m.per.set(id, p); });
  S.ops.forEach(function (o) {
    if (o.typ === 'spara' && m.per.has(o.id)) m.per.set(o.id, Object.assign({}, m.per.get(o.id), 'status' in o.andr ? { statusText: '' } : null, 'whatsapp' in o.andr ? { whatsappText: '' } : null, o.andr));
    if (o.typ === 'taBort') m.per.delete(o.id);
  });
  S.ant.forEach(function (a) { (m.ant[a.id] = m.ant[a.id] || []).push(a); });
  S.ops.forEach(function (o) { if (o.typ === 'anteckna') (m.ant[o.id] = m.ant[o.id] || []).push({ id: o.id, tid: new Date(o.tid).toISOString(), text: o.text, vantar: true }); });
  Object.keys(m.ant).forEach(function (k) { m.ant[k].sort(function (a, b) { return a.tid < b.tid ? 1 : a.tid > b.tid ? -1 : 0; }); });
  m.per.forEach(function (p) {
    m.alla.push(p); var t = nummer(p.telefon), e = norm(p.epost);
    if (t) (m.tel[t] = m.tel[t] || []).push(p.id); if (e) (m.mejl[e] = m.mejl[e] || []).push(p.id);
  });
  return m;
}
function person(id) { return data().per.get(id) || null; }
function dubbletter(p) {
  var m = data(), u = [], t = nummer(p.telefon), e = norm(p.epost);
  [[t && m.tel[t], 'nummer'], [e && m.mejl[e], 'e-post']].forEach(function (x) { (x[0] || []).forEach(function (id) { if (id !== p.id && !u.some(function (y) { return y.p.id === id; })) u.push({ p: m.per.get(id), vad: x[1] }); }); });
  return u;
}
function video(p) { return p.roller.indexOf('red') >= 0 || p.roller.indexOf('klipp') >= 0; }
function ung(p) { return p.alder === '15-17'; }
function fragaHemma(p) { return ung(p) && !p.vardnad; } /* får inte bjudas in än */
function rollnamn(p) { return p.roller.map(function (r) { return ur(ROLLER, r); }); }
function koer() {
  var i = dag(), k = { grupp: [], red: [], nya: [], steg: [] };
  data().alla.forEach(function (p) {
    if (p.status === 'Nej tack') return;
    var sen = p.nastaDatum > i;
    if (p.whatsapp === 'Vill vara med') k.grupp.push(p);
    if (p.nastaDatum && !sen) k.steg.push(p);
    if (p.status !== 'Ny' || p.statusText || p.nastaDatum) return;
    if (video(p)) k.red.push(p); else if (p.whatsapp !== 'Vill vara med' && (p.roller.length || !p.whatsapp)) k.nya.push(p);
  });
  var aldst = function (a, b) { return (S.senare[a.id] || 0) - (S.senare[b.id] || 0) || (a.skickat < b.skickat ? -1 : 1); };
  k.grupp.sort(aldst); k.red.sort(aldst); k.nya.sort(aldst);
  k.steg.sort(function (a, b) { return (S.senare[a.id] || 0) - (S.senare[b.id] || 0) || (a.nastaDatum < b.nastaDatum ? -1 : a.nastaDatum > b.nastaDatum ? 1 : a.skickat < b.skickat ? -1 : 1); });
  return k;
}
function ejMed(aven) { return data().alla.filter(function (p) { return p.status !== 'Nej tack' && (p.whatsapp === 'Vill vara med' || p.whatsapp === 'Inbjuden') && (aven ? fragaHemma(p) : !fragaHemma(p)); }); }

/* ---------- servern ---------- */
function felet(e) {
  var t = String((e && e.message) || e || '').replace(/^(\\w*(Error|Exception):\\s*)+/, '').trim();
  if (/NetworkError|Failed to fetch|HTTP \\d|connection|offline|network/i.test(t)) return { nat: true, text: 'Ingen kontakt med nätet.' };
  if (/server error|server occurred|timed out|too many|Exceeded|try again|INTERNAL/i.test(t)) return { nat: true, text: 'Google svarar inte just nu.' };
  if (/försök igen om en stund|försök igen senare/i.test(t)) return { nat: true, max: 3, text: t.replace(/\\s*Försök igen[^.]*\\.?$/i, '') };
  if (/behörig|Authorization|permission|access denied/i.test(t)) return { stopp: true, text: 'Du är inte inloggad med rätt Google-konto.' };
  if (!t || /\\b(is not|cannot|undefined|the|of null)\\b/i.test(t)) return { text: 'Något gick fel i skriptet.' };
  return { text: /[.!?]$/.test(t) ? t : t + '.' };
}
function anrop(namn, args, klart, fel) {
  var slut = false, vakt = setTimeout(function () { if (!slut) { slut = true; fel({ nat: true, text: 'Google svarar inte just nu.' }); } }, 45000);
  function svar(v) { clearTimeout(vakt); slut = true; klart(v); }
  function nej(e) { if (slut) return; slut = true; clearTimeout(vakt); fel(felet(e)); }
  try { var r = google.script.run.withSuccessHandler(svar).withFailureHandler(nej); r[namn].apply(r, args); } catch (e) { setTimeout(function () { nej({ message: typeof google === 'undefined' ? 'Sidan måste öppnas via länken från Google' : e }); }, 0); }
}
function hamta() {
  if (S.hamtar) return; var start = Date.now(); S.hamtar = true; S.fel = ''; rita();
  anrop('hamta', [], function (d) {
    S.hamtar = false; var forsta = !S.laddat;
    if (!d || !Array.isArray(d.personer)) { S.fel = 'Google skickade inget svar som går att läsa.'; return rita(); }
    taEmot(d, start); S.laddat = true; if (forsta) aterstall(); rita(); kor();
  }, function (e) {
    S.hamtar = false; if (S.laddat && !e.stopp) bubbla('Kunde inte hämta det senaste. ' + e.text, { fel: true, knapp: 'Försök igen', gor: hamta }); else S.fel = e.text; if (e.stopp) S.laddat = false; rita();
  });
}
function taEmot(d, start) {
  minne = null; var ny = new Map(), gamla = S.bas;
  d.personer.forEach(function (p) { if (!p || p.id == null || p.id === '') return; p = snygga(p); if (S.borta[p.id]) return; ny.set(p.id, S.bekr[p.id] > start && gamla.has(p.id) ? gamla.get(p.id) : p); });
  gamla.forEach(function (p, id) { if (!ny.has(id) && S.bekr[id] > start) ny.set(id, p); });
  var ant = (d.anteckningar || []).map(anteckning), finns = {}; ant.forEach(function (a) { finns[a.id + '|' + a.tid] = 1; });
  S.ant.forEach(function (a) { if (a.nar > start && !finns[a.id + '|' + a.tid]) ant.push(a); });
  S.bas = ny; S.ant = ant.filter(function (a) { return !S.borta[a.id]; });
  if (d.installningar) { S.instSparad = d.installningar; S.inst = Object.assign({}, d.installningar); S.ops.forEach(function (o) { if (o.typ === 'sparaInstallningar') Object.assign(S.inst, o.delar); }); }
  S.inst.mallar = S.inst.mallar || {}; S.arkUrl = d.arkUrl || ''; S.version = d.version || ''; S.hamtad = Date.now(); S.klocka = d.nu ? (Date.parse(d.nu) || Date.now()) - Date.now() : 0;
}
function anteckning(a) { return { id: String(a.id), tid: String(a.tid || ''), text: ren(a.text) }; }

/* Allt som ska sparas går genom en kö: en sak i taget per person, högst fyra på en gång.
   Kön finns också i webbläsarens minne, för iPhone kan stänga av sidan när man går till WhatsApp. */
var lopnr = 0;
function kedja(a, b) { return function (v) { var x = a && a(v), y = b && b(v); return x || y; }; }
function lagg(o) {
  o.nycklar = o.nycklar || [o.id || o.typ];
  if (o.typ === 'spara') for (var i = S.ops.length - 1; i >= 0; i--) { var f = S.ops[i]; if (f.id === o.id) { if (f.typ === 'spara' && !f.igang && !f.vilar && !f.forsok) { Object.assign(f.andr, o.andr); if (o.klart || o.fel) { f.ihop = true; f.klart = kedja(f.klart, o.klart); f.fel = kedja(f.fel, o.fel); } minnsKo(); rita(); return f; } break; } }
  o.nr = ++lopnr; o.tid = Date.now(); o.forsok = 0; S.ops.push(o); minnsKo(); rita(); kor(); return o;
}
function minnsKo() { var k = S.ops.filter(function (o) { return ['spara', 'anteckna', 'taBort', 'slaIhop'].indexOf(o.typ) >= 0; }).map(function (o) { return { typ: o.typ, id: o.id, bort: o.bort, andr: o.andr, text: o.text, tid: o.sedan || o.tid }; }); minns('ko', k.length ? k : null); }
function aterstall() {
  var k = minns('ko'); if (!Array.isArray(k)) return; minns('ko', null); var n = 0;
  k.forEach(function (o) {
    var p = S.bas.get(o.id); if (!p) return;
    if (o.typ === 'taBort') { lagg({ typ: 'taBort', id: o.id }); n++; }
    if (o.typ === 'slaIhop' && S.bas.has(o.bort)) { lagg({ typ: 'slaIhop', id: o.id, bort: o.bort, nycklar: [o.id, o.bort] }); n++; }
    if (o.typ === 'anteckna' && o.text && !S.ant.some(function (a) { return a.id === o.id && a.text === o.text; })) { lagg({ typ: 'anteckna', id: o.id, text: o.text }); n++; }
    if (o.typ === 'spara' && o.andr && !((Date.parse(p.uppdaterad) || 0) > o.tid + S.klocka)) { var d = {}; Object.keys(o.andr).forEach(function (f) { if (har(p, f) && !lika(p[f], o.andr[f])) d[f] = o.andr[f]; }); if (Object.keys(d).length) { lagg({ typ: 'spara', id: o.id, andr: d }); n++; } }
  });
  if (n) bubbla('Sparar det som inte hann bli klart förra gången.');
}
function kor() {
  if (!S.laddat) return; var igang = 0, upptagna = {};
  S.ops.forEach(function (o) { if (o.igang) igang++; });
  S.ops.slice().forEach(function (o) {
    var ledig = o.nycklar.every(function (n) { return !upptagna[n]; }); o.nycklar.forEach(function (n) { upptagna[n] = 1; });
    if (ledig && !o.igang && !o.vilar && igang < 4) { igang++; skicka(o); }
  });
}
function skicka(o) {
  o.igang = true; o.forsok++; rita(); if (o.kolla) { o.kolla = false; return kollaForst(o); }
  anrop(o.typ, ARGUMENT[o.typ](o), function (v) { klar(o, v); }, function (e) { misslyckades(o, e); });
}
function misslyckades(o, e) {
  if (o.slut) return; if (e.nat) o.osaker = true;
  if (e.nat && o.forsok < (e.max || 4)) { o.igang = false; o.vilar = true; rita(); setTimeout(function () { vakna(o); }, D.hidden ? 9e5 : [1500, 4000, 9000][o.forsok - 1] || 9000); return; }
  o.slut = true; var i = S.ops.indexOf(o); if (i >= 0) S.ops.splice(i, 1); minnsKo(); missat(o, e); rita(); kor();
}
function vakna(o) { if (!o.vilar || o.slut) return; o.vilar = false; o.kolla = o.typ !== 'spara' && o.typ !== 'sparaInstallningar'; kor(); }
/* Svaret kan ha försvunnit fast allt gick bra. Kolla först, så att inget görs två gånger och inget sägs ha misslyckats i onödan. */
function kollaForst(o) {
  var start = Date.now();
  anrop('hamta', [], function (d) {
    if (o.slut) return; taEmot(d, start); var svar = null, fran = (o.sedan || o.tid) + S.klocka - 60000;
    if (o.typ === 'anteckna') S.ant.forEach(function (a) { if (a.id === o.id && a.text === o.text && Date.parse(a.tid) >= fran) svar = a; });
    if (o.typ === 'laggTill') S.bas.forEach(function (p) { if (p.namn === o.person.namn && nummer(p.telefon) === nummer(o.person.telefon) && Date.parse(p.skickat) >= fran) svar = p; });
    if (o.typ === 'taBort' && !S.bas.has(o.id)) svar = {}; if (o.typ === 'slaIhop' && !S.bas.has(o.bort) && S.bas.has(o.id)) svar = S.bas.get(o.id);
    if (svar) return klar(o, svar, true); anrop(o.typ, ARGUMENT[o.typ](o), function (v) { klar(o, v); }, function (e) { misslyckades(o, e); });
  }, function (e) { misslyckades(o, e); });
}
function klar(o, v, redan) {
  if (o.slut) return; o.slut = true; o.igang = false; var i = S.ops.indexOf(o); if (i >= 0) S.ops.splice(i, 1);
  var nu = Date.now();
  if (o.typ === 'spara' || o.typ === 'laggTill' || o.typ === 'slaIhop') { if (v && v.id) { v = snygga(v); S.bas.set(v.id, v); S.bekr[v.id] = nu; } else if (o.typ === 'spara' && S.bas.has(o.id)) { S.bas.set(o.id, Object.assign({}, S.bas.get(o.id), o.andr)); S.bekr[o.id] = nu; } }
  if (o.typ === 'anteckna' && !redan) { v = anteckning(v && v.text ? v : { id: o.id, tid: new Date().toISOString(), text: o.text }); v.nar = nu; S.ant.push(v); }
  if (o.typ === 'taBort') { S.bas.delete(o.id); S.borta[o.id] = 1; S.ant = S.ant.filter(function (a) { return a.id !== o.id; }); }
  if (o.typ === 'slaIhop') { S.bas.delete(o.bort); S.borta[o.bort] = 1; S.ant.forEach(function (a) { if (a.id === o.bort) { a.id = o.id; a.nar = nu; } }); setTimeout(hamta, 0); }
  if (o.typ === 'sparaInstallningar') { if (v && v.mallar) { S.inst = Object.assign({}, v); S.ops.forEach(function (x) { if (x.typ === 'sparaInstallningar') Object.assign(S.inst, x.delar); }); } }
  minnsKo(); if (!S.ops.length) { S.sparat = nu; setTimeout(rita, 2100); } rita(); kor(); if (o.klart) o.klart(v);
}
function missat(o, e) {
  if (o.typ === 'anteckna') utkast(o.id, o.text + (S.utkast[o.id] ? '\\n' + S.utkast[o.id] : '')); /* texten går tillbaka till fältet */
  if (o.fel && o.fel(e)) return;
  bubblor.slice().forEach(function (b) { if (b.id && b.id === o.id) b.bort(); });
  S.miss.push(o); var n = S.miss.length, p = person(o.id), vem = p && p.namn ? ' (' + fornamn(p) + ')' : '';
  var vad = n > 1 ? n + ' ändringar sparades inte.' : o.typ === 'anteckna' ? 'Anteckningen sparades inte' + vem + '.' : o.typ === 'taBort' ? 'Personen togs inte bort' + vem + '.' : o.typ === 'sparaInstallningar' ? 'Inställningen sparades inte.' : 'Ändringen sparades inte' + vem + '.';
  bubbla(vad + ' ' + e.text, { fel: true, nyckel: 'miss', knapp: 'Försök igen', stang: function () { S.miss = []; }, gor: function () { var m = S.miss; S.miss = []; m.forEach(function (x) { if (x.igen) return x.igen(); if (x.typ === 'anteckna') { var u = S.utkast[x.id] || ''; if (u.indexOf(x.text) !== 0) return; utkast(x.id, u.slice(x.text.length).replace(/^\\n/, '')); } lagg({ typ: x.typ, id: x.id, andr: x.andr, text: x.text, bort: x.bort, delar: x.delar, nycklar: x.nycklar, klart: x.klart, kolla: x.osaker && x.typ !== 'spara', sedan: x.sedan || x.tid }); }); } });
}
function utkast(id, text) { if (text) S.utkast[id] = text; else delete S.utkast[id]; minns('utkast', Object.keys(S.utkast).length ? S.utkast : null); }

/* Ändra med ångra */
function andra(id, andr, sagt) {
  var p = person(id), fore = {}; if (!p) return; Object.keys(andr).forEach(function (k) { fore[k] = p[k]; });
  lagg({ typ: 'spara', id: id, andr: andr });
  if (sagt) bubbla(sagt, { id: id, knapp: 'Ångra', gor: function () { delete S.ringde[id]; lagg({ typ: 'spara', id: id, andr: fore }); } });
}
function andraFlera(ids, andr, sagt) {
  var fore = ids.map(function (id) { var p = person(id), f = {}; Object.keys(andr).forEach(function (k) { f[k] = p[k]; }); return f; }), klara = 0, missade = 0, angrat = false;
  function visa() { if (!angrat) bub.satt(klara + missade < ids.length ? 'Sparar ' + klara + ' av ' + ids.length + '. Låt sidan vara öppen.' : sagt(klara)); }
  var bub = bubbla(ids.length > 1 ? 'Sparar …' : sagt(1), { kvar: true, nyckel: 'flera', knapp: 'Ångra', gor: function () { angrat = true; ids.forEach(function (id, i) { var v = S.ops.filter(function (o) { return o === ops[i] && !o.igang && !o.forsok && !o.ihop; })[0]; if (v) S.ops.splice(S.ops.indexOf(v), 1); else lagg({ typ: 'spara', id: id, andr: fore[i] }); }); minnsKo(); rita(); } });
  var ops = ids.map(function (id) { return lagg({ typ: 'spara', id: id, andr: Object.assign({}, andr), klart: function () { klara++; visa(); }, fel: function () { missade++; visa(); return false; } }); });
}
function inbjuden(p) { var a = { whatsapp: 'Inbjuden' }; if (p.status === 'Ny' && !p.roller.length) a.status = 'Kontaktad'; andra(p.id, a, fornamn(p) + ' är markerad som inbjuden.'); }

/* ---------- bubblor längst ner ---------- */
var bubblor = [];
function bubbla(text, o) {
  o = o || {}; bubblor.slice().forEach(function (b) { if (!b.fel && !o.fel && !b.kvar || (o.nyckel && b.nyckel === o.nyckel) || b.text === text) b.bort(); });
  var b = { fel: o.fel, id: o.id, kvar: o.kvar, nyckel: o.nyckel, text: text, rest: o.fel || o.kvar ? Infinity : o.knapp ? 8000 : 3000 };
  var rad = el('span', text); b.satt = function (t) { b.text = rad.textContent = t; };
  b.nod = el('div.bubbla' + (o.fel ? '.fel' : ''), { role: o.fel ? 'alert' : null }, rad, o.knapp && el('button', { onclick: function () { b.bort(); o.gor(); } }, o.knapp), (o.fel || o.kvar) && el('button.rund', { 'aria-label': 'Stäng', onclick: function () { b.bort(); if (o.stang) o.stang(); } }, ikon('kryss', 20)));
  b.bort = function () { b.nod.remove(); var i = bubblor.indexOf(b); if (i >= 0) bubblor.splice(i, 1); };
  bubblor.push(b); D.getElementById('bubblor').appendChild(b.nod); return b;
}
/* Tiden räknas bara när sidan syns, så att Ångra finns kvar när man kommer tillbaka från WhatsApp. */
setInterval(function () { if (D.hidden || D.querySelector('dialog[open]')) return; bubblor.slice().forEach(function (b) { b.rest -= 250; if (b.rest <= 0) b.bort(); }); }, 250);

function kopiera(text, sagt) {
  var t = el('textarea', { 'aria-hidden': 'true', style: 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;font-size:16px' }), ok = false, hem = D.activeElement;
  (D.querySelector('dialog[open]') || D.body).appendChild(t); t.value = text; t.focus(); t.setSelectionRange(0, text.length); try { ok = D.execCommand('copy'); } catch (e) { ok = false; } t.remove(); if (hem && hem.focus) hem.focus({ preventScroll: true });
  function sjalv() { var f = el('textarea.falt', { readonly: true, rows: 6, 'aria-label': 'Text att kopiera' }); f.value = text; dialog('Kopiera själv', [el('p', 'Markera texten och kopiera den.'), f]); f.focus(); f.setSelectionRange(0, text.length); }
  if (ok) return bubbla(sagt);
  if (W.navigator.clipboard && W.navigator.clipboard.writeText) W.navigator.clipboard.writeText(text).then(function () { bubbla(sagt); }, sjalv); else sjalv();
}

/* ---------- dialog ---------- */
function dialog(titel, kropp, fot, o) {
  var rub = el('h2', { tabindex: '-1', id: 'dt' + (++lopnr) }, titel), d = el('dialog', { 'aria-labelledby': 'dt' + lopnr },
    el('header', rub, el('button.rund.kryss', { 'aria-label': 'Stäng', onclick: function () { d.close(); } }, ikon('kryss'))), el('div.dkropp', kropp), fot && el('div.dfot', fot));
  d.addEventListener('click', function (e) { if (e.target === d) { var r = d.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close(); } });
  d.addEventListener('close', function () { d.remove(); if (o && o.stangd) o.stangd(); rita(); });
  D.body.appendChild(d); d.showModal(); rub.focus({ preventScroll: true }); return d;
}

/* ---------- ritning ---------- */
var planerad = false, nere = 0;
D.addEventListener('pointerdown', function () { nere = Date.now(); }, true);
['pointerup', 'pointercancel'].forEach(function (h) { D.addEventListener(h, function () { setTimeout(function () { nere = 0; }, 50); }, true); });
D.addEventListener('click', function () { nere = 0; }, true);
D.addEventListener('focusout', function () { if (vantar) setTimeout(rita, 0); });
var vantar = false;
function rita() { minne = null; if (planerad) return; planerad = true; W.requestAnimationFrame(ritaNu); }
function ritaNu() {
  if (nere && Date.now() - nere < 1500) return setTimeout(ritaNu, 60); /* byt inget under fingret */
  planerad = false; vantar = false; ritaStomme();
  if (!S.laddat) return ritaStart();
  if (vyer.start) { vyer.start.remove(); delete vyer.start; }
  ['gora', 'alla', 'ny', 'siffror', 'inst'].forEach(function (v) { vyer[v].hidden = v !== S.vy; });
  ({ gora: ritaGora, alla: ritaAlla, ny: ritaNy, siffror: ritaSiffror, inst: ritaInst })[S.vy](); ritaKort();
}
function skriver(nod) { var a = D.activeElement; return a && nod.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !/^(radio|checkbox)$/.test(a.type) ? a : null; }
/* Byter innehåll men behåller fokus och läge i sidan. */
function byt(nod, barn) {
  if (skriver(nod)) { vantar = true; return false; }
  var a = D.activeElement, f = a && nod.contains(a) ? a.getAttribute('data-f') || 'x' : null, y = nod.scrollTop;
  nod.replaceChildren(); fyll(nod, barn); nod.scrollTop = y;
  if (f) { var alla = nod.querySelectorAll('[data-f]'), mal = null; for (var i = 0; i < alla.length; i++) if (alla[i].getAttribute('data-f') === f) { mal = alla[i]; break; } (mal || nod.querySelector('[data-f=huvud]') || (nod.focus ? nod : D.body)).focus({ preventScroll: true }); }
  return true;
}

var vyer = {}, yta = D.getElementById('yta'), kort = D.getElementById('kort'), topp = {}, flikar = [];
var TITEL = { gora: 'Att göra', alla: 'Alla', ny: 'Lägg till en person', siffror: 'Siffror', inst: 'Inställningar' };
['gora', 'alla', 'ny', 'siffror', 'inst'].forEach(function (v) { vyer[v] = el('section.vy', { tabindex: '-1', hidden: true, 'aria-label': TITEL[v] }); yta.insertBefore(vyer[v], kort); });
(function () {
  var t = D.getElementById('topp');
  topp.titel = el('h1'); topp.bakText = el('span'); topp.bak = el('button', { id: 'tillbaka', onclick: function () { stang(); } }, ikon('bak', 26), topp.bakText);
  topp.lage = el('span', { id: 'lage', role: 'status' }); topp.om = el('button.rund', { 'aria-label': 'Hämta på nytt', onclick: hamta }, ikon('om'));
  fyll(t, [topp.bak, topp.titel, topp.lage, topp.om]);
  [['gora', 'Att göra', 'gora'], ['alla', 'Alla', 'folk'], ['ny', 'Lägg till', 'plus'], ['siffror', 'Siffror', 'siffror'], ['inst', 'Inställningar', 'inst']].forEach(function (f) {
    var i = el('i', { hidden: true }), k = el('button', { onclick: function () { visa(f[0]); } }, ikon(f[2], 24), el('span', f[1]), f[0] === 'gora' && [i, ' ', el('span.dold', 'väntar')]); flikar.push({ vy: f[0], knapp: k, tal: i }); D.getElementById('flikar').appendChild(k);
  });
})();
function delad() { return S.vy === 'gora' || S.vy === 'alla'; }
function visa(v) {
  var samma = v === S.vy; sparaFalt(); S.valda = null; S.vy = v; if (v !== 'ny') minns('vy', v); rita();
  if (samma) { vyer[v].scrollTop = 0; if (v === 'alla') lista.scrollTop = 0; } else if (S.laddat) vyer[v].focus({ preventScroll: true });
}
function ritaStomme() {
  var pa = S.laddat && delad() && !!S.valda && smal(), sparar = S.ops.length, antal = 0;
  D.getElementById('app').classList.toggle('delad', S.laddat && delad());
  topp.bak.hidden = !pa; topp.titel.hidden = pa; topp.titel.textContent = TITEL[S.vy]; topp.bakText.textContent = TITEL[S.vy];
  topp.lage.textContent = sparar ? (S.ops.some(function (o) { return o.vilar; }) ? 'Försöker igen …' : sparar > 4 ? 'Sparar, ' + sparar + ' kvar' : 'Sparar …') : S.sparat && Date.now() - S.sparat < 2000 ? 'Sparat' : '';
  topp.om.firstChild.classList.toggle('snurr', S.hamtar); topp.om.disabled = S.hamtar;
  if (S.laddat) { var k = koer(), sedda = {}; Object.keys(k).forEach(function (n) { k[n].forEach(function (p) { sedda[p.id] = 1; }); }); antal = Object.keys(sedda).length; }
  flikar.forEach(function (f) { if (f.vy === S.vy) f.knapp.setAttribute('aria-current', 'page'); else f.knapp.removeAttribute('aria-current'); if (f.vy === 'gora') { f.tal.hidden = f.knapp.lastChild.hidden = !antal; f.tal.textContent = antal > 99 ? '99+' : antal; } });
}
function ritaStart() {
  Object.keys(vyer).forEach(function (v) { if (v !== 'start') vyer[v].hidden = true; }); kort.className = '';
  if (!vyer.start) { vyer.start = el('section.vy'); yta.insertBefore(vyer.start, kort); }
  if (!S.fel) { if (!vyer.start.querySelector('.skelett')) byt(vyer.start, el('div.skelett', { role: 'status', 'aria-label': 'Hämtar' }, [70, 210, 60, 60, 60, 60].map(function (h) { return el('i', { style: 'height:' + h + 'px' }); }))); return; }
  var konto = /konto/.test(S.fel);
  byt(vyer.start, el('div.tomt', el('h2', konto ? 'Fel konto' : 'Det gick inte att hämta listan'), el('p', S.fel + (konto ? ' Logga in med samma konto som du skapade skriptet med. Har du flera konton i webbläsaren kan det hjälpa att öppna länken i en privat flik.' : ' Kolla att du har nät och försök igen.')), el('button.knapp', { onclick: hamta }, 'Försök igen')));
}

/* ---------- delar som används på flera ställen ---------- */
function statusMarke(p) { return p.statusText ? el('span.marke.s-vilande.egen', p.statusText) : el('span.marke.s-' + norm(p.status).split(' ')[0], p.status); } /* egen text från kalkylarket visas som den är */
function ungText(p) { return !ung(p) ? null : p.vardnad ? el('span.ung', '15–17 år, vårdnadshavaren har sagt ja') : el('span.ung.fel', '15–17 år, vårdnadshavaren har inte sagt ja än'); }
function faktarader(par) { par = par.filter(function (x) { return x[1] && (!Array.isArray(x[1]) || x[1].length); }); return par.length ? el('dl.fakta', par.map(function (x) { return [el('dt', x[0]), el('dd', x[1])]; })) : null; }
function webb(v) { var u = webblank(v); if (!u) return v; var t = u.replace(/^https?:..(www\\.)?/, '').replace(/\\/$/, ''); return el('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, t.length > 60 ? t.slice(0, 58) + '…' : t); }
function seg(namn, val, valt, valj, klass) {
  var id = 'r' + (++lopnr), rutor = [];
  var n = el('div.seg' + (klass || ''), { role: 'radiogroup', 'aria-label': namn }, val.map(function (v) { var i = el('input', { type: 'radio', name: id, value: v[0], onchange: function () { valj(v[0]); } }); i.checked = v[0] === valt; rutor.push([i, v[0]]); return el('label', i, el('span', v[1])); }));
  n.satt = function (v) { rutor.forEach(function (r) { r[0].checked = r[1] === v; }); }; n.varde = function () { var x = rutor.filter(function (r) { return r[0].checked; })[0]; return x ? x[1] : ''; }; return n;
}
function vaxande(t) { function v() { t.style.height = 'auto'; if (t.scrollHeight) t.style.height = Math.min(t.scrollHeight + 3, 420) + 'px'; } t.addEventListener('input', v); setTimeout(v, 0); t.vax = v; return t; }
function undertext(p, utan) { return [utan === 'ort' ? '' : ortNamn(p.ort), rollnamn(p).join(', ')].filter(Boolean).join(', ') || visaNummer(p.telefon) || p.epost; }
var WAKORT = { 'Vill vara med': 'Vill med i gruppen', Inbjuden: 'Inbjuden', 'Med i gruppen': 'I gruppen' };
function rad(p, o) {
  o = o || {};
  return el('li.rad', el('button.oppna', { 'data-f': 'p' + p.id, 'aria-current': S.valda === p.id ? 'true' : null, onclick: function () { oppna(p.id); } },
    el('span', { style: 'min-width:0' }, el('div.namn', visaNamn(p)), o.hemma ? el('div.under.ung.fel', '15–17 år, fråga hemma först') : el('div.under', o.under || undertext(p, o.utan))),
    o.utanLage ? null : el('span.hoger', statusMarke(p), ung(p) ? el('span.ung' + (p.vardnad ? '' : '.fel'), p.vardnad ? '15–17 år' : '15–17 år, fråga hemma') : p.whatsappText || WAKORT[p.whatsapp] ? el('span.egen', p.whatsappText || WAKORT[p.whatsapp]) : null),
    o.traff && el('span.traff', o.traff)), o.gor);
}

/* ---------- Att göra ---------- */
var KOER = [['grupp', 'Till gruppen'], ['red', 'Redigerare'], ['nya', 'Andra nya'], ['steg', 'Nästa steg']];
var KOFILTER = { grupp: { whatsapp: ['Vill vara med'] }, red: { status: ['Ny'], roller: ['red', 'klipp'] }, nya: { status: ['Ny'] }, steg: { annat: ['steg'] } };
var KOTOM = { grupp: ['Alla är inbjudna', 'Ingen väntar på att komma med i WhatsApp-gruppen.'], red: ['Inga nya redigerare', 'Du har hört av dig till alla som vill redigera eller klippa.'], nya: ['Inga andra nya', 'Du har hört av dig till alla nya.'], steg: ['Inga steg i dag', 'När du skriver ett nästa steg och ett datum på någon dyker det upp här den dagen.'] };
var sistaUppgift = '';
function ritaGora() {
  var k = koer(), n = data().alla.length;
  if (!S.ko) S.ko = (KOER.filter(function (x) { return k[x[0]].length; })[0] || KOER[0])[0];
  var l = k[S.ko], p = l[0], ny = p && sistaUppgift && sistaUppgift !== S.ko + p.id && sistaUppgift.indexOf(S.ko) === 0; sistaUppgift = p ? S.ko + p.id : '';
  var remsa = el('div.remsa', KOER.map(function (x) { var a = k[x[0]].length; return el('button' + (a ? '' : '.noll'), { 'aria-pressed': String(x[0] === S.ko), 'data-f': 'ko' + x[0], onclick: function () { S.ko = x[0]; S.valda = null; vyer.gora.scrollTop = 0; rita(); } }, el('b', a), el('span', x[1])); }));
  if (!n) return byt(vyer.gora, [remsa, el('div.ko', forstaGangen())]);
  var delar = [];
  if (S.ko === 'grupp' && !S.inst.gruppLank) delar.push(lankruta());
  if (p) {
    delar.push(uppgift(p, S.ko, ny));
    if (l.length > 1) delar.push(el('div.mellan', el('h3', 'Sedan'), l.length > 7 && el('button.liten', { onclick: function () { visaFilter(KOFILTER[S.ko]); } }, 'Visa alla ' + l.length)), el('ul.lista', l.slice(1, 7).map(function (q) { return rad(q, { utanLage: true, under: S.ko === 'steg' ? stor(datumText(q.nastaDatum)) + ': ' + (q.nasta || 'hör av dig') : S.ko === 'grupp' ? [ortNamn(q.ort), sedan(q.skickat)].filter(Boolean).join(', ') : undertext(q), hemma: S.ko !== 'steg' && fragaHemma(q), gor: snabb(q, S.ko) }); })));
  } else {
    var fler = KOER.filter(function (x) { return k[x[0]].length; })[0];
    delar.push(el('div.tomt.ruta', { style: delar.length ? 'margin-top:10px' : null }, el('h2', fler ? KOTOM[S.ko][0] : 'Inget att göra just nu'), el('p', KOTOM[S.ko][1]), fler && el('button.knapp', { 'data-f': 'huvud', onclick: function () { S.ko = fler[0]; rita(); } }, 'Fortsätt med ' + fler[1].toLowerCase() + ' (' + k[fler[0]].length + ')')));
  }
  if (S.ko === 'grupp') delar.push(manga());
  byt(vyer.gora, [remsa, el('div.ko', delar)]);
}
function forstaGangen() { return dag() >= RADERAS ? el('div.tomt.ruta', el('h2', 'Allt är raderat'), el('p', 'Alla uppgifter raderas från och med 31.5.2027, som det står på hemsidan. Släng också kalkylarket i Google Drive.')) : el('div.tomt.ruta', el('h2', 'Här dyker folk upp'), el('p', 'När någon fyller i formuläret på hemsidan syns personen här. Du kan också lägga till någon själv.'), el('button.knapp', { onclick: function () { visa('ny'); } }, 'Lägg till en person'), el('button.knapp.vit', { onclick: function () { kopiera(FORMULAR, 'Länken till formuläret är kopierad.'); } }, 'Kopiera länken till formuläret')); }

function lankfalt(klar) {
  var f = el('input.falt', { type: 'url', inputmode: 'url', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'https://chat.whatsapp.com/…', 'aria-label': 'Länk till WhatsApp-gruppen', id: klar ? null : 'grupplank' }), fel = el('p.feltext', { role: 'alert', hidden: true });
  f.value = S.lankUtkast || S.inst.gruppLank || ''; f.addEventListener('input', function () { S.lankUtkast = f.value; fel.hidden = true; f.removeAttribute('aria-invalid'); });
  function spara() {
    var v = grupplank(f.value); if (!v && f.value.trim()) { fel.textContent = 'Det ser inte ut som en grupplänk. Den börjar med https://chat.whatsapp.com/'; fel.hidden = false; f.setAttribute('aria-invalid', 'true'); return f.focus(); }
    if (!v && !S.inst.gruppLank) { fel.textContent = 'Klistra in länken här först.'; fel.hidden = false; return f.focus(); }
    f.value = v; f.blur(); S.lankUtkast = v; sparaInst({ gruppLank: v }, v ? 'Länken är sparad.' : 'Länken är borttagen.', function () { S.lankUtkast = ''; });
  }
  f.addEventListener('keydown', function (e) { if (e.key === 'Enter') spara(); });
  return [el('div.faltrad', f, el('button.knapp', { onclick: spara }, 'Spara')), fel];
}
function hurLank() { return el('ol.steglista', el('li', 'Öppna gruppen i WhatsApp och tryck på gruppens namn högst upp.'), el('li', 'Tryck på Bjud in via länk och sedan på Kopiera länk.'), el('li', 'Klistra in länken här.')); }
function lankruta() { return el('div.ruta.lankruta', { style: 'margin-bottom:10px' }, el('h2', 'Först behövs länken till WhatsApp-gruppen'), hurLank(), lankfalt()); }
function sparaInst(delar, sagt, klart) {
  S.inst = Object.assign({}, S.inst, delar);
  lagg({ typ: 'sparaInstallningar', delar: delar, nycklar: ['inst'], igen: function () { sparaInst(delar, sagt, klart); }, klart: function () { S.instSparad = S.inst; if (klart) klart(); if (sagt) bubbla(sagt); rita(); }, fel: function () { S.inst = S.instSparad; return false; } });
}

function kontaktad(p) { andra(p.id, { status: 'Kontaktad' }, fornamn(p) + ' är markerad som kontaktad.'); }
function bjudIn(p, klass, barn, etikett) {
  var x = nummer(p.telefon) ? 'wa' : harMejl(p) ? 'mejl' : '', s = sprakFor(p);
  if (!x) return el('button' + klass, { onclick: function () { oppna(p.id); }, 'aria-label': etikett }, klass === '.gor' ? ikon('fram') : 'Nummer saknas, öppna kortet');
  if (!S.inst.gruppLank) return el('button' + klass, { 'aria-label': etikett, 'data-f': klass === '.gor' ? null : 'huvud', onclick: function () { var f = D.getElementById('grupplank'); if (f) { f.scrollIntoView({ block: 'center' }); f.focus(); } } }, barn);
  return lank(klass, x, kanalLank(x, p, mallText('grupp', p, s), s), { 'aria-label': etikett, 'data-f': klass === '.gor' ? null : 'huvud', onclick: function () { inbjuden(p); } }, barn);
}
function skrivTill(p, mall, klass, barn, etikett) {
  var x = nummer(p.telefon) ? 'wa' : 'mejl', s = sprakFor(p);
  return lank(klass, x, kanalLank(x, p, mallText(mall, p, s), s), { 'aria-label': etikett, 'data-f': klass === '.gor' ? null : 'skriv', onclick: function () { if (p.status === 'Ny') kontaktad(p); } }, barn);
}
function snabb(p, ko) {
  if (ko !== 'steg' && fragaHemma(p)) return el('button.gor.gul', { 'aria-label': 'Vårdnadshavaren har inte sagt ja än, öppna ' + visaNamn(p), onclick: function () { oppna(p.id); } }, ikon('varna', 24));
  if (ko === 'grupp') return bjudIn(p, '.gor', ikon('wa', 26), 'Skicka inbjudan till ' + visaNamn(p));
  if (ko === 'steg') return el('button.gor.gul', { 'aria-label': 'Klart: ' + (p.nasta || 'hör av dig') + ', ' + p.namn, onclick: function () { stegKlart(p); } }, ikon('gora', 24));
  if (!nummer(p.telefon) && !harMejl(p)) return null;
  return skrivTill(p, ko === 'red' ? 'red' : 'hej', '.gor', ikon(nummer(p.telefon) ? 'wa' : 'mejl', 26), 'Skriv till ' + visaNamn(p));
}
function stegKlart(p) { andra(p.id, { nasta: '', nastaDatum: '' }, 'Klart: ' + (p.nasta || 'hör av dig')); }
function senare(p) { S.senare[p.id] = Date.now(); rita(); }
function ringt(p) { S.ringde[p.id] = true; setTimeout(rita, 400); }
function ringfraga(p) {
  if (!S.ringde[p.id]) return null;
  return el('div.fraga', el('p', 'Fick du tag på ' + fornamn(p) + '?'), el('div.par',
    el('button.knapp', { onclick: function () { delete S.ringde[p.id]; if (p.status === 'Ny') kontaktad(p); else rita(); } }, 'Ja'),
    el('button.knapp.vit', { onclick: function () { delete S.ringde[p.id]; andra(p.id, { nasta: 'Ring igen', nastaDatum: plus(dag(), 1) }, 'Ring igen i morgon är inskrivet.'); } }, 'Nej, i morgon igen')));
}
function uppgift(p, ko, ny) {
  var barn, tel = nummer(p.telefon), oppnaK = smal() ? el('button.liten', { onclick: function () { oppna(p.id); } }, 'Öppna kortet') : null;
  var rad1 = el('p.rad1', [ortNamn(p.ort), p.skickat && (p.kalla === 'Tillagd för hand' ? 'tillagd ' : 'anmälde sig ') + sedan(p.skickat)].filter(Boolean).join(', '));
  var sen = el('button.liten', { onclick: function () { senare(p); } }, 'Ta senare');
  var ringK = tel && lank('.knapp.vit', 'ring', kanalLank('ring', p), { 'data-f': 'ring', onclick: function () { if (ko !== 'steg') ringt(p); } }, [ikon('ring'), el('span', 'Ring', el('small', visaNummer(p.telefon)))]);
  if (ko === 'grupp') {
    barn = [el('h2', visaNamn(p)), rad1, ungText(p), faktarader([['Vill också', rollnamn(p).join(', ')], ['Språk', sprakFor(p) === 'sv' ? '' : 'får inbjudan på ' + SPRAKTAL[sprakFor(p)]]]),
      ung(p) && !p.vardnad ? el('div.knappar', el('button.knapp.stor', { 'data-f': 'huvud', onclick: function () { andra(p.id, { vardnad: true }, 'Markerat att vårdnadshavaren har sagt ja.'); } }, 'Vårdnadshavaren har sagt ja')) :
      el('div.knappar', bjudIn(p, '.knapp.gron.stor', [ikon(tel ? 'wa' : 'mejl', 26), tel ? 'Skicka inbjudan' : 'Mejla inbjudan'])),
      el('div.smaknappar', sen, !fragaHemma(p) && el('button.liten', { onclick: function () { andra(p.id, { whatsapp: 'Med i gruppen' }, fornamn(p) + ' är markerad som med i gruppen.'); } }, 'Redan med'), oppnaK)];
  } else if (ko === 'steg') {
    var n = dagarTill(p.nastaDatum);
    barn = [el('h2', p.nasta || 'Hör av dig'), el('p.rad1', [visaNamn(p), ortNamn(p.ort)].filter(Boolean).join(', ')), el('p' + (n < 0 ? '.sen' : ''), n < 0 ? 'Skulle ha blivit gjort ' + datumText(p.nastaDatum) : 'I dag'), faktarader([['Ansvarig', p.ansvarig], ['Senast', ((data().ant[p.id] || [])[0] || {}).text]]),
      el('div.knappar', el('button.knapp.stor', { 'data-f': 'huvud', onclick: function () { stegKlart(p); } }, ikon('gora', 24), 'Klart')),
      (tel || harMejl(p)) && el('div.par', { style: 'margin-top:8px' }, ringK, skrivTill(p, 'hej', '.knapp.vit', [ikon(tel ? 'wa' : 'mejl'), tel ? 'WhatsApp' : 'Mejla'])),
      el('div.smaknappar', el('button.liten', { onclick: function () { andra(p.id, { nastaDatum: plus(dag(), 1) }, 'Flyttat till i morgon.'); } }, 'I morgon'), el('button.liten', { onclick: function () { andra(p.id, { nastaDatum: plus(dag(), 7) }, 'Flyttat en vecka framåt.'); } }, 'Om en vecka'), oppnaK)];
  } else {
    var skriv = (tel || harMejl(p)) && skrivTill(p, ko === 'red' ? 'red' : 'hej', '.knapp.gron', [ikon(tel ? 'wa' : 'mejl'), tel ? 'WhatsApp' : 'Mejla']), forstRing = ringK && p.mote === 'ringa';
    if (forstRing) ringK.classList.remove('vit'), skriv && (skriv.className = 'knapp vit');
    barn = [el('h2', visaNamn(p)), rad1, ungText(p), dyrt(p.telefon) && el('p.sen', dyrt(p.telefon)), faktarader([['Vill', rollnamn(p).join(', ')], ['Idé', p.ide], ['Vill prata', p.mote && ur(MOTE, p.mote)], ['Har gjort', p.lank && webb(p.lank)], ['Kan', p.nar.map(function (x) { return ur(NAR, x).toLowerCase(); }).join(', ')], ['Övrigt', p.ovrigt]]),
      ringfraga(p) || el('div.knappar.par', forstRing ? [ringK, skriv] : [skriv, ringK]),
      el('div.smaknappar', sen, el('button.liten', { onclick: function () { kontaktad(p); } }, 'Redan kontaktad'), oppnaK)];
  }
  return el('article.ruta.uppgift' + (ny ? '.in' : ''), barn);
}
function manga() {
  var l = ejMed(), hemma = ejMed(true), inb = l.filter(function (p) { return p.whatsapp === 'Inbjuden'; }).length, med = l.filter(function (p) { return nummer(p.telefon); });
  if (!l.length && !hemma.length) return null;
  return [el('div.mellan', el('h3', 'Många på en gång')), l.length > 0 && el('ul.lista.val',
    med.length && el('li', el('button', { onclick: function () { kopiera(med.map(function (p) { return '+' + nummer(p.telefon); }).join('\\n'), flertal(med.length, 'nummer är kopierat.', 'nummer är kopierade.')); } }, ikon('kopia'), el('span', 'Kopiera alla nummer', el('small', flertal(med.length, 'person som inte är med än', 'personer som inte är med än'))))),
    med.length && el('li', el('button', { onclick: function () { kontakter(med); } }, ikon('kort'), el('span', 'Spara som kontakter', el('small', 'Så att du kan lägga till dem i gruppen från telefonen')))),
    el('li', el('button', { onclick: bockaAv }, ikon('gora'), el('span', 'Markera alla som med i gruppen', el('small', inb ? flertal(inb, 'är inbjuden, kolla om hen har gått med', 'är inbjudna, kolla vilka som har gått med') : 'Välj vilka du har lagt till'))))), hemmaText(hemma, true)];
}
/* Säger varför någon saknas i listan */
function hemmaText(l, knapp) {
  if (!l.length) return null;
  return el('div.varning', el('span', (l.length > 3 ? l.length + ' personer på 15–17 år' : l.map(visaNamn).join(', ')) + ' är inte med här, för vårdnadshavaren har inte sagt ja än.'), knapp && el('button.liten', { onclick: function () { visaFilter({ annat: ['vardnad'] }); } }, 'Visa'));
}
function visaFilter(f) { S.filter = tomtFilter(f); minns('filter', S.filter); S.sok = ''; if (sokfalt) sokfalt.value = ''; visade = 60; visa('alla'); if (lista) lista.scrollTop = 0; }
function bockaAv() {
  var l = ejMed().sort(function (a, b) { return a.whatsapp === b.whatsapp ? a.namn.localeCompare(b.namn, 'sv') : a.whatsapp === 'Inbjuden' ? -1 : 1; }), rutor = [], knapp = el('button.knapp', { onclick: function () { var ids = rutor.filter(function (r) { return r[0].checked; }).map(function (r) { return r[1]; }); d.close(); if (ids.length) andraFlera(ids, { whatsapp: 'Med i gruppen' }, function (n) { return flertal(n, 'person är markerad som med i gruppen.', 'personer är markerade som med i gruppen.'); }); } });
  function rakna() { var n = rutor.filter(function (r) { return r[0].checked; }).length; knapp.textContent = n ? 'Markera ' + n + ' som med' : 'Ingen vald'; knapp.disabled = !n; allaK.textContent = n === rutor.length ? 'Avmarkera alla' : 'Markera alla'; }
  var allaK = el('button.liten', { onclick: function () { var pa = rutor.some(function (r) { return !r[0].checked; }); rutor.forEach(function (r) { r[0].checked = pa; }); rakna(); } });
  function grupp(namn, x) { return x.length ? [el('div.mellan', el('h3', namn)), el('ul.lista', { style: 'box-shadow:inset 0 0 0 1px var(--linje)' }, x.map(function (p) { var r = el('input', { type: 'checkbox', onchange: rakna }); r.checked = p.whatsapp === 'Inbjuden'; rutor.push([r, p.id]); return el('li', el('label.bock', r, el('span', visaNamn(p), el('small', visaNummer(p.telefon) || p.epost)))); }))] : null; }
  var kropp = [el('div.huvudrad', el('p', 'Bocka för dem som är med.'), allaK), grupp('Inbjudna', l.filter(function (p) { return p.whatsapp === 'Inbjuden'; })), grupp('Inte inbjudna än', l.filter(function (p) { return p.whatsapp !== 'Inbjuden'; })), hemmaText(ejMed(true))];
  var d = dialog('Vilka är med i gruppen?', kropp, knapp); rakna();
}
/* Kontaktfil (vCard). Kampanj först i namnet, så att de går att hitta i telefonen. */
function vcf(l) {
  function r(s) { return String(s || '').replace(/\\\\/g, '\\\\\\\\').replace(/([,;])/g, '\\\\$1').replace(/[\\r\\n]+/g, ' ').trim(); }
  return l.map(function (p) { return ['BEGIN:VCARD', 'VERSION:3.0', 'N:;' + r('Kampanj ' + p.namn) + ';;;', 'FN:' + r('Kampanj ' + p.namn), 'TEL;TYPE=CELL:+' + nummer(p.telefon), 'END:VCARD', ''].join('\\r\\n'); }).join('');
}
function kontakter(l) {
  var text = vcf(l), namn = 'kampanj-kontakter.vcf', fil = new Blob([text], { type: 'text/vcard;charset=utf-8' }), url = URL.createObjectURL(fil), dela = null;
  try { var f = new File([text], namn, { type: 'text/vcard' }); if (W.navigator.canShare && W.navigator.canShare({ files: [f] })) dela = el('button.knapp.vit', { onclick: function () { W.navigator.share({ files: [f] }).catch(function (e) { if (e && e.name !== 'AbortError') bubbla('Det gick inte att dela filen. Prova att ladda ner den.', { fel: true }); }); } }, 'Dela filen'); } catch (e) { dela = null; }
  dialog('Spara ' + flertal(l.length, 'kontakt', 'kontakter'), [el('ol.steglista', el('li', 'Ladda ner filen, öppna den och välj att lägga till alla kontakter.'), el('li', 'Gå till gruppen i WhatsApp, tryck på Lägg till medlemmar och sök på Kampanj.'), el('li', 'Kom tillbaka hit och tryck på Markera alla som med i gruppen.')), el('p.hjalp', 'De får namn som ”Kampanj ' + (l[0].namn || 'Anna Andersson') + '”. Ta bort dem ur telefonen efter valet.')],
    [dela, el('a.knapp', { href: url, download: namn }, 'Ladda ner filen')], { stangd: function () { setTimeout(function () { URL.revokeObjectURL(url); }, 60000); } });
}

/* ---------- Alla: sökning och filter ---------- */
var FACETT = {
  status: { namn: 'Status', v: function (p) { return [p.statusText || p.status]; }, val: STATUS },
  whatsapp: { namn: 'WhatsApp-gruppen', v: function (p) { return [p.whatsappText || p.whatsapp]; }, val: GRUPP.map(function (g) { return g[0]; }), text: function (v) { return { '': 'Inte med', 'Vill vara med': 'Vill med' }[v] || v; } },
  roller: { namn: 'Vill göra', v: function (p) { return p.roller; }, val: Object.keys(ROLLER), text: function (v) { return ur(ROLLER, v); }, utanNoll: ['stod', 'dela', 'mark', 'foto'] },
  ort: { namn: 'Ort', v: function (p) { return [ortNamn(p.ort) || 'Ingen ort']; } },
  alder: { namn: 'Ålder', v: function (p) { return [p.alder]; }, val: ['15-17', '18+', ''], text: function (v) { return ALDER[v] || 'Vet inte'; } },
  sprak: { namn: 'Pratar', v: function (p) { var t = SPRAKTAL[p.sprak]; return t && p.tal.indexOf(t) < 0 ? p.tal.concat(t) : p.tal; }, val: Object.keys(TAL), text: function (v) { return ur(TAL, v); } },
  nar: { namn: 'Kan hjälpa', v: function (p) { return p.nar; }, val: Object.keys(NAR), text: function (v) { return ur(NAR, v); } },
  ansvarig: { namn: 'Ansvarig', v: function (p) { return p.ansvarig ? [p.ansvarig.trim()] : []; } },
  annat: { namn: 'Annat', v: function (p) { return [p.nastaDatum && p.nastaDatum <= dag() && 'steg', (p.nasta || p.nastaDatum) && 'planerat', ung(p) && !p.vardnad && 'vardnad', dubbletter(p).length && 'dubb', p.kalla === 'Tillagd för hand' && 'hand', !p.samtycke && 'samtycke'].filter(Boolean); }, val: ['steg', 'planerat', 'dubb', 'vardnad', 'samtycke', 'hand'], utanNoll: ['dubb', 'vardnad', 'samtycke'], text: function (v) { return ur({ steg: 'Steg i dag eller sena', planerat: 'Har ett nästa steg', dubb: 'Dubbletter', vardnad: 'Vårdnadshavaren har inte sagt ja', samtycke: 'Samtycke saknas', hand: 'Tillagda för hand' }, v); } }
};
var SNABB = [['status', 'Ny', 'Nya'], ['roller', 'red', 'Redigerare'], ['roller', 'kor', 'Kan köra'], ['alder', '15-17', '15–17 år'], ['annat', 'dubb', 'Dubbletter']];
function facettText(f, v) { return FACETT[f].text ? FACETT[f].text(v) : v; }
function facettPassar(p, utom) { return Object.keys(FACETT).every(function (f) { var s = S.filter[f]; return f === utom || !s.length || FACETT[f].v(p).some(function (v) { return s.indexOf(v) >= 0; }); }); }
function vaxla(f, v) { var s = S.filter[f], i = s.indexOf(v); if (i < 0) s.push(v); else s.splice(i, 1); minns('filter', S.filter); visade = 60; if (lista) lista.scrollTop = 0; rita(); }
function antalFilter() { return Object.keys(S.filter).reduce(function (n, f) { return n + S.filter[f].length; }, 0); }

var soktext = new WeakMap();
function sokbar(o, falt) { var t = soktext.get(o); if (t == null) { t = norm(falt()); soktext.set(o, t); } return t; }
function sokare(q) {
  q = norm(q); if (!q) return null; var ord = q.split(' '), siffror = q.replace(/\\D/g, ''), m = data();
  var tel = siffror.length >= 3 && /^[\\d\\s()+-]+$/.test(q) ? [siffror, siffror.replace(/^00/, ''), siffror.replace(/^0(?!0)/, '358')] : null;
  return function (p) {
    if (tel) { var n = nummer(p.telefon), r = p.telefon.replace(/\\D/g, ''); if (tel.some(function (t) { return n.indexOf(t) >= 0 || r.indexOf(t) >= 0; })) return { rang: 0 }; }
    var bas = sokbar(p, function () { return [p.namn, ortSok(p.ort), p.telefon, p.epost, rollnamn(p).join(' ')].join(' '); }), namn = norm(p.namn);
    if (ord.every(function (o) { return bas.indexOf(o) >= 0; })) { var mejl = ord.some(function (o) { return norm(p.epost).indexOf(o) >= 0 && norm([p.namn, ortSok(p.ort), rollnamn(p).join(' ')].join(' ')).indexOf(o) < 0; }); return { rang: ord.every(function (o) { return (' ' + namn).indexOf(' ' + o) >= 0; }) ? 0 : 1, traff: mejl ? p.epost : '' }; }
    var falt = [['Anteckning', (m.ant[p.id] || []).map(function (a) { return a.text; }).join(' / ')], ['Övrigt', p.ovrigt], ['Idé', p.ide], ['Nästa steg', p.nasta], ['Ansvarig', p.ansvarig], ['Länk', p.lank]], allt = bas + ' ' + norm(falt.map(function (f) { return f[1]; }).join(' '));
    if (!ord.every(function (o) { return allt.indexOf(o) >= 0; })) return null;
    for (var i = 0; i < falt.length; i++) for (var j = 0; j < ord.length; j++) { var plats = norm(falt[i][1]).indexOf(ord[j]); if (plats >= 0) { var hel = falt[i][1].replace(/\\s+/g, ' '), fran = plats > 30 ? hel.lastIndexOf(' ', plats - 18) + 1 : 0; return { rang: 2, traff: falt[i][0] + ': ' + (fran ? '…' : '') + hel.slice(fran, fran + 140) }; } }
    return { rang: 2 };
  };
}
function urval() {
  var s = sokare(S.sok), u = [];
  data().alla.forEach(function (p) { var t = s ? s(p) : { rang: 0 }; if (t && facettPassar(p)) u.push({ p: p, rang: t.rang, traff: t.traff, ort: ortNamn(p.ort) }); });
  var namn = function (a, b) { return a.p.namn.localeCompare(b.p.namn, 'sv'); }, nyast = function (a, b) { return a.p.skickat < b.p.skickat ? 1 : a.p.skickat > b.p.skickat ? -1 : 0; };
  return u.sort(function (a, b) { return S.sort === 'ort' ? (!a.ort - !b.ort || a.ort.localeCompare(b.ort, 'sv') || namn(a, b)) : a.rang - b.rang || (S.sort === 'namn' ? namn(a, b) : nyast(a, b)); });
}
var lista = null, visade = 60, sokfalt = null, sokdel = {}, vakt = null;
function byggAlla() {
  sokfalt = el('input.falt', { type: 'search', placeholder: 'Sök namn, ort, nummer eller text', 'aria-label': 'Sök', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search' }); sokfalt.value = S.sok;
  sokdel.rensa = el('button', { 'aria-label': 'Rensa sökningen', onclick: function () { S.sok = sokfalt.value = ''; visade = 60; sokfalt.focus(); rita(); } }, ikon('kryss', 20));
  sokfalt.addEventListener('input', function () { S.sok = sokfalt.value; visade = 60; lista.scrollTop = 0; rita(); });
  sokfalt.addEventListener('keydown', function (e) { if (e.key === 'Enter') sokfalt.blur(); });
  sokdel.filter = el('div.filterrad'); sokdel.antal = el('p', { role: 'status' });
  sokdel.sort = el('select', { 'aria-label': 'Ordning', onchange: function () { S.sort = this.value; minns('sort', S.sort); lista.scrollTop = 0; sokdel.sort.blur(); rita(); } }, el('option', { value: 'nyast' }, 'Nyast först'), el('option', { value: 'namn' }, 'Namn A–Ö'), el('option', { value: 'ort' }, 'Ort')); sokdel.sort.value = S.sort;
  lista = vyer.alla; sokdel.lista = el('div.listdel');
  fyll(lista, [el('div.sokdel', el('div.sokfalt', ikon('sok', 24), sokfalt, sokdel.rensa), sokdel.filter, el('div.antal', sokdel.antal, sokdel.sort)), sokdel.lista]);
  sokdel.lista.addEventListener('keydown', function (e) { var i = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!i) return; var r = Array.prototype.slice.call(sokdel.lista.querySelectorAll('.oppna')), n = r[r.indexOf(D.activeElement) + i]; if (n) { e.preventDefault(); n.focus(); if (!smal()) { S.valda = n.getAttribute('data-f').slice(1); rita(); } } });
  if (W.IntersectionObserver) vakt = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { visade += 80; rita(); } }, { root: lista, rootMargin: '600px' });
}
function chip(f, v, text, antal) { var pa = S.filter[f].indexOf(v) >= 0; return el('button.chip', { 'aria-pressed': String(pa), 'data-f': 'c' + f + v, disabled: !antal && !pa, onclick: function () { vaxla(f, v); } }, el('span', text), el('small', ' ' + antal), pa && ikon('kryss', 14)); }
function ritaAlla() {
  if (!lista) byggAlla(); var u = urval(), tot = data().alla.length, s = sokare(S.sok), nf = antalFilter(), m = data().alla.filter(function (p) { return !s || s(p); });
  function rakna(f, v) { return m.reduce(function (n, p) { return n + (facettPassar(p, f) && FACETT[f].v(p).indexOf(v) >= 0 ? 1 : 0); }, 0); }
  sokdel.rensa.hidden = !S.sok; if (sokfalt.value !== S.sok && D.activeElement !== sokfalt) sokfalt.value = S.sok;
  var x = sokdel.filter.scrollLeft, andra = []; Object.keys(S.filter).forEach(function (f) { S.filter[f].forEach(function (v) { if (!SNABB.some(function (q) { return q[0] === f && q[1] === v; })) andra.push(chip(f, v, facettText(f, v), rakna(f, v))); }); });
  byt(sokdel.filter, [el('button.chip', { 'data-f': 'filter', onclick: filterdialog }, ikon('filter', 18), 'Filter', nf ? ' (' + nf + ')' : ''), andra, SNABB.map(function (q) { var a = rakna(q[0], q[1]); return q[0] === 'annat' && !a && S.filter.annat.indexOf(q[1]) < 0 ? null : chip(q[0], q[1], q[2], a); })]); sokdel.filter.scrollLeft = x;
  sokdel.antal.replaceChildren(); fyll(sokdel.antal, nf || S.sok ? [el('strong', u.length), ' av ' + tot] : [el('strong', tot), tot === 1 ? ' person' : ' personer']);
  if (!tot) { byt(sokdel.lista, el('div', { style: 'padding:12px' }, forstaGangen())); return; }
  if (!u.length) { byt(sokdel.lista, el('div.tomt', el('h2', 'Ingen träff'), el('p', S.sok && nf ? 'Prova ett annat ord eller ta bort filtren.' : S.sok ? 'Kolla stavningen eller prova med en del av namnet eller numret.' : 'Ingen passar in på alla filter du har valt.'), nf ? el('button.knapp', { onclick: rensaFilter }, 'Ta bort filtren') : null)); return; }
  var del = u.slice(0, visade), grupper = [], sist = null;
  del.forEach(function (r) { if (S.sort === 'ort' && r.ort !== sist) { sist = r.ort; grupper.push([r.ort || 'Ingen ort', []]); } if (!grupper.length) grupper.push([null, []]); grupper[grupper.length - 1][1].push(rad(r.p, { traff: r.traff, utan: S.sort === 'ort' ? 'ort' : '' })); });
  var mer = u.length > visade ? el('button.liten', { style: 'width:100%', onclick: function () { visade += 80; rita(); } }, 'Visa fler') : null;
  byt(sokdel.lista, [grupper.map(function (g) { return [g[0] && el('h3.ortrubrik', g[0]), el('ul.lista', g[1])]; }), mer]);
  if (vakt) { vakt.disconnect(); if (mer) vakt.observe(mer); }
}
function rensaFilter() { S.filter = tomtFilter(); minns('filter', null); visade = 60; if (lista) lista.scrollTop = 0; rita(); }
function filterdialog() {
  var kropp = el('div'), visaK = el('button.knapp', { onclick: function () { d.close(); } }), rensa = el('button.knapp.vit', { onclick: function () { rensaFilter(); fram(); } }, 'Ta bort alla');
  function fram() {
    var s = sokare(S.sok), m = data().alla.filter(function (p) { return !s || s(p); });
    byt(kropp, Object.keys(FACETT).map(function (f) {
      var F = FACETT[f], antal = Object.create(null); m.forEach(function (p) { var ok = facettPassar(p, f); F.v(p).forEach(function (v) { antal[v] = (antal[v] || 0) + (ok ? 1 : 0); }); });
      var val = (F.val || Object.keys(antal).sort(function (a, b) { return antal[b] - antal[a] || a.localeCompare(b, 'sv'); })).slice(); Object.keys(antal).concat(S.filter[f]).forEach(function (v) { if (val.indexOf(v) < 0) val.push(v); });
      val = val.filter(function (v) { return antal[v] || S.filter[f].indexOf(v) >= 0 || (F.val && !(F.utanNoll && F.utanNoll.indexOf(v) >= 0) && !(f === 'alder' && !v)); }); if (!val.length) return null;
      return el('section.grupp', el('h3.etikett', F.namn), el('div.chips', val.map(function (v) { var c = chip(f, v, facettText(f, v), antal[v] || 0); c.addEventListener('click', function () { setTimeout(fram, 0); }); return c; })));
    }));
    var n = urval().length; visaK.textContent = n ? 'Visa ' + flertal(n, 'person', 'personer') : 'Ingen passar'; rensa.disabled = !antalFilter();
  }
  minne = null; fram(); var d = dialog('Filter', kropp, [rensa, visaK]);
}

/* ---------- personkortet ---------- */
var K = null, historik = null, hem = null;
function oppna(id) {
  sparaFalt(); if (smal()) { hem = 'p' + id; if (!S.valda && historik) try { historik.push({ p: id }); } catch (e) { /* finns inte alltid */ } }
  S.valda = id; rita(); if (smal()) W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { var h = kort.querySelector('h2'); if (h) h.focus({ preventScroll: true }); }); });
}
function stang(franHistorik) {
  sparaFalt(); S.valda = null; if (historik && !franHistorik) try { historik.replace({}); } catch (e) { /* finns inte alltid */ }
  rita(); if (hem) W.requestAnimationFrame(function () { W.requestAnimationFrame(function () { var v = vyer[S.vy], m = v && Array.prototype.filter.call(v.querySelectorAll('[data-f]'), function (n) { return n.getAttribute('data-f') === hem; })[0]; (m || v).focus({ preventScroll: true }); hem = null; }); });
}
function sparaFalt() { if (K) K.tomma(); }
function ritaKort() {
  if (!delad()) { kort.className = ''; return; }
  var id = S.valda, bred = !smal(); if (id && !person(id)) { id = S.valda = null; }
  if (!id && bred && S.vy === 'gora') { var k = koer()[S.ko]; id = k && k[0] ? k[0].id : null; }
  vyer[S.vy].inert = !!id && !bred; if (kort.classList.contains('pa') !== !!id) kort.classList.toggle('pa', !!id); kort.inert = !id;
  if (!id) { if (bred) { K = null; byt(kort, el('div.tomt', el('p', 'Välj en person i listan.'))); } return; } /* på telefonen får kortet glida ut med innehållet kvar */
  if (!K || K.id !== id) { sparaFalt(); K = byggKort(id); kort.replaceChildren(K.nod); kort.scrollTop = 0; }
  K.uppdatera(person(id));
}
function byggKort(id) {
  var delar = [], vantande = {}, klockor = {};
  function P() { return person(id); }
  /* en del ritas om bara när det den visar har ändrats */
  function del(klass, vad, bygg) { var n = el(klass), s = null; delar.push(function (p) { var ny = JSON.stringify(vad(p)); if (ny === s) return; if (byt(n, bygg(p)) !== false) { s = ny; n.hidden = !n.childNodes.length; } }); return n; }
  function falt(f, tagg, eg) {
    var n = el(tagg, eg); function spara() { clearTimeout(klockor[f]); if (!har(vantande, f)) return; var v = vantande[f], p = P(); delete vantande[f]; if (p && p[f] !== v) { var a = {}; a[f] = v; lagg({ typ: 'spara', id: id, andr: a }); } }
    n.addEventListener('input', function () { vantande[f] = n.value.trim(); clearTimeout(klockor[f]); klockor[f] = setTimeout(spara, 1200); }); n.addEventListener('change', spara); n.addEventListener('blur', spara);
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter' && n.tagName === 'INPUT') n.blur(); });
    n.tom = spara; delar.push(function (p) { if (D.activeElement !== n && !har(vantande, f) && n.value !== p[f]) n.value = p[f]; }); return n;
  }

  var huvud = del('header.phuvud', function (p) { return [p.namn, p.ort, p.alder, p.vardnad, p.skickat, p.kalla, dag(), dubbletter(p).map(function (d) { return [d.p.id, d.p.namn, d.vad]; })]; }, function (p) {
    return [el('h2', { tabindex: '-1' }, visaNamn(p)), el('p', [ortNamn(p.ort), p.skickat && (p.kalla === 'Tillagd för hand' ? 'tillagd ' : 'anmälde sig ') + tidText(p.skickat)].filter(Boolean).join(', ')),
      ung(p) && el('div.varning' + (p.vardnad ? '' : '.fel'), p.vardnad ? null : ikon('varna'), el('span', p.vardnad ? '15–17 år. Vårdnadshavaren har sagt ja.' : '15–17 år. Vårdnadshavaren har inte sagt ja än.'), !p.vardnad && el('button.liten', { 'data-f': 'vard', onclick: function () { andra(id, { vardnad: true }, 'Markerat att vårdnadshavaren har sagt ja.'); } }, 'Har sagt ja')),
      dubbletter(p).map(function (d) { return el('div.varning', el('span', (d.vad === 'nummer' ? 'Samma nummer som ' : 'Samma e-post som ') + (d.p.namn || 'en annan person') + '.'), el('button.liten', { onclick: function () { sammanfoga(P(), d.p); } }, 'Slå ihop')); })];
  });
  var kontakt = del('div.kontakt', function (p) { return [p.telefon, p.epost, p.whatsapp, p.mote]; }, function (p) {
    var t = nummer(p.telefon); return [
      t && lank(p.mote === 'ringa' ? '.gul' : '', 'ring', kanalLank('ring', p), { onclick: function () { if (P().status === 'Ny') ringt(P()); } }, [ikon('ring', 24), 'Ring']),
      t && el('button.gron', { onclick: function () { meddelande(P(), 'wa'); } }, ikon('wa', 26), 'WhatsApp'), t && el('button', { onclick: function () { meddelande(P(), 'sms'); } }, ikon('sms', 24), 'SMS'),
      harMejl(p) && el('button', { onclick: function () { meddelande(P(), 'mejl'); } }, ikon('mejl', 24), 'E-post')];
  });
  var numret = del('p.numret', function (p) { return [p.telefon, p.epost]; }, function (p) { var d = dyrt(p.telefon); return p.telefon ? [visaNummer(p.telefon), !nummer(p.telefon) ? el('span.sen', 'Numret ser fel ut') : d && el('span.sen', d)] : null; });
  var fraga = del('div', function (p) { return [!!S.ringde[id], p.status, p.namn]; }, function (p) { return S.ringde[id] ? el('div', { style: 'margin-bottom:10px' }, ringfraga(p)) : null; });
  var svar = del('section.del', function (p) { return [p.roller, p.ide, p.nar, p.mote, p.lank, p.ovrigt]; }, function (p) {
    return [faktarader([['Vill göra', rollnamn(p).join(', ') || (p.whatsapp ? 'bara WhatsApp-gruppen' : 'inget valt')], ['Idé', p.ide], ['Kan', p.nar.map(function (x) { return ur(NAR, x).toLowerCase(); }).join(', ')], ['Vill prata', p.mote && ur(MOTE, p.mote)], ['Har gjort', p.lank && webb(p.lank)], ['Övrigt', p.ovrigt]])];
  });
  var status = seg('Status', STATUS.map(function (s) { return [s, s]; }), '', function (v) { if (v === 'Nej tack') andra(id, { status: v }, fornamn(P()) + ' är markerad som nej tack.'); else andra(id, { status: v }); });
  var grupp = seg('WhatsApp-gruppen', GRUPP, '', function (v) { andra(id, { whatsapp: v }); }, '.wa'); delar.push(function (p) { status.satt(p.statusText ? null : p.status); grupp.satt(p.whatsappText ? null : p.whatsapp); });

  function egen(f) { return del('p.hjalp.egentext', function (p) { return p[f]; }, function (p) { return p[f] ? 'I kalkylarket står det ”' + p[f] + '”.' : null; }); }
  var nasta = falt('nasta', 'input.falt', { type: 'text', maxlength: 200, placeholder: 'Till exempel: ring om skyltarna', 'aria-label': 'Nästa steg', enterkeyhint: 'done', autocomplete: 'off' });
  var datum = falt('nastaDatum', 'input.falt', { type: 'date', 'aria-label': 'Annat datum' }), ansvarig = falt('ansvarig', 'input.falt', { type: 'text', maxlength: 60, placeholder: 'Till exempel: Jakob', 'aria-label': 'Ansvarig', enterkeyhint: 'done', autocomplete: 'off', list: 'ansvariga' });
  var datumruta = el('div.datumruta', datum, el('span', { 'aria-hidden': 'true' }, 'Annat datum')); function tomt() { datumruta.classList.toggle('tom', !datum.value); } datum.addEventListener('input', tomt); datum.addEventListener('change', tomt);
  function sattDatum(d) { nasta.tom(); delete vantande.nastaDatum; andra(id, { nastaDatum: P().nastaDatum === d ? '' : d }); }
  var dagar = [['I dag', 0], ['I morgon', 1], ['Om en vecka', 7]].map(function (x) { var b = el('button.chip', { onclick: function () { sattDatum(plus(dag(), x[1])); } }, x[0]); delar.push(function (p) { b.setAttribute('aria-pressed', String(p.nastaDatum === plus(dag(), x[1]))); }); return b; });
  var klartK = el('button.liten', { onclick: function () { nasta.value = datum.value = ''; delete vantande.nasta; delete vantande.nastaDatum; stegKlart(P()); } }, ikon('gora', 18), 'Klart'), nar = el('p.hjalp', { style: 'margin-top:8px' });
  delar.push(function (p) { tomt(); klartK.hidden = !p.nasta && !p.nastaDatum; var n = p.nastaDatum ? dagarTill(p.nastaDatum) : 0; nar.hidden = !p.nastaDatum && !p.nasta; nar.className = n < 0 ? 'hjalp sen' : 'hjalp'; nar.textContent = p.nastaDatum ? (n < 0 ? 'Skulle ha blivit gjort ' : 'Syns under Att göra ') + datumText(p.nastaDatum).replace(/\\.$/, '') + '.' : 'Välj en dag, så syns steget under Att göra.'; });

  var ant = el('textarea.falt', { maxlength: 1000, rows: 2, placeholder: 'Skriv vad ni kom överens om', 'aria-label': 'Ny anteckning' }); vaxande(ant);
  var antK = el('button.knapp', { onclick: sparaAnt }, 'Spara anteckning');
  function sparaAnt() { var t = ant.value.trim(); if (!t) return; utkast(id, ''); ant.value = ''; ant.vax(); ant.blur(); var m = S.miss.filter(function (x) { return x.typ === 'anteckna' && x.id === id && x.text === t; })[0]; if (m) S.miss.splice(S.miss.indexOf(m), 1); lagg({ typ: 'anteckna', id: id, text: t, kolla: !!m && m.osaker, sedan: m && (m.sedan || m.tid) }); }
  ant.addEventListener('input', function () { utkast(id, ant.value); antK.disabled = !ant.value.trim(); }); ant.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) sparaAnt(); });
  delar.push(function () { var u = S.utkast[id] || ''; if (ant.value !== u) { ant.value = u; ant.vax(); } antK.disabled = !u.trim(); });
  var antlista = del('ul.anteckningar', function () { return [dag(), data().ant[id] || []]; }, function () { return (data().ant[id] || []).map(function (a) { return el('li', el('p', a.text), a.vantar ? el('span.tid', 'Sparas …') : el('time', { datetime: a.tid }, tidText(a.tid))); }); });
  var fakta = del('section.del', function (p) { return p; }, function (p) {
    return [el('div.huvudrad', el('h3', 'Uppgifter'), el('button.liten', { 'data-f': 'andra', onclick: function () { andraDialog(P()); } }, 'Ändra')), faktarader([['Telefon', visaNummer(p.telefon)], ['E-post', p.epost], ['Ort', p.ort], ['Ålder', ur(ALDER, p.alder)], ['Pratar', p.tal.map(function (t) { return ur(TAL, t).toLowerCase(); }).join(', ')], ['Språk', 'får texter på ' + SPRAKTAL[sprakFor(p)]], ['Källa', p.kalla], ['Samtycke', p.samtycke || el('span.sen', 'Saknas')], ['Ändrad', p.uppdaterad && p.uppdaterad !== p.skickat ? tidText(p.uppdaterad) : '']]),
      el('div.slut', el('button.liten', { onclick: function () { kopiera([P().namn, visaNummer(P().telefon), P().epost].filter(Boolean).join('\\n'), 'Namn, nummer och e-post är kopierade.'); } }, ikon('kopia', 18), 'Kopiera'), el('button.liten.rod', { onclick: function () { taBortDialog(P()); } }, 'Ta bort helt'))];
  });
  var nod = el('article.inre', huvud, el('div', numret, kontakt, fraga, svar, el('section.del', el('h3', 'Status'), status, egen('statusText'), el('h3.lagre', 'WhatsApp-gruppen'), grupp, egen('whatsappText'))),
    el('div', el('section.del', el('h3', 'Anteckningar'), ant, el('div.antnod', antK), antlista),
      el('section.del', el('div.huvudrad', el('h3', 'Nästa steg'), klartK), nasta, el('div.datum', dagar, datumruta), nar, el('div.ansvar', el('span.etikett', { 'aria-hidden': 'true' }, 'Ansvarig'), ansvarig)), fakta));
  return { id: id, nod: nod, tomma: function () { [nasta, datum, ansvarig].forEach(function (f) { f.tom(); }); }, uppdatera: function (p) { delar.forEach(function (f) { f(p); }); namnlista(); } };
}
function namnlista() { var l = D.getElementById('ansvariga'), n = { Jakob: 1 }; data().alla.forEach(function (p) { if (p.ansvarig) n[p.ansvarig] = 1; }); n = Object.keys(n); if (l.childNodes.length !== n.length) { l.replaceChildren(); fyll(l, n.map(function (x) { return el('option', { value: x }); })); } }

/* Skriv till någon: välj text, ändra den vid behov, öppna appen */
function meddelande(p, kanal) {
  var mall = p.whatsapp === 'Vill vara med' && S.inst.gruppLank && !fragaHemma(p) ? 'grupp' : p.status === 'Ny' && video(p) ? 'red' : 'hej', sprak = sprakFor(p), appen = { wa: 'WhatsApp', sms: 'Meddelanden', mejl: 'e-post' }[kanal];
  var text = vaxande(el('textarea.falt', { rows: 5, 'aria-label': 'Text' })), knapp = lank('.knapp.stor' + (kanal === 'wa' ? '.gron' : ''), kanal, kanalLank(kanal, p, 'x', sprak), { onclick: klart }, [ikon(kanal === 'wa' ? 'wa' : kanal, 24), 'Öppna ' + appen]);
  var saknas = el('p.feltext', { hidden: true });
  function nyLank() {
    var lankMed = mall === 'grupp' || (S.inst.gruppLank && text.value.indexOf(S.inst.gruppLank) >= 0), stopp = !lankMed ? '' : fragaHemma(p) ? 'Vårdnadshavaren har inte sagt ja än, så ' + fornamn(p) + ' kan inte bjudas in till gruppen.' : !S.inst.gruppLank ? 'Länken till gruppen saknas. Lägg in den under Inställningar.' : '';
    saknas.textContent = stopp; saknas.hidden = !stopp; if (stopp) { knapp.removeAttribute('href'); knapp.setAttribute('aria-disabled', 'true'); } else { knapp.setAttribute('href', kanalLank(kanal, p, text.value.trim(), sprak)); knapp.removeAttribute('aria-disabled'); }
  }
  function ny() { text.value = mall === 'tom' ? '' : mallText(mall, p, sprak); text.setAttribute('lang', sprak); text.vax(); nyLank(); } text.addEventListener('input', nyLank);
  function klart() {
    if (!knapp.hasAttribute('href')) return; var a = {}, nu = person(p.id); if (nu) { if (mall === 'grupp' && (nu.whatsapp === '' || nu.whatsapp === 'Vill vara med')) a.whatsapp = 'Inbjuden'; if (nu.status === 'Ny' && (mall !== 'grupp' || !nu.roller.length)) a.status = 'Kontaktad'; if (Object.keys(a).length) andra(p.id, a, fornamn(p) + ' är markerad som ' + (a.whatsapp ? 'inbjuden.' : 'kontaktad.')); }
    setTimeout(function () { d.close(); }, 150);
  }
  ny(); var d = dialog('Skriv till ' + (p.namn ? fornamn(p) : 'personen'), [seg('Vilken text', Object.keys(MALLNAMN).map(function (m) { return [m, MALLNAMN[m]]; }).concat([['tom', 'Egen text']]), mall, function (v) { mall = v; ny(); if (v === 'tom') text.focus(); }), seg('Språk', Object.keys(SPRAK).map(function (s) { return [s, SPRAK[s]]; }), sprak, function (v) { sprak = v; ny(); }), text, saknas], knapp);
  text.vax();
}
function taBortDialog(p) {
  var fler = dubbletter(p).map(function (d) { return [el('input', { type: 'checkbox', onchange: rakna }), d]; }), knapp = el('button.knapp.rod', { onclick: gor });
  function valda() { return fler.filter(function (f) { return f[0].checked; }).map(function (f) { return f[1].p; }); }
  function rakna() { var n = valda().length; knapp.textContent = n ? 'Ta bort ' + (n + 1) + ' kort helt' : 'Ta bort helt'; }
  function gor() {
    var l = [p].concat(valda()); d.close(); if (l.some(function (x) { return x.id === S.valda; })) stang();
    l.forEach(function (x) { utkast(x.id, ''); S.ops = S.ops.filter(function (o) { return o.id !== x.id || o.igang; }); lagg({ typ: 'taBort', id: x.id, klart: function () { bubbla(l.length > 1 ? l.length + ' kort är borttagna.' : visaNamn(p) + ' är borttagen.'); } }); });
  }
  rakna(); var d = dialog('Ta bort ' + visaNamn(p) + '?', [el('p', 'Alla uppgifter och anteckningar raderas ur kalkylarket. Det går inte att ångra.'),
    fler.length > 0 && el('div', el('p.etikett', fler.length > 1 ? 'Det finns fler kort som kan vara samma person' : 'Det finns ett kort till som kan vara samma person'), fler.map(function (f) { return el('label.radio', f[0], el('span', 'Ta också bort ' + visaNamn(f[1].p), el('small.hjalp', { style: 'display:block' }, [f[1].vad === 'nummer' ? 'samma nummer' : 'samma e-post', ortNamn(f[1].p.ort)].filter(Boolean).join(', ')))); })),
    p.whatsapp === 'Med i gruppen' && el('p', 'Ta också bort ' + fornamn(p) + ' ur WhatsApp-gruppen. Det sker inte av sig självt.'),
    el('p.hjalp', 'Google sparar äldre versioner av kalkylarket. De försvinner först när du slänger hela arket efter valet.')],
    [el('button.knapp.vit', { onclick: function () { d.close(); } }, 'Avbryt'), knapp]);
}
function andraDialog(p) {
  var f = formular(p, false), spara = el('button.knapp', { onclick: function () {
    var v = f.las(); if (!f.kolla(v)) return; var a = {}; Object.keys(v).forEach(function (k) { if (Array.isArray(v[k]) ? !lika(v[k].slice().sort(), p[k].slice().sort()) : v[k] !== p[k]) a[k] = v[k]; }); d.close(); if (Object.keys(a).length) lagg({ typ: 'spara', id: p.id, andr: a });
  } }, 'Spara'), d = dialog('Ändra uppgifter', f.nod, [el('button.knapp.vit', { onclick: function () { d.close(); } }, 'Avbryt'), spara]);
}
/* Slå ihop två kort till ett. Reglerna är desamma som i skriptet. */
var RANG = { status: ['Ny', 'Kontaktad', 'Vilande', 'Aktiv', 'Nej tack'], whatsapp: ['', 'Vill vara med', 'Inbjuden', 'Med i gruppen'] };
function ihop(a, b) {
  var u = Object.assign({}, a); ['namn', 'telefon', 'epost', 'ort', 'alder', 'ide', 'mote', 'lank', 'ansvarig'].forEach(function (k) { if (!u[k]) u[k] = b[k]; }); if (!a.nasta && !a.nastaDatum) { u.nasta = b.nasta; u.nastaDatum = b.nastaDatum; }
  ['roller', 'nar', 'tal'].forEach(function (k) { u[k] = a[k].concat(b[k].filter(function (x) { return a[k].indexOf(x) < 0; })); });
  ['status', 'whatsapp'].forEach(function (k) { if (RANG[k].indexOf(b[k]) > RANG[k].indexOf(a[k])) u[k] = b[k]; });
  u.vardnad = a.vardnad || b.vardnad; u.ovrigt = a.ovrigt && b.ovrigt && a.ovrigt !== b.ovrigt ? a.ovrigt + '\\n' + b.ovrigt : a.ovrigt || b.ovrigt; return u;
}
function sammanfoga(a, b) {
  var behall = a.skickat <= b.skickat ? b : a, bort = behall === a ? b : a, osaker = false, vy = el('div'), fel = el('p.feltext', { role: 'alert', hidden: true }), gor = el('button.knapp', { onclick: function () {
    gor.disabled = true; gor.textContent = 'Slår ihop …'; fel.hidden = true; var id = behall.id, bid = bort.id;
    lagg({ typ: 'slaIhop', id: id, bort: bid, nycklar: [id, bid], kolla: osaker, klart: function () { if (S.utkast[bid]) { utkast(id, [S.utkast[id], S.utkast[bid]].filter(Boolean).join('\\n')); utkast(bid, ''); } if (S.valda === bid) S.valda = id; d.close(); bubbla('Korten är ihopslagna.'); }, fel: function (e) { osaker = osaker || !!e.nat; gor.disabled = false; gor.textContent = 'Slå ihop'; fel.textContent = 'Korten slogs inte ihop. ' + e.text; fel.hidden = false; return true; } });
  } }, 'Slå ihop');
  function fram() {
    var u = ihop(behall, bort), n = (data().ant[behall.id] || []).length + (data().ant[bort.id] || []).length;
    vy.replaceChildren(); fyll(vy, [el('p.etikett', 'Så här blir kortet'), faktarader([['Namn', u.namn], ['Telefon', visaNummer(u.telefon)], ['E-post', u.epost], ['Ort', u.ort], ['Ålder', ALDER[u.alder] || ''], ['Status', u.status], ['Gruppen', FACETT.whatsapp.text(u.whatsapp)], ['Vill göra', rollnamn(u).join(', ')], ['Idé', u.ide], ['Kan', u.nar.join(', ')], ['Pratar', u.tal.join(', ')], ['Har gjort', u.lank], ['Övrigt', u.ovrigt], ['Nästa steg', [u.nasta, datumText(u.nastaDatum)].filter(Boolean).join(', ')], ['Ansvarig', u.ansvarig], ['Anteckningar', n ? String(n) : '']])]);
  }
  fram(); var d = dialog('Slå ihop två kort', [el('p', 'Säger korten olika saker, vems uppgifter ska gälla?'), el('div', [a, b].map(function (p) { var r = el('input', { type: 'radio', name: 'behall', onchange: function () { behall = p; bort = p === a ? b : a; fram(); } }); r.checked = p === behall; return el('label.radio', r, el('span', p.namn || 'Utan namn', el('small.hjalp', { style: 'display:block' }, [ortNamn(p.ort), tidText(p.skickat)].filter(Boolean).join(', ')))); })), vy, el('p.hjalp', 'Det som skiljer sig sparas som en anteckning. Det går inte att ångra.'), fel], [el('button.knapp.vit', { onclick: function () { d.close(); } }, 'Avbryt'), gor]);
}

/* ---------- formuläret: lägg till och ändra ---------- */
function formular(p, nytt) {
  var f = {}, fel = {}; p = Object.assign({ namn: '', telefon: '', epost: '', ort: '', roller: [], ide: '', alder: '', vardnad: false, sprak: 'sv', nar: [], tal: [], mote: '', lank: '', ovrigt: '' }, p);
  function rad(namn, etikett, eg, litet) { var id = 'f' + (++lopnr), i = f[namn] = el(eg && eg.rows ? 'textarea.falt' : 'input.falt', Object.assign({ id: id, autocomplete: 'off' }, eg)); i.value = p[namn] || ''; if (eg && eg.rows) vaxande(i); fel[namn] = el('p.feltext', { role: 'alert', hidden: true }); i.addEventListener('input', function () { fel[namn].hidden = true; i.removeAttribute('aria-invalid'); }); return el('div', el('label.etikett', { for: id }, etikett, litet && [' ', el('small', litet)]), i, fel[namn]); }
  function val(namn, etikett, alt) { var rutor = alt.map(function (k) { return [k, el('button.chip', { 'aria-pressed': String(p[namn].indexOf(k) >= 0), onclick: function () { var x = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', String(x)); if (nod.andrad) nod.andrad(); visaIde(); } }, ur({ roller: ROLLER, nar: NAR, tal: TAL }[namn], k))]; }); f[namn] = { las: function () { return rutor.filter(function (r) { return r[1].getAttribute('aria-pressed') === 'true'; }).map(function (r) { return r[0]; }).concat(p[namn].filter(function (k) { return alt.indexOf(k) < 0; })); } }; return el('div', { role: 'group', 'aria-label': etikett }, el('p.etikett', etikett), el('div.chips', rutor.map(function (r) { return r[1]; }))); }
  function visaIde() { ideRad.hidden = f.roller.las().indexOf('ide') < 0; }
  var alder = seg('Ålder', [['18+', '18 eller äldre'], ['15-17', '15–17'], ['', 'Vet inte']], p.alder, function () { vard.hidden = alder.varde() !== '15-17'; if (nod.andrad) nod.andrad(); }), sprak = seg('Skriv på', Object.keys(SPRAK).map(function (s) { return [s, SPRAK[s]]; }), p.sprak || 'sv', function () { if (nod.andrad) nod.andrad(); }), mote = seg('Vill prata', [['träffas', 'Träffas'], ['ringa', 'Ringa'], ['video', 'Video'], ['', 'Inte valt']], p.mote, function () {});
  var vardR = el('input', { type: 'checkbox' }); vardR.checked = !!p.vardnad; var vard = el('div', { style: 'margin-top:8px', hidden: p.alder !== '15-17' }, el('label.kryssrad', vardR, el('span', 'Vårdnadshavaren har sagt ja')));
  var ideRad = rad('ide', 'Vad är idén?', { maxlength: 200 }), nod = el('div.vagg.personfalt');
  var ovriga = [val('nar', 'Kan hjälpa', Object.keys(NAR)), val('tal', 'Pratar', Object.keys(TAL)), el('div', el('p.etikett', 'Vill prata'), mote), rad('lank', 'Länk till något personen har gjort', { inputmode: 'url', maxlength: 300, autocapitalize: 'off' }), rad('ovrigt', 'Övrigt', { rows: 2, maxlength: 2000 })];
  fyll(nod, [rad('namn', 'Namn', { maxlength: 80, autocapitalize: 'words' }), rad('telefon', 'Telefon', { type: 'tel', maxlength: 41, placeholder: '040 123 4567' }), rad('epost', 'E-post', { type: 'email', maxlength: 121, autocapitalize: 'off', spellcheck: 'false' }, nytt ? 'räcker om du inte har numret' : ''), rad('ort', 'Ort', { maxlength: 80, list: 'orter' }),
    val('roller', 'Vill göra', ROLLVAL.concat(p.roller.filter(function (r) { return ROLLVAL.indexOf(r) < 0; }))), ideRad, nytt && f_wa(), el('div', el('p.etikett', 'Ålder'), alder, vard), el('div', el('p.etikett', 'Skriv till personen på'), sprak), nytt ? el('details', el('summary.liten', 'Fler uppgifter'), el('div.vagg', { style: 'margin-top:10px' }, ovriga)) : ovriga]);
  function f_wa() { f.wa = el('input', { type: 'checkbox' }); f.wa.checked = p.whatsapp === 'Vill vara med'; return el('label.kryssrad.gronkant', f.wa, el('span', el('strong', 'Vill vara med i WhatsApp-gruppen'))); }
  visaIde();
  function las() {
    var v = { roller: f.roller.las(), nar: f.nar.las(), tal: f.tal.las(), alder: alder.varde(), sprak: sprak.varde() || 'sv', mote: mote.varde() }; ['namn', 'telefon', 'epost', 'ort', 'lank', 'ovrigt', 'ide'].forEach(function (k) { v[k] = ren(f[k].value).trim(); }); v.telefon = v.telefon.replace(/[\\u200c\\u200d]/g, '').replace(/[\\u2010-\\u2015\\u2212]/g, '-').replace(/[.\\/]/g, ' ').trim();
    if (v.roller.indexOf('ide') < 0) v.ide = ''; v.vardnad = v.alder === '15-17' && vardR.checked; if (nytt) v.whatsapp = f.wa.checked ? 'Vill vara med' : ''; return v;
  }
  function kolla(v) {
    var forst = null; function sag(k, t) { fel[k].textContent = t; fel[k].hidden = false; f[k].setAttribute('aria-invalid', 'true'); forst = forst || f[k]; }
    ['namn', 'telefon', 'epost'].forEach(function (k) { fel[k].hidden = true; f[k].removeAttribute('aria-invalid'); });
    if (!v.namn) sag('namn', 'Skriv ett namn.'); var s = v.telefon.replace(/\\D/g, '');
    if (v.telefon && (s.length < 7 || s.length > 15 || !/^\\+?[\\d\\s()-]+$/.test(v.telefon))) sag('telefon', 'Kolla numret. Det ska ha 7–15 siffror.'); if (v.epost && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v.epost)) sag('epost', 'Kolla e-postadressen.');
    if (!v.telefon && !v.epost) sag('telefon', 'Skriv telefonnummer eller e-post.'); if (forst) forst.focus(); return !forst;
  }
  return { nod: nod, las: las, kolla: kolla, f: f };
}

/* ---------- Lägg till ---------- */
var nyForm = null;
function nyUtkast(v) { try { if (v === undefined) return JSON.parse(W.sessionStorage.getItem('kampanj-ny')); if (v) W.sessionStorage.setItem('kampanj-ny', JSON.stringify(v)); else W.sessionStorage.removeItem('kampanj-ny'); } catch (e) { return null; } }
function ritaNy() { if (!nyForm) { nyForm = byggNy(nyUtkast() || {}); vyer.ny.replaceChildren(nyForm); vyer.ny.scrollTop = 0; } }
function byggNy(utk) {
  var F = formular(utk, true), ja = el('input', { type: 'checkbox' }), jaRad = el('label.kryssrad', ja, el('span', 'Personen har sagt ja till att jag sparar det här')), jaFel = el('p.feltext', { role: 'alert', hidden: true }, 'Du behöver personens ja för att få spara.');
  var ant = vaxande(el('textarea.falt', { rows: 2, maxlength: 1000, id: 'nyant', placeholder: 'Till exempel: träffades på torget' })), finns = el('div'), fel = el('p.feltext', { role: 'alert', hidden: true }), knapp = el('button.knapp.stor', { onclick: spara }, 'Spara personen'); ant.value = utk.anteckning || '';
  function andrad() { var v = F.las(); v.anteckning = ant.value; nyUtkast(v); F.nod.finns(v); } F.nod.andrad = andrad;
  F.nod.finns = function (v) { var t = nummer(v.telefon), e = norm(v.epost), m = data(), id = ((t && m.tel[t]) || (e && m.mejl[e]) || [])[0], p = id && person(id); finns.replaceChildren(); if (p) fyll(finns, el('div.varning', { style: 'margin:0' }, el('span', (p.namn || 'Någon') + ' finns redan med ' + (t && m.tel[t] ? 'samma nummer.' : 'samma e-post.')), el('button.liten', { onclick: function () { S.vy = 'alla'; rita(); oppna(p.id); } }, 'Öppna kortet'))); };
  ja.addEventListener('change', function () { jaFel.hidden = true; jaRad.classList.remove('fel'); });
  var nod = el('div.form', el('div.vagg', F.nod, el('div', el('label.etikett', { for: 'nyant' }, 'Anteckning'), ant), finns, el('div', jaRad, jaFel), knapp, fel, el('p.hjalp', 'Är personen under 15 ska du inte spara något om hen.')));
  nod.addEventListener('input', andrad); nod.addEventListener('change', andrad); F.nod.finns(F.las());
  var forsta = 0, osaker = false;
  function spara() {
    var v = F.las(), ok = F.kolla(v); if (!ja.checked) { jaFel.hidden = false; jaRad.classList.add('fel'); if (ok) ja.focus(); ok = false; } if (!ok) return;
    var text = ant.value.trim(); v.samtycke = true; knapp.disabled = true; knapp.textContent = 'Sparar …'; fel.hidden = true;
    forsta = forsta || Date.now(); lagg({ typ: 'laggTill', person: v, nycklar: ['ny'], kolla: osaker, sedan: forsta, klart: function (p) { nyUtkast(null); if (text) lagg({ typ: 'anteckna', id: p.id, text: text }); var g = byggSparad(p.id); if (nyForm === nod) { nyForm = g; vyer.ny.replaceChildren(g); vyer.ny.scrollTop = 0; if (S.vy !== 'ny') { nyForm = null; bubbla(p.namn + ' är sparad.'); } } },
      fel: function (e) { osaker = osaker || !!e.nat; knapp.disabled = false; knapp.textContent = 'Spara personen'; fel.textContent = 'Personen sparades inte. ' + e.text + ' Det du har skrivit finns kvar här.'; fel.hidden = false; if (S.vy !== 'ny') bubbla('Personen sparades inte. ' + e.text, { fel: true, knapp: 'Till formuläret', gor: function () { visa('ny'); } }); return true; } });
  }
  return nod;
}
function byggSparad(id) {
  var p = person(id); if (!p) return byggNy({}); var kan = p.whatsapp === 'Vill vara med' && S.inst.gruppLank && !(ung(p) && !p.vardnad);
  var b = kan && bjudIn(p, '.knapp.gron.full', [ikon('wa'), 'Skicka inbjudan till gruppen']); if (b) b.addEventListener('click', function () { setTimeout(function () { b.replaceWith(el('p', 'Inbjudan är öppnad i WhatsApp.')); }, 300); });
  return el('div.form', el('div.ruta.klart', { role: 'status' }, el('h2', p.namn + ' är sparad'), b, el('button.knapp.full' + (kan ? '.vit' : ''), { onclick: function () { nyForm = null; rita(); } }, 'Lägg till en till'), el('button.knapp.vit.full', { onclick: function () { nyForm = null; S.vy = 'alla'; rita(); oppna(id); } }, 'Öppna kortet')));
}

/* ---------- Siffror ---------- */
var allaOrter = false;
function till(f, v) { return function () { var x = {}; x[f] = [].concat(v); visaFilter(x); }; }
function staplar(rader, f) { var max = Math.max.apply(null, rader.map(function (r) { return r[1]; }).concat(1)); return rader.map(function (r) { return el('button.stapel', { onclick: till(f, r[0]) }, el('span', r[2]), ' ', el('span.spar', el('span.fyll', { style: 'width:' + (r[1] / max * 100).toFixed(1) + '%', hidden: !r[1] })), el('b', r[1])); }); }
function ritaSiffror() {
  var l = data().alla; if (!l.length) return byt(vyer.siffror, el('div.ko', forstaGangen()));
  var grans = plus(dag(), -6), nya = l.filter(function (p) { return p.skickat && dag(new Date(p.skickat)) >= grans; }).length;
  function rakna(v) { var o = Object.create(null); l.forEach(function (p) { v(p).forEach(function (x) { o[x] = (o[x] || 0) + 1; }); }); return o; }
  function ordna(o, namn) { return Object.keys(o).map(function (k) { return [k, o[k], namn ? namn(k) : k]; }).sort(function (a, b) { return b[1] - a[1] || a[2].localeCompare(b[2], 'sv'); }); }
  var g = rakna(FACETT.whatsapp.v), vill = (g['Med i gruppen'] || 0) + (g.Inbjuden || 0) + (g['Vill vara med'] || 0), orter = ordna(rakna(function (p) { return [ortNamn(p.ort) || 'Ingen ort']; })), st = rakna(FACETT.status.v), al = rakna(function (p) { return [p.alder]; }), tal = rakna(FACETT.sprak.v);
  var delar = [['Med i gruppen', 'Med i gruppen', 'f1'], ['Inbjuden', 'Inbjudna, inte med än', 'f2'], ['Vill vara med', 'Väntar på inbjudan', 'f3']];
  byt(vyer.siffror, el('div.siffror',
    el('div.stora.bred', el('button.ruta', { onclick: function () { rensaFilter(); visa('alla'); } }, el('b', l.length), l.length === 1 ? 'person' : 'personer'), el('div.ruta', el('b', nya), nya === 1 ? 'ny de senaste 7 dagarna' : 'nya de senaste 7 dagarna')),
    el('section.del', el('h2', 'WhatsApp-gruppen'), el('p', (g['Med i gruppen'] || 0) + ' av de ' + vill + ' som vill vara med har gått med.'), vill > 0 && el('div.andelar', { 'aria-hidden': 'true' }, delar.map(function (d) { return g[d[0]] ? el('i.' + d[2], { style: 'flex:' + g[d[0]] + ' 1 0' }) : null; })), delar.map(function (d) { return el('button.forklar', { onclick: till('whatsapp', d[0]) }, el('i.' + d[2]), el('span', d[1]), el('b', g[d[0]] || 0)); })),
    el('section.del', el('h2', 'Status'), staplar(STATUS.concat(Object.keys(st).filter(function (s) { return STATUS.indexOf(s) < 0; })).map(function (s) { return [s, st[s] || 0, s]; }), 'status')),
    el('section.del', el('h2', 'Vill göra'), staplar(ordna(rakna(function (p) { return p.roller; }), function (k) { return ur(ROLLER, k); }), 'roller'), el('p.hjalp', 'En person kan vilja flera saker.')),
    el('section.del', el('h2', 'Ort'), staplar(allaOrter ? orter : orter.slice(0, 10), 'ort'), orter.length > 10 && el('button.liten', { onclick: function () { allaOrter = !allaOrter; rita(); } }, allaOrter ? 'Visa färre' : 'Visa alla ' + orter.length + ' orter')),
    el('section.del', el('h2', 'Ålder'), staplar([['15-17', al['15-17'] || 0, '15–17 år'], ['18+', al['18+'] || 0, '18 eller äldre']].concat(al[''] ? [['', al[''], 'Vet inte']] : []), 'alder')),
    el('section.del', el('h2', 'Pratar'), staplar(Object.keys(TAL).map(function (t) { return [t, tal[t] || 0, TAL[t]]; }), 'sprak'))));
}

/* ---------- Inställningar ---------- */
function ritaInst() {
  if (!S.mallar) S.mallar = {}; var utk = S.mallar, sp = S.mallsprak;
  function text(m) { return har(utk, sp + m) ? utk[sp + m] : ((S.inst.mallar[sp] || {})[m] || ''); }
  function andrat() { return Object.keys(utk).some(function (k) { return utk[k] !== ((S.inst.mallar[k.slice(0, 2)] || {})[k.slice(2)] || ''); }); }
  var spara = el('button.knapp', { onclick: function () { var ny = JSON.parse(JSON.stringify(S.inst.mallar)); Object.keys(utk).forEach(function (k) { var s = k.slice(0, 2); ny[s] = ny[s] || {}; ny[s][k.slice(2)] = utk[k]; }); var skickat = JSON.stringify(utk); if (D.activeElement) D.activeElement.blur(); sparaInst({ mallar: ny }, 'Texterna är sparade.', function () { if (JSON.stringify(S.mallar) === skickat) { S.mallar = null; minns('mallar', null); } }); } }, 'Spara texterna'), angra = el('button.knapp.vit', { onclick: function () { S.mallar = null; minns('mallar', null); rita(); } }, 'Ångra ändringarna'), sparrad = el('div.par.grupp', angra, spara);
  function visaSpara() { sparrad.hidden = !andrat(); } visaSpara();
  var falten = [['grupp', 'Inbjudan till gruppen'], ['red', 'Till dem som vill redigera eller klippa'], ['hej', 'Till andra nya']].map(function (m) {
    var id = 'm' + m[0], t = vaxande(el('textarea.falt', { id: id, rows: 4, maxlength: 2000, lang: sp })), varn = el('p.feltext', 'Länken till gruppen kommer inte med. Lägg till {lank} i texten.'); t.value = text(m[0]);
    function kolla() { varn.hidden = m[0] !== 'grupp' || t.value.indexOf('{lank}') >= 0; } kolla(); function nytt() { utk[sp + m[0]] = t.value; minns('mallar', utk); kolla(); visaSpara(); } t.addEventListener('input', nytt);
    function stoppa(vad, namn) { return el('button.liten', { onclick: function () { var a = t.selectionStart, b = t.selectionEnd; t.value = t.value.slice(0, a) + vad + t.value.slice(b); t.focus(); t.setSelectionRange(a + vad.length, a + vad.length); t.vax(); nytt(); } }, namn); }
    return el('div.grupp', el('label.etikett', { for: id }, m[1]), t, varn, el('div.stoppa', 'Lägg in:', stoppa('{namn}', 'förnamn'), stoppa('{lank}', 'grupplänk')), null);
  });
  byt(vyer.inst, el('div.inst',
    el('section.del', el('h2', 'Länken till WhatsApp-gruppen'), S.inst.gruppLank ? el('p.hjalp', { style: 'margin-bottom:8px' }, 'Den skickas med i inbjudan. Har du återställt länken i WhatsApp byter du den här.') : hurLank(), lankfalt(true)),
    el('section.del', el('h2', 'Färdiga texter'), el('p.hjalp', { style: 'margin-bottom:10px' }, 'Alla får texten på det språk de använde i formuläret. {namn} byts mot förnamnet och {lank} mot länken till gruppen. Sparar du ett fält tomt kommer den färdiga texten tillbaka.'), seg('Språk', Object.keys(SPRAK).map(function (s) { return [s, SPRAK[s]]; }), sp, function (v) { S.mallsprak = v; rita(); }), falten, sparrad),
    el('section.del', el('h2', 'Mejl till dig när någon anmäler sig'), [['direkt', 'Direkt'], ['dagligen', 'Ett mejl om dagen'], ['nej', 'Inga mejl']].map(function (m) { var r = el('input', { type: 'radio', name: 'mejl', 'data-f': 'mejl' + m[0], onchange: function () { sparaInst({ mejl: m[0] }); } }); r.checked = S.inst.mejl === m[0]; return el('label.radio', r, el('span', m[1])); })),
    el('section.del', el('h2', 'Kalkylarket'), el('p.hjalp', 'Allt finns i ett kalkylark i din Google Drive. Det töms av sig självt 31.5.2027.'), S.arkUrl && el('a.knapp.vit', { href: S.arkUrl, target: '_blank', rel: 'noopener', style: 'margin-top:10px' }, ikon('ut', 20), 'Öppna kalkylarket'), el('p.hjalp', { style: 'margin-top:12px' }, [S.version && 'Version ' + S.version, 'hämtat ' + tidText(new Date(S.hamtad).toISOString())].filter(Boolean).join(', ') + '.'))));
}

/* ---------- start ---------- */
D.addEventListener('visibilitychange', function () {
  if (D.hidden) return sparaFalt(); planerad = false; nere = 0; S.ops.forEach(vakna); if (S.laddat && Date.now() - S.hamtad > 120000) hamta(); else rita();
});
W.addEventListener('online', function () { S.ops.forEach(vakna); }); W.addEventListener('pagehide', sparaFalt); W.addEventListener('resize', rita);
D.addEventListener('keydown', function (e) {
  if (D.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape' && S.valda && smal()) stang(); if (e.key === '/' && S.laddat && !skriver(D.body)) { e.preventDefault(); if (S.vy !== 'alla') visa('alla'); setTimeout(function () { if (sokfalt) sokfalt.focus(); }, 60); }
});
try { historik = google.script.history || null; if (historik) historik.setChangeHandler(function (e) { if (S.valda && !(e && e.state && e.state.p)) stang(true); }); } catch (e) { historik = null; }
fyll(D.getElementById('orter'), ORTER.slice(0, 17).map(function (o) { return el('option', { value: o.split('/')[0] }); }));
(function () { var l = el('link', { rel: 'stylesheet' }); l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Open+Sans:wdth,wght@75..100,400..800&display=swap'; D.head.appendChild(l); })();
hamta();
})();
</script>
</body>
</html>
`;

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
