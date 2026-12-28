# Så ritas filmerna om

Behövs bara när något i 3D-scenerna eller texten på skyltarna i filmen ändras (`wall`, `signs`, `hki` i `sajt/js/texts.js`). Vanliga texter ligger ovanpå filmen och kräver ingen ny film. 3D-versionen på sidan ändras direkt av bygget, men filmen visar det gamla tills den ritas om.

Kör i en arbetsmapp utanför projektet (bildrutorna tar ungefär 5 GB). Kräver Python med playwright, opencv och pillow, Google Chrome och ffmpeg. Utan grafikkort tar allt ungefär 1,5 timme.

    F=/sökväg/till/_kalla/film
    (cd $F/.. && npm ci && node bygg.mjs)                                 # filmen spelas in från sidans egen 3D-version
    python3 $F/film.py L sv L_sv full 0,1,2,3,4,5,6,7,8,9,10,11,12,13   # L = liggande, P = stående
    python3 $F/film.py P sv P_sv full 0,1,2,3,4,5,6,7,8,9,10,11,12,13
    python3 $F/film.py L fi L_fi full 1,2,5,6,7,12,13                    # klipp med text på finska (och P)
    python3 $F/film.py L en L_en full 5,6,7,12,13                        # och på engelska (1 och 2 delas med finskan)
    python3 $F/koda.py L_sv 27                                           # → film/*.mp4, *-s.mp4 (små) och *.webp. En gång per mapp
    python3 $F/koda_m.py L_sv                                            # → film/*-m.mp4 (mellan, bara liggande). En gång per L-mapp
    python3 $F/klippfil.py                                               # → sajt/js/klipp.js (tider och färger)
    python3 $F/sprajt.py                                                 # Jakke och hyllorna → sajt/img/jakke och sajt/img/h

Kopiera sedan `film/` till `sajt/film/` och bygg.

Klippen: 0 affisch, 1 Pedersöre, 2–4 mynt, 5–6 byråkrati, 7–8 försvar, 9–10 AI, 11 folk, 12 rösta, 13 riksdagen. Ett enda klipp: ange bara dess nummer sist.

Filmstorlekar: `-s` för långsamma nät och små skärmar, `-m` för vanliga bärbara datorer (täta nyckelbilder, så att scrollen svarar fort), utan ändelse för stora skärmar. `sajt/js/film.js` väljer.
