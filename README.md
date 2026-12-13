# nCore Makeup Extra

<a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/fokep.png"><img src="images/fokep.png" alt="Az nCore Makeup Extra torrentlistája Brutecore témával" width="840"></a>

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
    <td width="50%" align="center" valign="top"><strong>Más verziók mutatása</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/mas-verziok-mutatasa.png"><img src="images/mas-verziok-mutatasa.png" alt="A torrent adatlapján lenyitott Egyéb verziók lista teljes release-nevekkel" width="350"></a></td>
    <td width="50%" align="center" valign="top"><strong>Dinamikus szűrők</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/dinamikus-szurok.png"><img src="images/dinamikus-szurok.png" alt="Sorozatkiadások dinamikus szűrése évad, epizód és kiadási adatok alapján" width="350"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><strong>Más verziók keresése</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/mas-verziok-keresese.png"><img src="images/mas-verziok-keresese.png" alt="A torrentböngészőben egy IMDb-csoporthoz betöltött további release-ek" width="350"></a></td>
    <td width="50%" align="center" valign="top"><strong>Csoportosított keresési találatok</strong><br><a href="https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/csoportositott-keresesi-talalatok.png"><img src="images/csoportositott-keresesi-talalatok.png" alt="A Cliffhanger keresési találatai közös borítóval, teljes release-nevekkel" width="350"></a></td>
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

## Biztonság és adatvédelem

- **Függőség.** A userscript a jQuery 4.0.0 rögzített verzióját használja, a saját példánya után visszaállítja az nCore eredeti jQuery-globálisait. A Tampermonkey számára megadott SHA-256 hash-t a CDN és a jQuery hivatalos fájljának egyező bájtjaiból számoltuk. A vizsgált Violentmonkey-forrás a `@require` hash-t nem ellenőrzi, ott a rögzített HTTPS URL a függőség forrása. [Tampermonkey integritás-ellenőrzés](https://www.tampermonkey.net/documentation.php?q=sri) · [Violentmonkey függőségletöltés](https://github.com/violentmonkey/violentmonkey/blob/v2.50.0/src/background/utils/storage-fetch.js)
- **Képek és HTML.** A Makeup által létrehozott borítók és kategóriaikonok csak az ellenőrzött nCore-képútvonalakról, HTTPS-en és `no-referrer` beállítással töltődnek be. Más képforrás esetén az adott kép kimaradhat. A „További kiadások” ugyanazon az nCore-originen kér adatot. A válasz leválasztott HTML-sablonba kerül, a megjelenítéshez a script szöveget és ellenőrzött adatokat emel ki belőle.
- **Külső kérések.** Az IMDb-évszám lekéréséhez a script csak ellenőrzött IMDb-címazonosítót küld anonim kérésben, öt másodperces időkorláttal és helyi gyorsítótárazással. A Ko-fi keret felhasználói aktiválásra, `no-referrer` beállítással nyílik meg. A fizetési űrlap kompatibilitása érdekében nem kapott új sandbox-korlátozást. A GitHub szolgálja ki a frissítéseket és néhány statikus témaképet, illetve betűkészletet. A script ezekhez nem csatol fiókadatokat, és nem gyűjt telemetriát.
- **Jogosultságok.** A script a felsorolt nCore-oldalak felső szintű dokumentumában fut. A userscript-kezelő tárolási hozzáférése a beállításokhoz, tiltólistához és IMDb-gyorsítótárhoz kell. A privilegizált külső kéréshez engedélyezett egyetlen host az IMDb évszám-végpontja.
