# MineMath

Et 3D-blokkspill i nettleseren der barn utforsker fire øyer, hakker krystaller og bygger ved å løse mattestykker.

Spill her: https://jthjelle.github.io/minemath/

Hele spillet ligger i `index.html`. Biblioteket three.js (`vendor/`) og skriftene (`fonts/`) ligger også her, så spillet virker uten nett. GitHub Pages legger ut nettsiden fra rotmappen på `main`. Fremgangen lagres i nettleseren på hver enhet. Opptil seks spillere kan ha hver sin verden og hvert sitt mattenivå på samme enhet.

Fra Hjemøya går det båt til tre øyer med egne mattetemaer: Ørkenøya (klokka), Isøya (penger) og Vulkanøya (former).

Dyrene på øyene kan temmes med mattestykker. Kjæledyrene får navn og halsbånd og følger etter spilleren.

## Som app

Siden kan installeres som app fra Chrome på Android («Installer som app» på startsiden, eller Chrome-menyen). `manifest.webmanifest` styrer navn, ikon og fullskjerm, og `sw.js` lagrer filene for spilling uten nett. Endringer i `index.html` kommer av seg selv når nettbrettet er på nett. Endres filer i `vendor/`, `fonts/` eller `icons/`, må `VERSION` i `sw.js` økes.
