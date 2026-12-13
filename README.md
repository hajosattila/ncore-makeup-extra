# nCore Makeup Extra

<a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/fokep.png"><img src="images/fokep.png" alt="Az nCore Makeup Extra torrentlistája nyitott Makeup menüvel" width="840"></a>

Az **nCore Makeup Extra** egy userscript az nCore torrentböngészőjéhez. Az azonos IMDb-azonosítóhoz tartozó release-eket közös borító alá rendezi. A szélesebb elrendezésben a teljes release-nevek is olvashatók.

[![Telepítés](https://img.shields.io/badge/Telep%C3%ADt%C3%A9s-userscript-34713c?style=for-the-badge)](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js) [![Támogatás a Ko-fi-on](https://img.shields.io/badge/Ko--fi-T%C3%A1mogat%C3%A1s-ff5e5b?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/archttila)

> [!IMPORTANT]
> A script az **nDefault**, az **nCold**, az **nSpring**, a **Brutecore**, a **Spookye** és az **xMaS** témát támogatja. A script minden oldalbetöltéskor automatikusan felismeri a témát. Témaváltás után töltsd újra az oldalt.
>
> A fejlesztés folyamatos, ezért a képernyőképek korábbi verziókat is mutathatnak. Az aktuális megjelenés eltérhet a képeken látottaktól.

## Mi változik az oldalon?

1. **Egy cím, egy borító.** Az azonos IMDb-azonosítóhoz tartozó film- és sorozatkiadások közös borító alatt jelennek meg.
2. **További kiadások, kombinálható szűrők.** Egy kattintással betöltheted a többi verziót, majd szűrhetsz évad, epizód, felbontás, forrás, kiadástípus, dinamika és release szerint.
3. **Széles lista és nézetváltás.** A **Makeup** menüben válthatsz a borítós csoportok, a széles, soronkénti lista és az eredeti nézet között.
4. **Kapcsolható szűrők.** A **Makeup** menüben külön kapcsolhatod a kiadásszűrőket és a borító nélküli találatok elrejtését.

## Képernyőképek

Kattints egy előnézetre a teljes méretű kép megnyitásához.

<table>
  <tr>
    <td width="50%" align="center" valign="top"><strong>Csoportosított keresési találatok</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/csoportositott_keresesi_talalatok.png"><img src="images/csoportositott_keresesi_talalatok.png" alt="A Cliffhanger kiadásai közös borító alatt" width="350"></a></td>
    <td width="50%" align="center" valign="top"><strong>Dinamikus szűrők</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/dinamikus_szurok.png"><img src="images/dinamikus_szurok.png" alt="Lenyitott kiadásszűrők a borítós torrentlistában" width="350"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><strong>További kiadások</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tovabbi_kiadasok.png"><img src="images/tovabbi_kiadasok.png" alt="Egy IMDb-csoport további betöltött kiadásai" width="350"></a></td>
    <td width="50%" align="center" valign="top"><strong>Tiltólista</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/tiltolista.png"><img src="images/tiltolista.png" alt="A tiltólista megnyitott kezelője a borítós nézetben" width="350"></a></td>
  </tr>
</table>

## Telepítés

1. Telepítsük a [**Violentmonkey**](https://violentmonkey.github.io/) vagy a [**Tampermonkey**](https://www.tampermonkey.net/) böngészőbővítményt.
2. A [telepítési linkre](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/makeup.user.js) kattintva adjuk hozzá a userscriptet.
3. Az nCore profilbeállításaiban válasszuk az **nDefault**, az **nCold**, az **nSpring**, a **Brutecore**, a **Spookye** vagy az **xMaS** témát. A script automatikusan felismeri a beállított témát.
4. Nyissuk meg vagy töltsük újra az oldalt.

## Eredeti projekt

Az nCore Makeup Extra Victoare ncore-makeup userscriptjének önálló továbbfejlesztése.

[Eredeti projekt](https://github.com/Victoare/ncore-makeup) · [MIT licenc](LICENSE)

## Böngészőbővítmény fejlesztése

A userscript, a Chromium-bővítmény és a Firefox-bővítmény közös forrásból készül a `src/` könyvtárból. A build és a helyi telepítés leírása a [bővítmény dokumentációjában](extension/README.md) található.
