> [!IMPORTANT]
> A `theme/default` tesztágon jelenleg ezeket a témákat próbálhatod ki: **nDefault**, **nCold** és **nSpring**. Próba előtt kapcsold ki a kiadott scriptet és az esetleg aktív másik tesztverziót.
>
> [Tesztverzió telepítése](https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/theme/default/makeup.user.js) · [Fejlesztés támogatása · Ko-fi](https://ko-fi.com/archttila)

## Biztonság és adatvédelem

- **Függőség.** A userscript a jQuery 4.0.0 rögzített verzióját használja, a saját példánya után visszaállítja az nCore eredeti jQuery-globálisait. A Tampermonkey számára megadott SHA-256 hash-t a CDN és a jQuery hivatalos fájljának egyező bájtjaiból számoltuk. A vizsgált Violentmonkey-forrás a `@require` hash-t nem ellenőrzi, ott a rögzített HTTPS URL a függőség forrása. [Tampermonkey integritás-ellenőrzés](https://www.tampermonkey.net/documentation.php?q=sri) · [Violentmonkey függőségletöltés](https://github.com/violentmonkey/violentmonkey/blob/v2.50.0/src/background/utils/storage-fetch.js)
- **Képek és HTML.** A Makeup által létrehozott borítók és kategóriaikonok csak az ellenőrzött nCore-képútvonalakról, HTTPS-en és `no-referrer` beállítással töltődnek be. Más képforrás esetén az adott kép kimaradhat. A „További kiadások” ugyanazon az nCore-originen kér adatot. A válasz leválasztott HTML-sablonba kerül, a megjelenítéshez a script szöveget és ellenőrzött adatokat emel ki belőle.
- **Külső kérések.** Az IMDb-évszám lekéréséhez a script csak ellenőrzött IMDb-címazonosítót küld anonim kérésben, öt másodperces időkorláttal és helyi gyorsítótárazással. A Ko-fi keret felhasználói aktiválásra, `no-referrer` beállítással nyílik meg. A fizetési űrlap kompatibilitása érdekében nem kapott új sandbox-korlátozást. A GitHub szolgálja ki a frissítéseket és néhány statikus témaképet, illetve betűkészletet. A script ezekhez nem csatol fiókadatokat, és nem gyűjt telemetriát.
- **Jogosultságok.** A script a felsorolt nCore-oldalak felső szintű dokumentumában fut. A userscript-kezelő tárolási hozzáférése a beállításokhoz, tiltólistához és IMDb-gyorsítótárhoz kell. A privilegizált külső kéréshez engedélyezett egyetlen host az IMDb évszám-végpontja.
