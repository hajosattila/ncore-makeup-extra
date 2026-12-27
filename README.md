# nCore Makeup Extra

Modern, testreszabható felület az nCore-hoz.

<p align="center"><strong>Magyar</strong> · <a href="README.en.md" lang="en">English</a></p>

<p align="center">
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js"><img src="https://img.shields.io/badge/Telep%C3%ADt%C3%A9s-Userscript-34713c?style=for-the-badge" alt="Telepítés | Userscript"></a>
  <a href="https://ko-fi.com/archttila"><img src="https://img.shields.io/badge/Ko--fi-T%C3%A1mogat%C3%A1s-ff5e5b?style=for-the-badge&amp;logo=ko-fi&amp;logoColor=white" alt="Ko-fi | Támogatás"></a>
</p>

<p align="center">
  <img src="images/nme-hu-filters-clean.png" alt="A MAKEUP beállítások Szűrés füle" width="328">
  <img src="images/nme-hu-interface-clean.png" alt="A MAKEUP beállítások Felület füle" width="328">
  <br>
  <sub><i>A Makeup menü automatikusan alkalmazkodik a kiválasztott nCore-téma színvilágához.</i></sub>
</p>

<a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/fokep.png"><img src="images/fokep.png" alt="Az nCore Makeup Extra torrentlistája nyitott Makeup menüvel" width="840"></a>

<p align="center">
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/csoportositott_keresesi_talalatok.png" title="Csoportosítás"><img src="images/thumbs/csoportositott_keresesi_talalatok.png" alt="Csoportosítás" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/dinamikus_szurok.png" title="Szűrők"><img src="images/thumbs/dinamikus_szurok.png" alt="Szűrők" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tovabbi_kiadasok.png" title="Kiadások"><img src="images/thumbs/tovabbi_kiadasok.png" alt="Kiadások" width="195"></a>
  <a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tiltolista.png" title="Tiltólista"><img src="images/thumbs/tiltolista.png" alt="Tiltólista" width="195"></a>
</p>
<p align="center"><sub>Csoportosítás · Szűrők · Kiadások · Tiltólista — kattints a képekre a teljes méretű megtekintéshez.</sub></p>

## A projektről

Az **nCore Makeup Extra** egy ingyenes, nyílt forráskódú userscript az nCore böngészőfelületéhez. Az IMDb-alapú csoportosítás, a kiadásszűrők és a választható elrendezések segítségével a torrentlista médiakatalógushoz hasonlóan böngészhető. A Makeup a támogatott témákhoz igazodik, és magyarul és angolul is használható az nCore megszokott funkciói mellett.

## Főbb funkciók

- **IMDb-alapú csoportosítás.** Az azonos IMDb-azonosítóhoz tartozó film- és sorozatkiadások közös borító alatt jelennek meg. A további kiadások közvetlenül a listából betölthetők.
- **Két elrendezés.** Borítós nézet és széles lista, teljes kiadásnevekkel. A Makeup a támogatott nCore-aloldalakon is szélesebb elrendezést kínál.
- **Kombinálható kiadásszűrők.** A borítós nézetben évad, epizód, felbontás, forrás, kiadástípus, dinamika és Release group szerint szűrhetsz.
- **Személyre szabható tiltólista.** Tartalmakat kulcsszó vagy IMDb-azonosító alapján rejthetsz el. A tiltólista a borítós nézetben és a széles listában is használható.
- **Opcionális elrejtés.** Elrejtheted a sporteseményeket, a reklámokat és a felhívásokat. A borítós nézetben a borító nélküli találatokat is kiszűrheted.
- **Streaming-gyorshivatkozások.** A **Mit nézzek ma?** gombjai az adott szolgáltatóhoz tartozó kiadásokra keresnek az nCore-on.
- **Frissítések a Makeup menüben.** Beépített változásnapló és kikapcsolható frissítési értesítések.

## Támogatott témák

**nDefault · nCold · nSpring · Brutecore · Spookye · xMaS**

A script automatikusan felismeri a kiválasztott témát. A Makeup menü és a módosított felületi elemek követik a téma színvilágát. Témaváltás után szükség lehet az oldal újratöltésére.

## Nyelvi támogatás

A Makeup felülete teljes egészében elérhető magyarul és angolul. A **Felület** fülön az **Auto / HU / EN** nyelvválasztóval állíthatod be.

- **Auto** módban magyar böngészőnyelvnél magyar, egyéb érvényes böngészőnyelvnél angol felület jelenik meg. Hiányzó vagy érvénytelen böngészőnyelv esetén a Makeup magyarul jelenik meg.
- A **HU** és **EN** kézi választás felülírja az automatikus felismerést. Ha a felület nyelve megváltozik, az oldal újratöltődik.

A [magyar változásnapló](CHANGELOG.md) a teljes kiadástörténetet tartalmazza. Az [angol változásnapló](CHANGELOG.en.md) a stabil lokalizációs kiadástól érhető el.

## Telepítés

1. Telepítsd a [Violentmonkey](https://violentmonkey.github.io/) vagy a [Tampermonkey](https://www.tampermonkey.net/) böngészőbővítményt.
2. Chromium-alapú böngészőben a `chrome://extensions` oldalon nyisd meg a bővítmény **Details** (Részletek) paneljét, és szükség esetén engedélyezd az **Allow User Scripts** (Felhasználói szkriptek engedélyezése) opciót. Régebbi Chromium-verzióknál a **Developer mode** (Fejlesztői mód) bekapcsolására lehet szükség.
3. Nyisd meg a [stabil userscript telepítési hivatkozását](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js), és hagyd jóvá a telepítést a bővítményben.
4. Válassz egy támogatott nCore-témát.
5. Nyisd meg vagy töltsd újra az nCore-oldalt.

Ha a bővítményben engedélyezve vannak az automatikus userscript-frissítések, a stabil telepítés a `main` ágon közzétett verziókat követi.

## Fejlesztési irányok

| Fejlesztési irány | Állapot |
| --- | --- |
| Asztali userscript | Stabil, aktívan karbantartott |
| Magyar és angol lokalizáció | Elkészült, a stabil kiadás része |
| Cinema View | Elkülönített, jelenleg szüneteltetett kísérlet |
| Mobilos userscript | Önálló fejlesztési irány |
| Böngészőbővítmény | Különálló, kísérleti projekt |

## Visszajelzések és támogatás

A hibajelentéseket, észrevételeket és funkciójavaslatokat a [GitHub Issues](https://github.com/hajosattila/ncore-makeup-extra/issues) felületén szívesen fogadom.

Ha hasznosnak találod az ingyenes projektet, GitHub-csillaggal vagy egy [virtuális kávéval](https://ko-fi.com/archttila) is támogathatod a fejlesztést. A támogatás az olyan nagyobb munkákban is segítséget jelent, mint a mobilos felület kialakítása.

## Eredeti projekt és licenc

Az nCore Makeup Extra Victoare ncore-makeup userscriptjének önálló továbbfejlesztése.

[Eredeti projekt](https://github.com/Victoare/ncore-makeup) · [MIT licenc](LICENSE)

[Jogi tájékoztató](DISCLAIMER.md) · [Adatkezelés](PRIVACY.md) · [Biztonság](SECURITY.md#magyar) · [Licencértesítések](THIRD_PARTY_NOTICES.md) · [Fejlesztési átláthatóság](TRANSPARENCY.md)
