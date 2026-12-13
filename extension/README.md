# nCore Makeup Extra Chrome-bővítmény

A Manifest V3 csomag elkészítéséhez futtasd a repó gyökeréből a `python3 extension/build.py` parancsot. A verziózott ZIP az `extension/dist/` könyvtárba kerül. A buildhez Python 3 és a repóban található fájlok elegendők.

Helyi ellenőrzéshez csomagold ki a ZIP-et, és a `chrome://extensions` oldalon fejlesztői módban töltsd be a kicsomagolt mappát. Ha ugyanazon a böngészőprofilon telepítve van a userscript, a próba idejére kapcsold ki a userscript-kezelőben.

A bővítmény az nCore meglévő Elrendezés menüjében kezelhető. A Chrome saját helyi tárhelyén tárolja a nézetet, a kapcsolókat, a tiltólistát és az IMDb-évszámok gyorsítótárát. A userscriptben korábban mentett beállításokat a Chrome-bővítmény külön tárhelye nem veszi át. A tiltólistában megjelenített évszám lekéréséhez a bővítmény az adott IMDb-azonosítót küldi az IMDb lekérdező végpontjára, hitelesítési adatok nélkül.

A build Firefox ZIP-et is készít. Firefoxban az `about:debugging#/runtime/this-firefox` oldalon az ideiglenes kiegészítő betöltésénél válaszd ki a kicsomagolt `manifest.json` fájlt. A felület a böngésző eszköztárából nyitható meg.

A beállítások és a tiltólista JSON-ba menthetők. A választható szinkronizálás az adott böngésző fiókját használja és a nézetet, valamint a kapcsolókat szinkronizálja. Bekapcsoláskor a korábban szinkronizált értékek elsőbbséget kapnak. A tiltólista átvitelére a JSON-mentés használható.

A GitHub Actions mindkét ZIP-et előállítja és a futás mellékleteként tárolja. Az áruházi beküldéshez külön fejlesztői fiók szükséges.
