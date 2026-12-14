# nCore Makeup Extra – Mobilnézet

A mobilnézet első tesztverziója. A torrentböngésző **Borítós nézetében** legfeljebb 1023 CSS-pixel szélességnél a Makeup menüben válthatsz a **Poszterrács** és a **Kompakt lista** között.

- A **Keresés** gomb lenyitja az nCore keresőjét és kategóriaválasztóját.
- A borítóra vagy címre koppintva megnyílik a mobil adatlap. A kiadások típusonként lenyithatók. Egy kiadás kiválasztása az nCore torrentadatlapjára visz.
- A **További kiadások** a meglévő nCore-listából tölt be további találatokat, ha rendelkezésre áll IMDb-azonosító.

A [mobil tesztverzió telepítése](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/mobile/makeup.user.js) előtt kapcsold ki a többi aktív Makeup-példányt. A stabil kiadást és a telepítési útmutatót a [projekt főoldalán](https://github.com/hajosattila/ncore-makeup-extra) találod.

Ha szívesen támogatnád a fejlesztést, [meghívhatsz egy kávéra a Ko-fi-on](https://ko-fi.com/archttila).

## Tesztelés

A prototípus a userscriptben fut. A mobilkártyák a torrentlista meglévő IMDb-csoportjait és release-adatait használják. A csoport adatlapja az aktuálisan megjeleníthető kiadásokat mutatja. Az Ismertető megnyitásakor az nCore adatlapjáról tölti be az ott elérhető leírást és filmadatokat. A széles fejléc a meglévő posztert használja.

A bejelentkezett nCore felületen érdemes külön ellenőrizni a keresés beküldését, a kategória- és címkeszűrést, a lapozást, a további kiadások lekérését és a könyvjelző mentését. Androidon és iOS-en ellenőrizendő a virtuális billentyűzet, a tájolásváltás és a készülék vissza gombja. A böngészőbővítménybe a mobilfelület még nincs bekötve.
