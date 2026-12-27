# Az asztali userscript adatkezelése

[English](PRIVACY.en.md) · [Jogi tájékoztató](DISCLAIMER.md)

Utoljára frissítve 2026-12-27. A tájékoztató a `main` ág stabil asztali userscriptjére és a `testing` ág asztali tesztcsatornájára vonatkozik. A [böngészőbővítmény archivált adatkezelési tájékoztatója](docs/archive/BROWSER_EXTENSION_PRIVACY.md) külön fejlesztési ághoz tartozik.

## Mi marad a böngészőben?

A userscript-kezelő tárolja a nyelvet, a nézetet, a migráció jelzőjét, a beállítások kiválasztott lapját, az utoljára látott verziót és a funkciókapcsolókat. Ugyanitt vannak a kézi és automatikus tiltólistaszabályok, a megjelenített címek és az IMDb-azonosítóhoz rendelt gyorsítótárazott megjelenési évek. A szabályok tartalmazhatnak általad megadott kulcsszavakat. A vizsgált gyorsítótárnak nincs automatikus lejárata. Az oldal sessionStorage tárhelyén az elérési út és a lekérdezési paraméterek alapján ideiglenes menü-visszaállítási jelző szerepel, amelyet a script a visszaállításkor töröl.

## Kérések és külső szolgáltatások

| Kiváltó művelet | Cél és adatok |
| --- | --- |
| Kapcsolódó kiadások | Az azonos originre küldött nCore GET kérésben a számozott IMDb-azonosító és az nCore torrentazonosító szerepel. A meglévő nCore-munkamenetet a böngésző kezeli. A script nem olvassa ki és nem csatolja kézzel a munkamenetsütit. A natív műveletekre és navigációra az nCore saját ellenőrzései érvényesek. |
| Hiányzó évszám a tiltólistában | A `v3.sg.media-imdb.com` IMDb-végpont megkapja az ellenőrzött IMDb-címazonosítót. A kérés a kezelő anonim beállítását használja öt másodperces időkorláttal. A script gyorsítótárazza az ellenőrzött évszámot. A kéréshez nem ad tiltólistakulcsszót, címet vagy nCore-fiókmezőt. |
| Borítók és kategóriaikonok | A böngésző a `nc-img.burst.sh` engedélyezett borító-URL-jeit és az nCore hosztjain lévő témaikonokat tölti be. A script által létrehozott képek no-referrer beállítást kapnak. A borító elérési útja azonosíthatja a megtekintett tartalmat. |
| Betűtípus és témagrafika | A CSS a Creepster betűtípust és egyes karácsonyi grafikákat a GitHub Raw szolgáltatásból, a használt natív témagrafikákat a `static.ncore.pro` hosztról tölti be. E CSS-kérések hitelesítési adatainak és hivatkozó fejlécének kezelését a böngésző és az oldal szabályai határozzák meg. |
| Telepítés, függőségek és frissítés | A kezelő a GitHub Raw szolgáltatásból tölti le a userscriptet és ellenőrzi a csatorna frissítési URL-jét, saját beállításai alapján. A rögzített jQuery 4.0.0 a cdnjs szolgáltatásból érkezik. A metaadatok SHA-256 integritásellenőrzési értéket tartalmaznak. Az ellenőrzés a kezelőtől függ. |
| Opcionális támogatás és külső linkek | Felhasználói művelet no-referrer beállítású Ko-fi keretet nyithat meg, vagy közvetlenül a Ko-fi oldalra vezethet. A repository és a változásnapló linkje a GitHubra visz. Az opcionális Közvetlen linkek funkció a meglévő átirányításokat no-referrer beállítású HTTP(S) célhivatkozásokra írja át. Kattintáskor a céloldal saját szabályai érvényesek. |

Külső kérések során olyan szokásos hálózati információk válhatnak láthatóvá, mint az IP-cím. A vizsgált asztali forrásban nincs projekt által működtetett telemetriagyűjtő vagy a script használatára nCore-jelszót kiolvasó kód. A script a megadott oldalak tartalmát feldolgozza. A kérések fejléceit, sütijeit, átirányításait és a külső szolgáltatások megőrzési gyakorlatát nem ellenőriztük bejelentkezett böngészőmunkamenetben. Az anonim kérés vagy a no-referrer beállítás nem zárja ki minden azonosításra alkalmas adat átadását.

## Felhasználói beállítások

A MAKEUP menüben szerkesztheted és törölheted a tiltólistaszabályokat, valamint módosíthatod a funkciókapcsolókat. A frissítési értesítés kapcsolója az oldalon megjelenő jelzést vezérli. A script engedélyezését és az automatikus frissítést a userscript-kezelő szabályozza. A tárolt scriptadatok törléséhez használd a kezelő tárolási beállításait, vagy nézd meg, hogyan kezeli az eltávolítást. A szinkronizálás és a törlés a kezelőtől függ. Az nCore lap sessionStorage tárhelye a böngésző eszközeivel üríthető. A helyi adatok törlése a külső szolgáltatóknál tárolt adatokat nem törli.

Adatkezelési kérdést a [GitHub Issues](https://github.com/hajosattila/ncore-makeup-extra/issues) felületén jelezhetsz. Érzékeny ügyben rövid, érzékeny adatot nem tartalmazó üzenetben kérj privát kapcsolattartási csatornát. A részleteket a csatorna egyeztetése után oszd meg. Sérülékenység esetén kövesd a [biztonsági tájékoztatót](SECURITY.md).
