# nCore Makeup Extra böngészőbővítmény

A repó gyökeréből az `npm run build` előállítja a három kiadási fájlt. Ugyanez közvetlenül a `python3 extension/build.py` paranccsal is futtatható. A build csak a repó fájljait és a Python 3 standard könyvtárát használja.

| Kiadás | Fájl |
| --- | --- |
| Userscript | `dist/makeup.user.js` |
| Chrome, Ungoogled Chromium, Edge, Brave, Vivaldi | `dist/chromium.zip` |
| Firefox | `dist/firefox.zip` |

## Forrás és build

- `src/core/` — indulás és közös beállítások.
- `src/themes/` — témák megjelenése és oldalfüggő viselkedése.
- `src/features/` — az oldalba épített menü és a torrentfunkciók.
- `src/adapters/` — a userscript-kezelő és a WebExtension API hívásai, valamint a userscript fejléce.
- `extension/manifest.json`, `extension/content.js`, `extension/background.js`, `extension/popup/` — a Manifest V3 belépési pontjai és az eszköztármenü. A build a Firefoxhoz háttérszkriptet, Chromiumhoz service workert állít be.
- `dist/` — generált csomagok. A gyökérben lévő `makeup.user.js` szintén generált, a meglévő közvetlen telepítési és frissítési URL-ek ezt használják.

A közös forrásfájlok egy zárt JavaScript-hatókörbe kerülnek az eredeti indulási sorrendben. Forrásmódosítás után az `npm run update:userscript` frissíti a gyökérben lévő telepítőfájlt is. A GitHub Actions ellenőrzi ennek egyezését, majd mindhárom kiadást a futáshoz csatolja.

## Kipróbálás

Chromiumban csomagold ki a ZIP-et, és a `chrome://extensions` oldalon fejlesztői módban töltsd be a kicsomagolt mappát. Firefoxban az `about:debugging#/runtime/this-firefox` oldalon válaszd ki a kicsomagolt `manifest.json` fájlt az ideiglenes kiegészítő betöltésekor. Ha a userscript is telepítve van, kapcsold ki a próba idejére.

A bővítmény beállításai a böngésző eszköztárából érhetők el. A userscript az nCore fejlécében használja az Elrendezés menüt. A beállításait külön helyi adatbázisban tárolja. A böngészőfiókkal a nézet és a kapcsolók szinkronizálhatók a böngésző megfelelő példányai között. Bekapcsoláskor a korábban szinkronizált értékek elsőbbséget kapnak. A teljes beállításkészlet a tiltólistával együtt JSON-fájlba exportálható, többek között Chrome és Firefox közötti átvitelhez.

A tiltólistában megjelenített évszám lekéréséhez a bővítmény az adott IMDb-azonosítót küldi az IMDb lekérdező végpontjára, hitelesítési adatok nélkül.
