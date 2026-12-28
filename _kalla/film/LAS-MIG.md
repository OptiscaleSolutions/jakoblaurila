# Så ritas filmerna om

Behövs bara när något i 3D-scenerna eller texten på skyltarna i filmen ändras (`wall`, `signs`, `hki` i `sajt/js/texts.js`). Vanliga texter ligger ovanpå filmen och kräver ingen ny film.

Kör i en arbetsmapp utanför projektet (bildrutorna tar ungefär 3 GB). Kräver Python med playwright, opencv och pillow, Google Chrome och ffmpeg.

    F=/sökväg/till/_kalla/film
    (cd $F/.. && npm ci && node film/3d/bygg3d.mjs)
    python3 $F/film.py L sv L_sv full 0,1,2,3,4,5,6,7,8,9,10,11,12,13   # L = liggande, P = stående
    python3 $F/film.py L fi L_fi full 1,2,5,6,7,12,13                    # klipp med text på finska
    python3 $F/film.py L en L_en full 5,6,7,12,13                        # och på engelska (1 och 2 delas med finskan)
    python3 $F/koda.py L_sv 26 && python3 $F/koda.py P_sv 27             # → film/*.mp4 och *.webp, kopieras till sajt/film/
    python3 $F/klippfil.py                                               # → sajt/js/klipp.js (tider och färger)
    python3 $F/sprajt.py                                                 # Jakke och hyllorna → sajt/img/jakke och sajt/img/h

Klippen: 0 affisch, 1 Pedersöre, 2–4 mynt, 5–6 byråkrati, 7–8 försvar, 9–10 AI, 11 folk, 12 rösta, 13 riksdagen. Ett enda klipp: ange bara dess nummer sist.
