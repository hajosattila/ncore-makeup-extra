# nCore Makeup Extra Chrome-bővítmény

A Manifest V3 csomag elkészítéséhez futtasd a repó gyökeréből a `python3 extension/build.py` parancsot. A verziózott ZIP az `extension/dist/` könyvtárba kerül. A buildhez Python 3 és a repóban található fájlok elegendők.

Helyi ellenőrzéshez csomagold ki a ZIP-et, és a `chrome://extensions` oldalon fejlesztői módban töltsd be a kicsomagolt mappát. Ha ugyanazon a böngészőprofilon telepítve van a userscript, a próba idejére kapcsold ki a userscript-kezelőben.

A bővítmény az nCore meglévő Elrendezés menüjében kezelhető. A Chrome saját helyi tárhelyén tárolja a nézetet, a kapcsolókat, a tiltólistát és az IMDb-évszámok gyorsítótárát. A userscriptben korábban mentett beállításokat a Chrome-bővítmény külön tárhelye nem veszi át. A tiltólistában megjelenített évszám lekéréséhez a bővítmény az adott IMDb-azonosítót küldi az IMDb lekérdező végpontjára, hitelesítési adatok nélkül.
