# nCore Makeup Extra – Változásnapló

[Teljes Git-előzmény](https://github.com/hajosattila/ncore-makeup-extra/commits/main/)

## 0.7.99 – IMDb-sáv a csoportosított borítónézetben

### Hibajavítás

- A hosszú IMDb-címek hamarabb rövidülnek, így több hely marad az értékelésnek és a műveletgomboknak.

## 0.7.98 – Újévi köszöntő

### Finomítás

- Magyar és angol újévi köszöntő a bejelentkezett felhasználóknak, 2026. december 31-től 2027. január 4. 00:00-ig, helyi idő szerint. A köszöntő tárolási profilonként egyszer jelenik meg.

## 0.7.97 – Sportfilter és megbízhatóbb IMDb-évszámok

### Finomítás

- A sportfilter a Supercars kiadásokat is felismeri.
- A desktop felhasználói dokumentáció magyar és angol jogi, adatkezelési, biztonsági és fejlesztési tájékoztatókkal bővült. Az önálló userscript tartalmazza a teljes örökölt MIT-licencszöveget.

### Hibajavítás

- Ha egy gyorsítótárazott IMDb-évszám nem olvasható, a tiltólista megnyitható marad, és a script megpróbálja lekérni az évszámot.

## 0.7.96 – Megbízhatóbb mentés és betöltés

### Hibajavítás

- Mentési hiba esetén a kapcsolók visszaállnak az utolsó alkalmazott állapotukra. Ha a tiltólista csak részben menthető, a script jelzi a hibát, és megőrzi a piszkozatot.
- Az IMDb-évszámok lekérése egy hibás válasz után is folytatódik.
- A tartós beállítás- és tiltólistamódosításokhoz a felhasználónak kell aktiválnia a megfelelő vezérlőt.
- Ha a további kiadások betöltése hibát jelez vagy túllépi az időkorlátot, újra lehet próbálni.
- A témafelismerés és a streaminglapozó átugorja a hibás hivatkozásokat.
- A Közvetlen linkek beállítás csak érvényes HTTP- vagy HTTPS-célcímre írja át a hivatkozást.
- Az automatikus IMDb-tiltások több soros cím esetén is egyetlen szabályként mentődnek.

## 0.7.95 – Megbízhatóbb beállítások és érthetőbb súgók

### Finomítás

- A képernyőolvasók felolvassák mind a nyolc kapcsoló súgóját. Pontosabb lett a Közvetlen linkek és a streaminggombok magyarázata.
- A további torrentkiadások betöltési üzenetei egységesek. A „Release group” szűrő neve mindkét nyelven azonos.

### Hibajavítás

- A tiltólista módosításai a legutóbb beolvasott mentett szabályokra épülnek. Ha kézi szerkesztés közben másik lapon változik a lista, a script jelzi az ütközést és megőrzi a piszkozatot.
- A kapcsolók és a frissítési értesítő érvénytelen mentett értéknél alapértéket használnak. A hibás formátumú tiltólista-adat megmarad, és a script figyelmeztet, ha emiatt nem menthető módosítás.

## 0.7.94 – Célzott listafrissítés és tiltólista-javítás

### Finomítás

- A kiadásszűrő módosításakor, a csoport nyitásakor vagy zárásakor és további kiadások betöltésekor csak az érintett csoport szűrési feltételei futnak újra. A sorszínezés és az összesítés továbbra is az egész listára érvényes.
- A technikai címkék csak a kiadásszűrővel rendelkező csoportokhoz készülnek el. A szűrés és a tiltólista újrahasználja a normalizált kiadásnevet.
- Az IMDb-csoportokat a tiltólista indexből keresi ki. Egy évszám beérkezésekor csak az érintett sor frissül.
- A script kihagyja a változatlan beállításfül újbóli mentését és a saját címátírása által kiváltott ismételt bejárást a torrent részletoldalán.

### Hibajavítás

- Az újonnan elrejtett, IMDb-azonosító nélküli kiadások megjelennek a vizuális tiltólistában, és onnan visszaállíthatók. Ha csak kézi szabályok vannak mentve, a panel ezt jelzi.

## 0.7.93 – Egyszerűbb MAKEUP vezérlők

### Finomítás

- Az Elrendezés címsorába került HU / EN gomb egy kattintással vált nyelvet. Az első használatkor továbbra is a böngésző nyelve számít, a kézi választást megjegyzi a script.
- Mind a nyolc kapcsolható beállítás magyar és angol súgószöveget kapott.
- A Közvetlen linkek beállítás a none.st átirányításokat közvetlen HTTP(S) hivatkozásra cseréli. Alapértelmezetten ki van kapcsolva.
- Megújult a MAKEUP gomb a BruteCore, nDefault, nCold és nSpring témában. A BruteCore grafitszürke felületet és türkizzöld kontúrt kapott.
- A Ko-fi csésze rajza középre került. Keretén nyitott menünél négy másodperces, témaszínű fénycsóva fut körbe. A csökkentett mozgás beállítása kikapcsolja az animációt.

## 0.7.92 – Greasy Fork angol lokalizáció

### Hibajavítás

- A userscript metadata fejlécében az angol név és leírás szinkronizálása javítja a Greasy Fork angol nyelvű megjelenítését.

## 0.7.91 – A streamingmenü nyitva marad

### Finomítás

- Szolgáltató választásakor a MAKEUP menü nyitva marad, az azonos lapon megnyíló találatoknál pedig újra megjelenik. Külső kattintással, az oldal görgetésével, az Escape billentyűvel vagy a MAKEUP gombbal bezárható.

## 0.7.90 – Mobilnézet támogatása

### Finomítás

- A Ko-fi kártya címsora és alcíme a mobilnézet fejlesztésének támogatását kéri.

## 0.7.89 – Magyar és angol felület

### Új funkció

- A MAKEUP Felület fülén az Auto, HU és EN vezérlővel választható ki a nyelv. Automatikus módban a böngésző nyelve alapján jelenik meg a magyar vagy az angol felület.
- A magyar változásnapló teljes marad. Az angol változásnapló ettől a kiadástól érhető el angolul.

## 0.7.88 – Karácsonyi MAKEUP gomb

### Finomítás

- Az xMaS téma új karácsonyi MAKEUP gombot kapott, finom arany ragyogással és enyhe nagyítással rámutatáskor.

## 0.7.87 – Rövidebb lista a borító mellett

### Finomítás

- Borítós nézetben az összecsukott csoportban legfeljebb négy kiadás látszik. A többi a További kiadások gombbal nyitható meg.

## 0.7.86 – Bővített sportszűrő

### Finomítás

- A sportszűrő felismeri a Formula 1–3, az FA Cup, a FIFA World Cup, a kerékpáros közvetítések és a megadott NASCAR-sorozatok címváltozatait.

## 0.7.85 – Kategóriák a változásnaplóban

### Hibajavítás

- A frissítési értesítőben és a teljes változásnaplóban az azonos kategóriájú tételek kiadásonként egy közös cím alatt jelennek meg. A korábbi kiadásokra is érvényes.

## 0.7.84 – Elrendezésválasztó és beállításfeliratok

### Finomítás

- A két elrendezés közös keretet kapott, az aktív nézetet háttérkiemelés és alsó jelölés mutatja.
- Az előnézeti ábrák 8%-kal kisebbek.
- A Tartalom fül új neve Szűrés, a beállítások rövidebb feliratokat kaptak.

## 0.7.82 – Kompakt streaminggombok

### Finomítás

- A streaminggombok egysoros, nagybetűs feliratokat és alacsonyabb, kompakt elrendezést kaptak. A keresés és a rangsorolás változatlan.

## 0.7.81 – Belső sportszűrő

### Finomítás

- A sportszűrő helyben, tíz teljes kulcsszó alapján szűr, a keresőmezők és a személyes tiltólista módosítása nélkül.
- A kapcsoló az aktuális találatokon oldalfrissítés nélkül működik, a további kiadásokra is vonatkozik.
- A korábbi automatikus inverz sportcímke a megjelölt keresési URL-ekről eltávolításra kerül.

## 0.7.80 – Füles beállítások és sportszűrő

### Új funkció

- Kompakt Tartalom és Felület fülek, a kiválasztott fül megjegyzésével.
- Opcionális sportszűrés az nCore natív inverz sportcímkéjével. Az egyéni címkekeresés elsőbbséget élvez.

## 0.7.79 – Lábléc finomítása

### Finomítás

- Nagyobb térköz az nmE logó és a projektnév között, a logó teljes befoglaló méretéhez igazított SVG.
- Kissé alacsonyabb Ko-fi kártya, változatlan támogatási ablakkal.

## 0.7.78 – Streamingválogatás és megújult arculat

### Új funkció

- „Mit nézzek ma?” – öt streamingplatform, egykattintásos, frissességgel súlyozott találati rangsor.
- Verziófrissítési értesítő és helyben, offline megnyitható teljes változásnapló.

### Finomítás

- Új témakövető nmE logó és kompakt Ko-fi támogatási kártya, változatlan támogatási ablakkal.

### Hibajavítás

- Az értesítő teljes felülete fokozatosan elhalványul, az alsó időjelző megszűnt.
- Rámutatáskor visszaáll a teljes láthatóság, távozáskor újraindul az időzítés.

## 0.7.77 – Új nmE arculat

### Finomítás

- Az új, témakövető nmE vektoros logó váltja a korábbi emblémát a Makeup menü láblécében.
- A Ko-fi támogatási kártya új csészeikont és kompakt, szívecskés Támogatás jelölést kapott. A támogatási ablak működése változatlan.

## 0.7.76 – Fokozatosan halványuló értesítő

### Hibajavítás

- Az értesítő teljes ablaka az időjelzővel párhuzamosan halványul el, nem csak a visszaszámlálás végén.
- Rámutatáskor az ablak visszanyeri teljes láthatóságát, távozáskor újraindul a visszaszámlálás.

## 0.7.75 – Visszaállítható frissítési értesítő

### Finomítás

- Az egérrel vagy billentyűzettel elért értesítő elhalványulás közben is visszanyeri teljes láthatóságát.
- A visszaszámlálás az értesítő elhagyása után újraindul; a kézzel visszakapcsolt értesítés is automatikusan eltűnik.
- A teljes változásnapló továbbra is időkorlát nélkül olvasható.

## 0.7.74 – Frissítési értesítő újranyitása

### Finomítás

- A frissítési értesítések visszakapcsolásakor az aktuális újdonságok azonnal megjelennek, automatikus eltűnés nélkül.
- Kikapcsoláskor a megnyitott értesítő bezárul. A kapcsoló nem igényel oldalfrissítést.

## 0.7.73 – Frissítési értesítő

### Új funkció

- Témakövető, automatikusan elhalványuló értesítő a Makeup menü alatt.
- A teljes változásnapló helyben, offline is megnyitható.

### Finomítás

- A streamingválogatás 7, 14 vagy 30 napos időablakot részesít előnyben a betöltött találatok alapján.

## 0.7.72 – Streaming rangsorolás

- Frissességgel súlyozott népszerűségi rangsor a streamingtalálatokhoz.

## 0.7.71 – Streaming beállítás

- A „Mit nézzek ma?” szekció alapértelmezetten aktív, külön kapcsolóval kikapcsolható.

## 0.7.70 – Streaming rendezés

- Aktuális letöltési aktivitás szerinti rendezés.

## 0.7.69 – Streaming gyorsgombok

- Öt streamingplatform gyorselérése a Makeup menüben.

## 0.7.68 – Nem támogatott témák

- Nem támogatott témán a Makeup kezelőfelülete és az Eredeti nézet gomb sem jelenik meg.

## 0.7.67 – Egységes Makeup arculat

- A MAKEUP gomb és a menü lábléce frissült. A teljes projektnév mellett a témaszínű nM+ embléma, alatta a verzió és a szerző neve jelenik meg.

## 0.7.66 – Egységes ikonkiemelés

- A változásnapló és a GitHub ikonja azonos méretű, középre igazított hoverhátteret kapott.

## 0.7.65 – Kompakt Makeup menü és tiltólista a Széles listában

- A Borítós nézet és a Széles lista témához igazodó kártyaként választható a kompaktabb Makeup menüben.
- Nézetváltás után az aktív kártyán egyetlen kijelölőkeret látszik. A korábban mentett Eredeti nézet Borítós nézetre vált, a többi beállítás megmarad.
- A változásnapló ikonja 5 px-szel közelebb került a GitHub ikonhoz.
- Széles listában a Tiltólista a Böngésző fejlécéből nyitható meg. A Feltöltő cellában lévő szem ikon külön sor nélkül rejti el a tartalmat.
- IMDb-azonosító nélkül az elrejtés a teljes release-nevet használja kézi szabályként.

## 0.7.60 – Kereső és torrentlista

- A Kereső & Lapozó lenyitott alkategóriái középre igazodnak Borítós nézetben és Széles listában.
- A Default témacsaládban javult a hosszú torrentnevek sortörése és a rövid találati oldalak magassága.
- A tiltólista Borítós nézetben aktív. Széles listára váltva a mentett szabályok és a beállítás megmaradnak.

## 0.7.56 – Biztonsági és adatvédelmi szigorítás

- Támogatott jQuery-verzió, ellenőrzött függőséghash és elkülönített jQuery-példány.
- Engedélyezett képforrások, referrer nélküli képbetöltés és a további kiadások HTML-válaszának elkülönített feldolgozása.
- Szűkebb futtatási jogosultságok és felhasználói aktiváláshoz kötött Ko-fi beágyazás.

## 0.7.55 – Elrendezésválasztás a Makeup menüben

- Az Elrendezés menü előnézetei jelzik, hogy a választás a torrentlistára és az aloldalakra is vonatkozik. Eredeti nézetben az nCore natív elrendezése jelenik meg, a Makeup menü és a reklámelrejtés továbbra is elérhető.
- Rámutatáskor és billentyűzetes fókusznál a menü előre jelzi a választott elrendezésben elérhető funkciókat. Az inaktív beállítások megőrzik a korábbi állapotukat.
- A kiadásszűrők és a borító nélküli találatok elrejtése Borítós nézetben, a tiltólista Borítós nézetben és Széles listában érhető el.

## 0.7.49 – Szélesebb aloldalak Brutecore témán

- A Könyvjelzők, a Napló, az Üzenetek, a Wiki, a Barátok és a Hit and Run Brutecore témán is a széles elrendezéshez igazodik.
- A Barátok kártyáin az adatok az avatar mellett maradnak, a művelet gombja a kártya jobb széléhez igazodik.
- A feltöltött torrentek típusikonjai a saját sorukban maradnak a profilon.

## 0.7.47 – Szélesebb aloldalak Spookye témán

- A Könyvjelzők, a Napló, az Üzenetek, a Wiki, a Barátok és a Hit and Run Spookye témán is a széles elrendezéshez igazodik.
- A Hit and Run megőrzi a téma fejlécét és sorstílusát. A fejléc és az adatsorok szélei igazodnak, a teljes torrentnevek külön adatlaplekérés nélkül jelennek meg.
- A feltöltött torrentek listájában a letöltések, a seedelők és a letöltők számai a megfelelő oszlopba kerülnek.

## 0.7.44 – Hit and Run fejlécszélek

- A fejléc két széle az adatsorok keretéhez igazodik.

## 0.7.43 – A Hit and Run fejléc igazítása

- A natív fejléc és az adatsorok azonos oszlopszélességet használnak, a plusz helyet a névoszlop kapja.

## 0.7.42 – Natív Hit and Run sorok

- A széles H&R lista az nCore eredeti sorstílusát használja. A teljes torrentnév a natív hivatkozásból jelenik meg, további adatlapkérés nélkül.

## 0.7.41 – Hit and Run megjelenés

- A Hit and Run széles táblázata ismét a téma váltakozó sorháttérszíneit használja, a fejléc háttere kitölti az oszlopokat.

## 0.7.40 – Teljes nevek a Hit and Run listában

- A Hit and Run táblázat fejlécének háttere egybefüggő, a sorokból eltűntek a függőleges elválasztók.
- Ha a lista csak rövidített nevet ad meg, a Makeup az adott torrent adatlapjáról tölti be a teljes nevet, és a munkamenetben megjegyzi.

## 0.7.39 – Hit and Run fejléc és torrentnevek

- A Hit and Run fejléc háttere kitölti az oszlopokat, a torrentnevek balra igazodnak. A teljes név megjelenik, ha elérhető az oldal metaadataiban.

## 0.7.38 – Stabil Hit and Run sorok

- A Hit and Run sorai egérmozgás közben is megtartják a szélességüket. Az oszlopfejlécek az értékek fölé igazodnak, a hosszú torrentnevek törhetők.

## 0.7.37 – Hit and Run

- A Default témacsaládban a Hit and Run táblázata igazodik a széles kerethez. A fejléc és az adatsorok közös oszlopkiosztást használnak.

## 0.7.36 – Szélesebb aloldalak

- A Makeup a Könyvjelzők, az Üzenetek és a Napló oldalán is betöltődik.
- Default témán az aloldalak szélesebb kerethez igazodnak. A Könyvjelzők és a Hit and Run listájában több hely jut a torrentneveknek, a profilon pedig igazodnak az aktív és a feltöltött torrentek oszlopai.

## 0.7.33 – Témához igazított tiltólista

- A „Tartalom elrejtése” lenyíló panelje a kiadásszűrő opcióival közös, témához igazított színpalettát használ.

## 0.7.32 – Megköszönték lista

- Köszönés után a meglévő „Megköszönték” lista frissül. A nevek ismét egyetlen lenyílóból érhetők el.

## 0.7.31 – Tiltólista és támogatási kártya

- Default témában a lenyitott tiltólista a kiadásszűrő legördülőjéhez igazított szürke hátteret és keretet kapott.
- A Ko-fi kártya alcíme „Mobilnézet támogatása”. A Changelog és GitHub ikon közelebb került egymáshoz.

## 0.7.26 – Kompaktabb Makeup menü

- Egérrel kompaktabb lett a három nézetgomb, érintőkijelzőn megmaradtak a nagyobb célfelületek.
- Nézetváltás után a Makeup menü nyitva jelenik meg, a fókusz a kiválasztott nézetre kerül.
- Az előnézetek egységes, sötétebb hátteret kaptak. A listás minták méretjelölése közelebb került a táblázathoz.

## 0.7.21 – Projektlábléc és listás előnézetek

- A Makeup menü láblécében a projektnév mellett látszik a telepített verzió. A változásnapló és a GitHub külön ikonról érhető el.
- A témához illeszkedő „Meghívsz egy kávéra?” kártya az oldalon belüli Ko-fi ablakot nyitja meg.
- A Széles lista és az Eredeti nézet előnézete ugyanazokat a mintaneveket mutatja. Az Eredeti nézet középre igazított, keskenyebb táblázatában a nevek rövidülnek. A Széles listában két név egy sorban kifér, a leghosszabb a következő sorban folytatódik.
- A névoszlop alatti jelölés mutatja a szélességkülönbséget. A háttér és a kiemelések az aktív témához igazodnak.

## 0.7.12–0.7.15 – Menü és előnézetek

- A menü újratöltés után is nyitva jelenik meg, ha egy beállítást módosítasz. A fókusz visszakerül az átállított kapcsolóra.
- Egyértelműbbek lettek a kiadásszűrők és a tiltólista kapcsolói. A reklámelrejtés a beállítások végére került.
- A listás előnézetek a Név, Feltöltve, Méret sorrendet követik. A mintanevek megmutatják az Eredeti nézet rövidítését és a Széles lista sortörését is.
- A Ko-fi űrlap az oldalon belüli ablakban nyílik meg, a Ko-fi oldal pedig külön lapon is elérhető innen.

## 0.7.0–0.7.1 – Új Makeup menü

- A Borítós, a Széles lista és az Eredeti nézet saját előnézetet kapott. Az előnézet egérrel és billentyűzettel is megjeleníthető.
- Egy csoport alapból legfeljebb öt kiadást mutat. A kiadásszűrők az összecsukott kiadások között is keresnek.
- A feltételezett teljes lemezről szóló jelzés aktív kiadásszűréskor látható.
- Brutecore témában a hosszú nevek jobban kihasználják a névoszlopot, és a hover-jelölés helyben marad. Az „Új” ikon a kérdőjel vagy a pipa előtt jelenik meg.
- Ko-fi támogatás a Makeup menüből és a GitHub projektoldalról.

## 0.6.171-ig – Főbb korábbi változások

- IMDb-alapú borítós csoportosítás, önálló Széles lista és visszaváltható Eredeti nézet.
- Kombinálható kiadásszűrők, többek között évad, epizód, felbontás, forrás, kiadástípus, dinamika és release szerint.
- Kereshető tiltólista mentett IMDb-azonosítókkal és kulcsszavakkal. A borító nélküli találatok és az ismert reklámok külön kapcsolóval rejthetők el.
- Spookye és xMaS tématámogatás, témafüggő fejléc- és láblécjavítások, valamint egységesebb feltöltési űrlap.
