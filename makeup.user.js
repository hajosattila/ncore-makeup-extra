// ==UserScript==
// @name         nCore Makeup Extra (testing)
// @name:en      nCore Makeup Extra (testing)
// @namespace    https://github.com/hajosattila/ncore-makeup-extra
// @version      0.7.99.1
// @description  A wider nCore layout with IMDb-based torrent grouping and release filters.
// @description:en A wider nCore layout with IMDb-based torrent grouping and release filters.
// @description:hu Userscript az nCore-hoz szélesebb felülettel, IMDb-alapú torrentcsoportosítással és kiadásszűrőkkel.
// @author       Archttila
// @license      MIT
// @match        https://ncore.pro/torrents.php*
// @match        https://ncore.pro/
// @match        https://ncore.pro/index.php*
// @match        https://ncore.pro/upload.php*
// @match        https://ncore.pro/requests.php*
// @match        https://ncore.pro/recommended.php*
// @match        https://ncore.pro/forum.php*
// @match        https://ncore.pro/wiki.php*
// @match        https://ncore.pro/users.php*
// @match        https://ncore.pro/helpdesk.php*
// @match        https://ncore.pro/profile.php*
// @match        https://ncore.pro/hitnrun.php*
// @match        https://ncore.pro/inbox.php*
// @match        https://ncore.pro/bookmarks.php*
// @match        https://ncore.pro/log.php*
// @downloadURL  https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/testing/makeup.user.js
// @updateURL    https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/testing/makeup.user.js
// @require      https://cdnjs.cloudflare.com/ajax/libs/jquery/4.0.0/jquery.min.js#sha256=OaVG6prZf4v69dPg6PhVattBXkcOWQB62pdZ3ORyrao=
// @grant        GM_info
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      v3.sg.media-imdb.com
// @noframes
// ==/UserScript==

/*
MIT License

Copyright (c) 2020 Victoare

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

(function () {
  'use strict';

  if (document.getElementById('makeup-options-panel')) return;

  // Keep the userscript dependency separate from nCore's page-level jQuery.
  const $ = jQuery.noConflict(true);

  if (!document.getElementById('main_all')) return;

  function parseUrl(value, base) {
    try {
      return new URL(value, base);
    } catch {
      return undefined;
    }
  }

  const theme = [...document.querySelectorAll('link[rel~="stylesheet"][href]')]
    .map(({ href }) => parseUrl(href)?.pathname.match(/^\/styles\/(default|brutecore|ncold|nspring|spooky|xmas)\//i)?.[1]?.toLowerCase())
    .find(Boolean);
  if (!theme) return;

  const isSpooky = theme === 'spooky';
  const params = new URLSearchParams(location.search);
  const isTorrents = location.pathname === '/torrents.php';
  const isDetails = isTorrents && params.get('action') === 'details';
  const isForum = location.pathname === '/forum.php';
  const isRequests = location.pathname === '/requests.php';
  const utilityPages = ['/wiki.php', '/inbox.php', '/bookmarks.php', '/log.php', '/hitnrun.php', '/profile.php'];
  const spookySitePages = ['/', '/index.php', '/upload.php', '/recommended.php', '/helpdesk.php', '/users.php', ...utilityPages];
  if (isSpooky && !isTorrents && !isForum && !isRequests && !spookySitePages.includes(location.pathname)) return;

  // BEGIN GENERATED LOCALES
  const translations = {"en":{"blocklist.conflict":"The blocklist changed while you were editing. Your draft is still here. Compare it with the saved rules and merge the changes you want before saving again.","blocklist.currentRules":"Currently saved rules","blocklist.empty":"The blocklist is empty.","blocklist.heading":"Blocklist","blocklist.hide":"Hide title","blocklist.invalidStorage":"Stored blocklist data has an invalid format. Blocklist edits are paused and the original data is preserved.","blocklist.keepDraft":"Keep draft and continue editing","blocklist.manualOnly":"Only manual blocklist rules are saved.","blocklist.manualRules":"Manual rules","blocklist.noResults":"No matching blocklist entries.","blocklist.open":"Blocklist ▾","blocklist.partialWrite":"The blocklist was only partially saved. Check it before retrying.","blocklist.readError":"Could not read the blocklist. Editing is paused until it can be read.","blocklist.restore":"Restore","blocklist.ruleHint":"One keyword or IMDb ID per line","blocklist.save":"Save","blocklist.search":"Search the blocklist","blocklist.searchPlaceholder":"Title, year or IMDb ID","blocklist.unknownTitle":"Unknown title","blocklist.writeError":"Could not save the blocklist.","changelog.back":"Back to what’s new","changelog.change":"Change","changelog.changes":"Changes","changelog.feature":"New feature","changelog.fix":"Bug fix","changelog.full":"Full changelog","changelog.heading":"Changelog","changelog.improvement":"Improvement","changelog.notice":"Makeup changelog","changelog.whatsNew":"What’s new","common.close":"Close","details.thanks":"Thanks ({count})","layout.covers":"Cover view","layout.heading":"Layout","layout.wideList":"Wide list","list.cover":"Cover","list.filteredEmpty":"The filters hide all results on this page.","releases.any":"Any","releases.discHint":"Likely a full disc based on the release name.","releases.dynamicRange":"Range","releases.edition":"Edition","releases.episode":"Episode","releases.filters":"Filters","releases.fullDisc":"Full disc","releases.fullSeason":"Full season","releases.loadError":"Couldn’t load more releases. Try again.","releases.loaded":{"one":"{count} new release loaded.","other":"{count} new releases loaded."},"releases.loading":"Loading…","releases.matchCount":{"one":"{matched} / {count} release","other":"{matched} / {count} releases"},"releases.noneAdded":"No new releases.","releases.reset":"Reset","releases.resolution":"Resolution","releases.season":"Season","releases.showLess":"Hide extra releases","releases.showMore":"More releases","releases.source":"Source","releases.team":"Release group","season.newYear.dismiss":"Thank you!","season.newYear.future":"In 2027, we'll continue with new features and further refinements.","season.newYear.signature":"— Archttila","season.newYear.thanks":"Thank you for using nCore Makeup Extra throughout 2026!","season.newYear.title":"Happy New Year!","settings.blocklist":"Enable blocklist","settings.blocklistHint":"Hide content matching the blocklist.","settings.categories":"Settings categories","settings.directLinks":"Direct links","settings.directLinksHint":"Opens the destination directly instead of redirecting.","settings.filtersTab":"Filters","settings.heading":"Settings","settings.hideAds":"Hide ads and promotions","settings.hideAdsHint":"Hide advertisements and promotions on the site.","settings.hideCoverless":"Only show results with covers","settings.hideCoverlessHint":"Hide results without cover images.","settings.hideSports":"Hide sports","settings.hideSportsHint":"Filters locally using sports keywords in release names.","settings.info":"About {label}","settings.interfaceTab":"Interface","settings.languageEn":"English","settings.languageHu":"Hungarian","settings.languageSwitch":"Switch language to {language}","settings.readError":"Could not read some Makeup settings. Defaults are in use.","settings.releaseFilters":"Enable release filters","settings.releaseFiltersHint":"Filter releases by technical attributes.","settings.unavailable":"Unavailable in this view. Your setting is saved.","settings.updateNotices":"Update notifications","settings.updateNoticesHint":"Show notifications about new script versions.","settings.watchDiscovery":"Show streaming shortcuts","settings.watchDiscoveryHint":"The buttons open provider-specific nCore searches and rank newer, more active releases higher.","settings.writeError":"Could not save the Makeup setting.","support.action":"Support","support.form":"Ko-fi support form","support.heading":"Support development","support.invitation":"Want a mobile view?","support.mobile":"Support its development!","support.openKofi":"Open on Ko-fi","watch.heading":"What to watch?"},"hu":{"blocklist.conflict":"A tiltólista szerkesztés közben megváltozott. A piszkozatod megmaradt. Vesd össze a közben mentett szabályokkal, és egyesítsd a kívánt változtatásokat, mielőtt újra mented.","blocklist.currentRules":"Közben mentett szabályok","blocklist.empty":"Üres a tiltólista.","blocklist.heading":"Tiltólista","blocklist.hide":"Tartalom elrejtése","blocklist.invalidStorage":"A tárolt tiltólista-adat formátuma érvénytelen. A tiltólista módosításai szünetelnek, az eredeti adat megmaradt.","blocklist.keepDraft":"Piszkozat megtartása és szerkesztés folytatása","blocklist.manualOnly":"Csak kézi tiltószabályok vannak mentve.","blocklist.manualRules":"Kézi szabályok","blocklist.noResults":"Nincs találat a tiltólistában.","blocklist.open":"Tiltólista ▾","blocklist.partialWrite":"A tiltólista csak részben mentődött. Újrapróbálkozás előtt ellenőrizd.","blocklist.readError":"Nem sikerült beolvasni a tiltólistát. Addig nem módosítható.","blocklist.restore":"Visszaállítás","blocklist.ruleHint":"Kulcsszó vagy IMDb-azonosító, soronként egy","blocklist.save":"Mentés","blocklist.search":"Keresés a tiltólistában","blocklist.searchPlaceholder":"Cím, év vagy IMDb-azonosító","blocklist.unknownTitle":"Ismeretlen cím","blocklist.writeError":"Nem sikerült menteni a tiltólistát.","changelog.back":"Vissza az újdonságokhoz","changelog.change":"Változás","changelog.changes":"Változások","changelog.feature":"Új funkció","changelog.fix":"Hibajavítás","changelog.full":"Teljes változásnapló","changelog.heading":"Változásnapló","changelog.improvement":"Finomítás","changelog.notice":"Makeup változásnapló","changelog.whatsNew":"Újdonságok","common.close":"Bezárás","details.thanks":"Megköszönték ({count})","layout.covers":"Borítós nézet","layout.heading":"Elrendezés","layout.wideList":"Széles lista","list.cover":"Borító","list.filteredEmpty":"A szűrők az összes itteni találatot elrejtik.","releases.any":"Mindegy","releases.discHint":"Valószínűleg teljes lemez a kiadás neve alapján.","releases.dynamicRange":"Dinamika","releases.edition":"Kiadás","releases.episode":"Epizód","releases.filters":"Szűrők","releases.fullDisc":"Teljes lemez","releases.fullSeason":"Teljes évad","releases.loadError":"Nem sikerült betölteni a további kiadásokat. Próbáld újra.","releases.loaded":{"other":"Új kiadások betöltve: {count}"},"releases.loading":"Betöltés…","releases.matchCount":{"other":"{matched} / {count} kiadás"},"releases.noneAdded":"Nincs új kiadás.","releases.reset":"Alaphelyzet","releases.resolution":"Felbontás","releases.season":"Évad","releases.showLess":"További kiadások elrejtése","releases.showMore":"További kiadások","releases.source":"Forrás","releases.team":"Release group","season.newYear.dismiss":"Köszönöm!","season.newYear.future":"2027-ben új fejlesztésekkel és további finomításokkal folytatjuk.","season.newYear.signature":"— Archttila","season.newYear.thanks":"Köszönöm, hogy 2026-ban is az nCore Makeup Extrát használtátok!","season.newYear.title":"Boldog új évet kívánok!","settings.blocklist":"Tiltólista alkalmazása","settings.blocklistHint":"A tiltólistán szereplő tartalmak elrejtése.","settings.categories":"Beállítási kategóriák","settings.directLinks":"Közvetlen linkek","settings.directLinksHint":"Átirányítás helyett közvetlenül a céloldalt nyitja meg.","settings.filtersTab":"Szűrés","settings.heading":"Beállítások","settings.hideAds":"Hirdetések és felhívások elrejtése","settings.hideAdsHint":"Az oldalon megjelenő hirdetések és felhívások elrejtése.","settings.hideCoverless":"Csak borítós találatok","settings.hideCoverlessHint":"Borító nélküli találatok elrejtése.","settings.hideSports":"Sporttartalmak elrejtése","settings.hideSportsHint":"Helyi szűrés a kiadás nevében található sportkulcsszavak alapján.","settings.info":"Információ – {label}","settings.interfaceTab":"Felület","settings.languageEn":"Angol","settings.languageHu":"Magyar","settings.languageSwitch":"Váltás erre a nyelvre: {language}","settings.readError":"Néhány Makeup-beállítás nem olvasható. Helyettük az alapértékek érvényesek.","settings.releaseFilters":"Kiadásszűrők használata","settings.releaseFiltersHint":"Kiadások szűrése technikai jellemzőik alapján.","settings.unavailable":"Ebben a nézetben nem elérhető. A korábbi beállítás megmarad.","settings.updateNotices":"Frissítési értesítések","settings.updateNoticesHint":"Értesítés a script új verzióiról.","settings.watchDiscovery":"Streaminggombok megjelenítése","settings.watchDiscoveryHint":"A gombok szolgáltatónként nCore-keresést nyitnak, és az újabb, aktívabb kiadásokat előre sorolják.","settings.writeError":"Nem sikerült menteni a Makeup-beállítást.","support.action":"Támogatás","support.form":"Ko-fi támogatási űrlap","support.heading":"Fejlesztés támogatása","support.invitation":"Szeretnél mobilnézetet?","support.mobile":"Támogasd a fejlesztését!","support.openKofi":"Megnyitás a Ko-fi oldalán","watch.heading":"Mit nézzek ma?"}};
  // END GENERATED LOCALES
  const languageKey = 'makeupLanguage';
  const languageModes = ['auto', ...Object.keys(translations)];
  const preferenceWarnings = new Set();
  const savedLanguage = readPreference(languageKey, 'auto');
  const languageMode = languageModes.includes(savedLanguage) ? savedLanguage : 'auto';
  const locale = resolveLocale(languageMode);
  const pluralRules = new Map();

  function resolveLocale(mode) {
    if (mode !== 'auto') return mode;
    const language = navigator.language;
    if (typeof language !== 'string' || !language.trim()) return 'hu';
    try {
      const [tag] = Intl.getCanonicalLocales(language.trim().replaceAll('_', '-'));
      if (!tag) return 'hu';
      if (Object.hasOwn(translations, tag)) return tag;
      const primary = tag.split('-')[0];
      return Object.hasOwn(translations, primary) ? primary : 'en';
    } catch {
      return 'hu';
    }
  }

  function t(key, values) {
    let language = locale;
    if (!Object.hasOwn(translations[language], key)) language = 'hu';
    if (!Object.hasOwn(translations[language], key)) return key;

    let message = translations[language][key];
    if (typeof message !== 'string') {
      if (!pluralRules.has(language)) pluralRules.set(language, new Intl.PluralRules(language));
      message = message[pluralRules.get(language).select(values?.count)] ?? message.other;
    }
    return values ? message.replace(/\{([a-zA-Z][\w]*)\}/g,
      (placeholder, name) => Object.hasOwn(values, name) ? String(values[name]) : placeholder) : message;
  }

  const viewKey = 'torrentBrowserView';
  const migrationKey = 'torrentBrowserViewMigrated';
  const existingInstallation = readPreference(migrationKey, false);
  const savedView = readPreference(viewKey, 'covers');
  const currentView = savedView === 'list' ? 'list' : 'covers';
  if (savedView === 'original') writePreference(viewKey, currentView);
  if (!existingInstallation) writePreference(migrationKey, true);
  const originalView = currentView === 'original';
  const wideList = currentView === 'list';
  function viewCapabilities(view) {
    return {
      releaseFilters: view === 'covers',
      blocklist: view !== 'original',
      watchDiscovery: true,
      hideSports: true,
      updateNotices: true,
      hideCoverless: view === 'covers',
      hideAds: true,
      directLinks: true,
    };
  }
  const capabilities = viewCapabilities(currentView);
  const hideAdsKey = 'hideAdBanners';
  const directLinksKey = 'directLinksEnabled';
  const hideCoverlessKey = 'hideCoverless';
  const blocklistEnabledKey = 'blocklistEnabled';
  const watchDiscoveryKey = 'watchDiscoveryEnabled';
  const updateNoticesKey = 'updateNoticesEnabled';
  const hideSportsKey = 'hideSportsEvents';
  const settingsTabKey = 'makeupSettingsTab';
  const seenVersionKey = 'makeupLastSeenVersion';
  const releaseFiltersKey = 'releaseFiltersEnabled';
  function warnAboutPreferences(key) {
    // Defer localization until initialization resolves the interface language.
    if (preferenceWarnings.has(key)) return;
    preferenceWarnings.add(key);
    requestAnimationFrame(() => {
      preferenceWarnings.delete(key);
      window.alert(t(key));
    });
  }

  function readPreference(key, fallback) {
    try {
      return GM_getValue(key, fallback);
    } catch {
      warnAboutPreferences('settings.readError');
      return fallback;
    }
  }

  function writePreference(key, value) {
    try {
      GM_setValue(key, value);
      return true;
    } catch {
      warnAboutPreferences('settings.writeError');
      return false;
    }
  }

  function readBooleanPreference(key, fallback) {
    const value = readPreference(key, fallback);
    return typeof value === 'boolean' ? value : fallback;
  }

  const savedHideAds = readBooleanPreference(hideAdsKey, false);
  const savedDirectLinks = readBooleanPreference(directLinksKey, false);
  const savedHideCoverless = readBooleanPreference(hideCoverlessKey, false);
  const savedBlocklist = readBooleanPreference(blocklistEnabledKey, true);
  const savedWatchDiscovery = readBooleanPreference(watchDiscoveryKey, true);
  const savedUpdateNotices = readBooleanPreference(updateNoticesKey, true);
  let savedHideSports = readBooleanPreference(hideSportsKey, false);
  let refreshSportsVisibility;
  const sportsKeywords = new Set([
    'futball', 'nba', 'nfl', 'ufc', 'nhl', 'wwe', 'uefa', 'darts', 'motogp', 'kezilabda', 'formula1', 'formula2', 'formula3', 'cycling',
    'supercars',
  ]);
  const sportsPhrases = [
    'formula 1', 'formula 2', 'formula 3', 'fa cup', 'fifa world cup',
    'nascar o reilly series', 'nascar oreilly series', 'nascar cup series', 'nascar truck series',
  ];
  function isSportsTitle(normalizedTitle) {
    const title = ` ${normalizedTitle} `;
    return normalizedTitle.split(' ').some(word => sportsKeywords.has(word)) ||
      sportsPhrases.some(phrase => title.includes(` ${phrase} `));
  }
  // BEGIN GENERATED CHANGELOG
  const embeddedChangelogs = {"hu":"# nCore Makeup Extra – Változásnapló\n\n[Teljes Git-előzmény](https://github.com/hajosattila/ncore-makeup-extra/commits/main/)\n\n## 0.7.99 – IMDb-sáv a csoportosított borítónézetben\n\n### Hibajavítás\n\n- A hosszú IMDb-címek hamarabb rövidülnek, így több hely marad az értékelésnek és a műveletgomboknak.\n\n## 0.7.98 – Újévi köszöntő\n\n### Finomítás\n\n- Magyar és angol újévi köszöntő a bejelentkezett felhasználóknak, 2026. december 31-től 2027. január 4. 00:00-ig, helyi idő szerint. A köszöntő tárolási profilonként egyszer jelenik meg.\n\n## 0.7.97 – Sportfilter és megbízhatóbb IMDb-évszámok\n\n### Finomítás\n\n- A sportfilter a Supercars kiadásokat is felismeri.\n- A desktop felhasználói dokumentáció magyar és angol jogi, adatkezelési, biztonsági és fejlesztési tájékoztatókkal bővült. Az önálló userscript tartalmazza a teljes örökölt MIT-licencszöveget.\n\n### Hibajavítás\n\n- Ha egy gyorsítótárazott IMDb-évszám nem olvasható, a tiltólista megnyitható marad, és a script megpróbálja lekérni az évszámot.\n\n## 0.7.96 – Megbízhatóbb mentés és betöltés\n\n### Hibajavítás\n\n- Mentési hiba esetén a kapcsolók visszaállnak az utolsó alkalmazott állapotukra. Ha a tiltólista csak részben menthető, a script jelzi a hibát, és megőrzi a piszkozatot.\n- Az IMDb-évszámok lekérése egy hibás válasz után is folytatódik.\n- A tartós beállítás- és tiltólistamódosításokhoz a felhasználónak kell aktiválnia a megfelelő vezérlőt.\n- Ha a további kiadások betöltése hibát jelez vagy túllépi az időkorlátot, újra lehet próbálni.\n- A témafelismerés és a streaminglapozó átugorja a hibás hivatkozásokat.\n- A Közvetlen linkek beállítás csak érvényes HTTP- vagy HTTPS-célcímre írja át a hivatkozást.\n- Az automatikus IMDb-tiltások több soros cím esetén is egyetlen szabályként mentődnek.\n\n## 0.7.95 – Megbízhatóbb beállítások és érthetőbb súgók\n\n### Finomítás\n\n- A képernyőolvasók felolvassák mind a nyolc kapcsoló súgóját. Pontosabb lett a Közvetlen linkek és a streaminggombok magyarázata.\n- A további torrentkiadások betöltési üzenetei egységesek. A „Release group” szűrő neve mindkét nyelven azonos.\n\n### Hibajavítás\n\n- A tiltólista módosításai a legutóbb beolvasott mentett szabályokra épülnek. Ha kézi szerkesztés közben másik lapon változik a lista, a script jelzi az ütközést és megőrzi a piszkozatot.\n- A kapcsolók és a frissítési értesítő érvénytelen mentett értéknél alapértéket használnak. A hibás formátumú tiltólista-adat megmarad, és a script figyelmeztet, ha emiatt nem menthető módosítás.\n\n## 0.7.94 – Célzott listafrissítés és tiltólista-javítás\n\n### Finomítás\n\n- A kiadásszűrő módosításakor, a csoport nyitásakor vagy zárásakor és további kiadások betöltésekor csak az érintett csoport szűrési feltételei futnak újra. A sorszínezés és az összesítés továbbra is az egész listára érvényes.\n- A technikai címkék csak a kiadásszűrővel rendelkező csoportokhoz készülnek el. A szűrés és a tiltólista újrahasználja a normalizált kiadásnevet.\n- Az IMDb-csoportokat a tiltólista indexből keresi ki. Egy évszám beérkezésekor csak az érintett sor frissül.\n- A script kihagyja a változatlan beállításfül újbóli mentését és a saját címátírása által kiváltott ismételt bejárást a torrent részletoldalán.\n\n### Hibajavítás\n\n- Az újonnan elrejtett, IMDb-azonosító nélküli kiadások megjelennek a vizuális tiltólistában, és onnan visszaállíthatók. Ha csak kézi szabályok vannak mentve, a panel ezt jelzi.\n\n## 0.7.93 – Egyszerűbb MAKEUP vezérlők\n\n### Finomítás\n\n- Az Elrendezés címsorába került HU / EN gomb egy kattintással vált nyelvet. Az első használatkor továbbra is a böngésző nyelve számít, a kézi választást megjegyzi a script.\n- Mind a nyolc kapcsolható beállítás magyar és angol súgószöveget kapott.\n- A Közvetlen linkek beállítás a none.st átirányításokat közvetlen HTTP(S) hivatkozásra cseréli. Alapértelmezetten ki van kapcsolva.\n- Megújult a MAKEUP gomb a BruteCore, nDefault, nCold és nSpring témában. A BruteCore grafitszürke felületet és türkizzöld kontúrt kapott.\n- A Ko-fi csésze rajza középre került. Keretén nyitott menünél négy másodperces, témaszínű fénycsóva fut körbe. A csökkentett mozgás beállítása kikapcsolja az animációt.\n\n## 0.7.92 – Greasy Fork angol lokalizáció\n\n### Hibajavítás\n\n- A userscript metadata fejlécében az angol név és leírás szinkronizálása javítja a Greasy Fork angol nyelvű megjelenítését.\n\n## 0.7.91 – A streamingmenü nyitva marad\n\n### Finomítás\n\n- Szolgáltató választásakor a MAKEUP menü nyitva marad, az azonos lapon megnyíló találatoknál pedig újra megjelenik. Külső kattintással, az oldal görgetésével, az Escape billentyűvel vagy a MAKEUP gombbal bezárható.\n\n## 0.7.90 – Mobilnézet támogatása\n\n### Finomítás\n\n- A Ko-fi kártya címsora és alcíme a mobilnézet fejlesztésének támogatását kéri.\n\n## 0.7.89 – Magyar és angol felület\n\n### Új funkció\n\n- A MAKEUP Felület fülén az Auto, HU és EN vezérlővel választható ki a nyelv. Automatikus módban a böngésző nyelve alapján jelenik meg a magyar vagy az angol felület.\n- A magyar változásnapló teljes marad. Az angol változásnapló ettől a kiadástól érhető el angolul.\n\n## 0.7.88 – Karácsonyi MAKEUP gomb\n\n### Finomítás\n\n- Az xMaS téma új karácsonyi MAKEUP gombot kapott, finom arany ragyogással és enyhe nagyítással rámutatáskor.\n\n## 0.7.87 – Rövidebb lista a borító mellett\n\n### Finomítás\n\n- Borítós nézetben az összecsukott csoportban legfeljebb négy kiadás látszik. A többi a További kiadások gombbal nyitható meg.\n\n## 0.7.86 – Bővített sportszűrő\n\n### Finomítás\n\n- A sportszűrő felismeri a Formula 1–3, az FA Cup, a FIFA World Cup, a kerékpáros közvetítések és a megadott NASCAR-sorozatok címváltozatait.\n\n## 0.7.85 – Kategóriák a változásnaplóban\n\n### Hibajavítás\n\n- A frissítési értesítőben és a teljes változásnaplóban az azonos kategóriájú tételek kiadásonként egy közös cím alatt jelennek meg. A korábbi kiadásokra is érvényes.\n\n## 0.7.84 – Elrendezésválasztó és beállításfeliratok\n\n### Finomítás\n\n- A két elrendezés közös keretet kapott, az aktív nézetet háttérkiemelés és alsó jelölés mutatja.\n- Az előnézeti ábrák 8%-kal kisebbek.\n- A Tartalom fül új neve Szűrés, a beállítások rövidebb feliratokat kaptak.\n\n## 0.7.82 – Kompakt streaminggombok\n\n### Finomítás\n\n- A streaminggombok egysoros, nagybetűs feliratokat és alacsonyabb, kompakt elrendezést kaptak. A keresés és a rangsorolás változatlan.\n\n## 0.7.81 – Belső sportszűrő\n\n### Finomítás\n\n- A sportszűrő helyben, tíz teljes kulcsszó alapján szűr, a keresőmezők és a személyes tiltólista módosítása nélkül.\n- A kapcsoló az aktuális találatokon oldalfrissítés nélkül működik, a további kiadásokra is vonatkozik.\n- A korábbi automatikus inverz sportcímke a megjelölt keresési URL-ekről eltávolításra kerül.\n\n## 0.7.80 – Füles beállítások és sportszűrő\n\n### Új funkció\n\n- Kompakt Tartalom és Felület fülek, a kiválasztott fül megjegyzésével.\n- Opcionális sportszűrés az nCore natív inverz sportcímkéjével. Az egyéni címkekeresés elsőbbséget élvez.\n\n## 0.7.79 – Lábléc finomítása\n\n### Finomítás\n\n- Nagyobb térköz az nmE logó és a projektnév között, a logó teljes befoglaló méretéhez igazított SVG.\n- Kissé alacsonyabb Ko-fi kártya, változatlan támogatási ablakkal.\n\n## 0.7.78 – Streamingválogatás és megújult arculat\n\n### Új funkció\n\n- „Mit nézzek ma?” – öt streamingplatform, egykattintásos, frissességgel súlyozott találati rangsor.\n- Verziófrissítési értesítő és helyben, offline megnyitható teljes változásnapló.\n\n### Finomítás\n\n- Új témakövető nmE logó és kompakt Ko-fi támogatási kártya, változatlan támogatási ablakkal.\n\n### Hibajavítás\n\n- Az értesítő teljes felülete fokozatosan elhalványul, az alsó időjelző megszűnt.\n- Rámutatáskor visszaáll a teljes láthatóság, távozáskor újraindul az időzítés.\n\n## 0.7.77 – Új nmE arculat\n\n### Finomítás\n\n- Az új, témakövető nmE vektoros logó váltja a korábbi emblémát a Makeup menü láblécében.\n- A Ko-fi támogatási kártya új csészeikont és kompakt, szívecskés Támogatás jelölést kapott. A támogatási ablak működése változatlan.\n\n## 0.7.76 – Fokozatosan halványuló értesítő\n\n### Hibajavítás\n\n- Az értesítő teljes ablaka az időjelzővel párhuzamosan halványul el, nem csak a visszaszámlálás végén.\n- Rámutatáskor az ablak visszanyeri teljes láthatóságát, távozáskor újraindul a visszaszámlálás.\n\n## 0.7.75 – Visszaállítható frissítési értesítő\n\n### Finomítás\n\n- Az egérrel vagy billentyűzettel elért értesítő elhalványulás közben is visszanyeri teljes láthatóságát.\n- A visszaszámlálás az értesítő elhagyása után újraindul; a kézzel visszakapcsolt értesítés is automatikusan eltűnik.\n- A teljes változásnapló továbbra is időkorlát nélkül olvasható.\n\n## 0.7.74 – Frissítési értesítő újranyitása\n\n### Finomítás\n\n- A frissítési értesítések visszakapcsolásakor az aktuális újdonságok azonnal megjelennek, automatikus eltűnés nélkül.\n- Kikapcsoláskor a megnyitott értesítő bezárul. A kapcsoló nem igényel oldalfrissítést.\n\n## 0.7.73 – Frissítési értesítő\n\n### Új funkció\n\n- Témakövető, automatikusan elhalványuló értesítő a Makeup menü alatt.\n- A teljes változásnapló helyben, offline is megnyitható.\n\n### Finomítás\n\n- A streamingválogatás 7, 14 vagy 30 napos időablakot részesít előnyben a betöltött találatok alapján.\n\n## 0.7.72 – Streaming rangsorolás\n\n- Frissességgel súlyozott népszerűségi rangsor a streamingtalálatokhoz.\n\n## 0.7.71 – Streaming beállítás\n\n- A „Mit nézzek ma?” szekció alapértelmezetten aktív, külön kapcsolóval kikapcsolható.\n\n## 0.7.70 – Streaming rendezés\n\n- Aktuális letöltési aktivitás szerinti rendezés.\n\n## 0.7.69 – Streaming gyorsgombok\n\n- Öt streamingplatform gyorselérése a Makeup menüben.\n\n## 0.7.68 – Nem támogatott témák\n\n- Nem támogatott témán a Makeup kezelőfelülete és az Eredeti nézet gomb sem jelenik meg.\n\n## 0.7.67 – Egységes Makeup arculat\n\n- A MAKEUP gomb és a menü lábléce frissült. A teljes projektnév mellett a témaszínű nM+ embléma, alatta a verzió és a szerző neve jelenik meg.\n\n## 0.7.66 – Egységes ikonkiemelés\n\n- A változásnapló és a GitHub ikonja azonos méretű, középre igazított hoverhátteret kapott.\n\n## 0.7.65 – Kompakt Makeup menü és tiltólista a Széles listában\n\n- A Borítós nézet és a Széles lista témához igazodó kártyaként választható a kompaktabb Makeup menüben.\n- Nézetváltás után az aktív kártyán egyetlen kijelölőkeret látszik. A korábban mentett Eredeti nézet Borítós nézetre vált, a többi beállítás megmarad.\n- A változásnapló ikonja 5 px-szel közelebb került a GitHub ikonhoz.\n- Széles listában a Tiltólista a Böngésző fejlécéből nyitható meg. A Feltöltő cellában lévő szem ikon külön sor nélkül rejti el a tartalmat.\n- IMDb-azonosító nélkül az elrejtés a teljes release-nevet használja kézi szabályként.\n\n## 0.7.60 – Kereső és torrentlista\n\n- A Kereső & Lapozó lenyitott alkategóriái középre igazodnak Borítós nézetben és Széles listában.\n- A Default témacsaládban javult a hosszú torrentnevek sortörése és a rövid találati oldalak magassága.\n- A tiltólista Borítós nézetben aktív. Széles listára váltva a mentett szabályok és a beállítás megmaradnak.\n\n## 0.7.56 – Biztonsági és adatvédelmi szigorítás\n\n- Támogatott jQuery-verzió, ellenőrzött függőséghash és elkülönített jQuery-példány.\n- Engedélyezett képforrások, referrer nélküli képbetöltés és a további kiadások HTML-válaszának elkülönített feldolgozása.\n- Szűkebb futtatási jogosultságok és felhasználói aktiváláshoz kötött Ko-fi beágyazás.\n\n## 0.7.55 – Elrendezésválasztás a Makeup menüben\n\n- Az Elrendezés menü előnézetei jelzik, hogy a választás a torrentlistára és az aloldalakra is vonatkozik. Eredeti nézetben az nCore natív elrendezése jelenik meg, a Makeup menü és a reklámelrejtés továbbra is elérhető.\n- Rámutatáskor és billentyűzetes fókusznál a menü előre jelzi a választott elrendezésben elérhető funkciókat. Az inaktív beállítások megőrzik a korábbi állapotukat.\n- A kiadásszűrők és a borító nélküli találatok elrejtése Borítós nézetben, a tiltólista Borítós nézetben és Széles listában érhető el.\n\n## 0.7.49 – Szélesebb aloldalak Brutecore témán\n\n- A Könyvjelzők, a Napló, az Üzenetek, a Wiki, a Barátok és a Hit and Run Brutecore témán is a széles elrendezéshez igazodik.\n- A Barátok kártyáin az adatok az avatar mellett maradnak, a művelet gombja a kártya jobb széléhez igazodik.\n- A feltöltött torrentek típusikonjai a saját sorukban maradnak a profilon.\n\n## 0.7.47 – Szélesebb aloldalak Spookye témán\n\n- A Könyvjelzők, a Napló, az Üzenetek, a Wiki, a Barátok és a Hit and Run Spookye témán is a széles elrendezéshez igazodik.\n- A Hit and Run megőrzi a téma fejlécét és sorstílusát. A fejléc és az adatsorok szélei igazodnak, a teljes torrentnevek külön adatlaplekérés nélkül jelennek meg.\n- A feltöltött torrentek listájában a letöltések, a seedelők és a letöltők számai a megfelelő oszlopba kerülnek.\n\n## 0.7.44 – Hit and Run fejlécszélek\n\n- A fejléc két széle az adatsorok keretéhez igazodik.\n\n## 0.7.43 – A Hit and Run fejléc igazítása\n\n- A natív fejléc és az adatsorok azonos oszlopszélességet használnak, a plusz helyet a névoszlop kapja.\n\n## 0.7.42 – Natív Hit and Run sorok\n\n- A széles H&R lista az nCore eredeti sorstílusát használja. A teljes torrentnév a natív hivatkozásból jelenik meg, további adatlapkérés nélkül.\n\n## 0.7.41 – Hit and Run megjelenés\n\n- A Hit and Run széles táblázata ismét a téma váltakozó sorháttérszíneit használja, a fejléc háttere kitölti az oszlopokat.\n\n## 0.7.40 – Teljes nevek a Hit and Run listában\n\n- A Hit and Run táblázat fejlécének háttere egybefüggő, a sorokból eltűntek a függőleges elválasztók.\n- Ha a lista csak rövidített nevet ad meg, a Makeup az adott torrent adatlapjáról tölti be a teljes nevet, és a munkamenetben megjegyzi.\n\n## 0.7.39 – Hit and Run fejléc és torrentnevek\n\n- A Hit and Run fejléc háttere kitölti az oszlopokat, a torrentnevek balra igazodnak. A teljes név megjelenik, ha elérhető az oldal metaadataiban.\n\n## 0.7.38 – Stabil Hit and Run sorok\n\n- A Hit and Run sorai egérmozgás közben is megtartják a szélességüket. Az oszlopfejlécek az értékek fölé igazodnak, a hosszú torrentnevek törhetők.\n\n## 0.7.37 – Hit and Run\n\n- A Default témacsaládban a Hit and Run táblázata igazodik a széles kerethez. A fejléc és az adatsorok közös oszlopkiosztást használnak.\n\n## 0.7.36 – Szélesebb aloldalak\n\n- A Makeup a Könyvjelzők, az Üzenetek és a Napló oldalán is betöltődik.\n- Default témán az aloldalak szélesebb kerethez igazodnak. A Könyvjelzők és a Hit and Run listájában több hely jut a torrentneveknek, a profilon pedig igazodnak az aktív és a feltöltött torrentek oszlopai.\n\n## 0.7.33 – Témához igazított tiltólista\n\n- A „Tartalom elrejtése” lenyíló panelje a kiadásszűrő opcióival közös, témához igazított színpalettát használ.\n\n## 0.7.32 – Megköszönték lista\n\n- Köszönés után a meglévő „Megköszönték” lista frissül. A nevek ismét egyetlen lenyílóból érhetők el.\n\n## 0.7.31 – Tiltólista és támogatási kártya\n\n- Default témában a lenyitott tiltólista a kiadásszűrő legördülőjéhez igazított szürke hátteret és keretet kapott.\n- A Ko-fi kártya alcíme „Mobilnézet támogatása”. A Changelog és GitHub ikon közelebb került egymáshoz.\n\n## 0.7.26 – Kompaktabb Makeup menü\n\n- Egérrel kompaktabb lett a három nézetgomb, érintőkijelzőn megmaradtak a nagyobb célfelületek.\n- Nézetváltás után a Makeup menü nyitva jelenik meg, a fókusz a kiválasztott nézetre kerül.\n- Az előnézetek egységes, sötétebb hátteret kaptak. A listás minták méretjelölése közelebb került a táblázathoz.\n\n## 0.7.21 – Projektlábléc és listás előnézetek\n\n- A Makeup menü láblécében a projektnév mellett látszik a telepített verzió. A változásnapló és a GitHub külön ikonról érhető el.\n- A témához illeszkedő „Meghívsz egy kávéra?” kártya az oldalon belüli Ko-fi ablakot nyitja meg.\n- A Széles lista és az Eredeti nézet előnézete ugyanazokat a mintaneveket mutatja. Az Eredeti nézet középre igazított, keskenyebb táblázatában a nevek rövidülnek. A Széles listában két név egy sorban kifér, a leghosszabb a következő sorban folytatódik.\n- A névoszlop alatti jelölés mutatja a szélességkülönbséget. A háttér és a kiemelések az aktív témához igazodnak.\n\n## 0.7.12–0.7.15 – Menü és előnézetek\n\n- A menü újratöltés után is nyitva jelenik meg, ha egy beállítást módosítasz. A fókusz visszakerül az átállított kapcsolóra.\n- Egyértelműbbek lettek a kiadásszűrők és a tiltólista kapcsolói. A reklámelrejtés a beállítások végére került.\n- A listás előnézetek a Név, Feltöltve, Méret sorrendet követik. A mintanevek megmutatják az Eredeti nézet rövidítését és a Széles lista sortörését is.\n- A Ko-fi űrlap az oldalon belüli ablakban nyílik meg, a Ko-fi oldal pedig külön lapon is elérhető innen.\n\n## 0.7.0–0.7.1 – Új Makeup menü\n\n- A Borítós, a Széles lista és az Eredeti nézet saját előnézetet kapott. Az előnézet egérrel és billentyűzettel is megjeleníthető.\n- Egy csoport alapból legfeljebb öt kiadást mutat. A kiadásszűrők az összecsukott kiadások között is keresnek.\n- A feltételezett teljes lemezről szóló jelzés aktív kiadásszűréskor látható.\n- Brutecore témában a hosszú nevek jobban kihasználják a névoszlopot, és a hover-jelölés helyben marad. Az „Új” ikon a kérdőjel vagy a pipa előtt jelenik meg.\n- Ko-fi támogatás a Makeup menüből és a GitHub projektoldalról.\n\n## 0.6.171-ig – Főbb korábbi változások\n\n- IMDb-alapú borítós csoportosítás, önálló Széles lista és visszaváltható Eredeti nézet.\n- Kombinálható kiadásszűrők, többek között évad, epizód, felbontás, forrás, kiadástípus, dinamika és release szerint.\n- Kereshető tiltólista mentett IMDb-azonosítókkal és kulcsszavakkal. A borító nélküli találatok és az ismert reklámok külön kapcsolóval rejthetők el.\n- Spookye és xMaS tématámogatás, témafüggő fejléc- és láblécjavítások, valamint egységesebb feltöltési űrlap.\n","en":"# nCore Makeup Extra – Changelog\n\n## 0.7.99 – IMDb bar in grouped cover view\n\n### Bug fix\n\n- Long IMDb titles truncate earlier, leaving more room for the rating and action buttons.\n\n## 0.7.98 – New Year greeting\n\n### Improvement\n\n- A Hungarian and English New Year greeting for signed-in users, from December 31, 2026 until midnight at the start of January 4, 2027, local time. It appears once per storage profile.\n\n## 0.7.97 – Sports filtering and more reliable IMDb years\n\n### Improvement\n\n- The sports filter now recognizes Supercars releases.\n- Desktop documentation now includes Hungarian and English legal, privacy, security and development information. The standalone userscript includes the full inherited MIT license notice.\n\n### Bug fix\n\n- If a cached IMDb year cannot be read, the blocklist still opens and the script tries to look up the year.\n\n## 0.7.96 – More reliable saving and loading\n\n### Bug fix\n\n- If saving fails, toggles return to their last applied state. If only part of the blocklist can be saved, the script reports the error and keeps the draft.\n- IMDb year lookups continue after an invalid response.\n- Persistent settings and blocklist changes require the user to activate the relevant control.\n- If loading more releases fails or times out, you can retry it.\n- Theme detection and streaming pagination skip invalid links.\n- The Direct links setting rewrites a link only when it has a valid HTTP or HTTPS destination.\n- Automatic IMDb blocks are saved as a single rule even when the title spans multiple lines.\n\n## 0.7.95 – More reliable settings and clearer hints\n\n### Improvement\n\n- Screen readers announce the hints for all eight toggles. The Direct links and streaming shortcut hints explain what the controls do.\n- Messages about loading more torrent releases use consistent terminology. The filter is called “Release group” in both languages.\n\n### Bug fix\n\n- Blocklist edits use freshly read saved rules. If another tab changes the list during manual editing, the script warns about the conflict and keeps the draft.\n- Toggles and update notifications fall back to defaults for invalid saved values. The script preserves malformed blocklist data and warns when it prevents edits from being saved.\n\n## 0.7.94 – Targeted list refreshes and blocklist fixes\n\n### Improvement\n\n- Changing release filters, expanding or collapsing a group, or loading more releases reevaluates only that group. Row striping and visibility summaries still cover the whole list.\n- Technical tags are computed only for groups with release filters. Filtering and blocklist matching reuse the normalized release name.\n- An IMDb index supplies group data to the blocklist. When a year arrives, only the affected row is updated.\n- Skip writes when the selected settings tab is unchanged and avoid scanning release titles again after the script updates them on the torrent details page.\n\n### Bug fix\n\n- Newly hidden releases without IMDb identifiers appear in the visual blocklist and can be restored there. The panel states when only manual rules are saved.\n\n## 0.7.93 – Simpler MAKEUP controls\n\n### Improvement\n\n- The HU / EN button in the Layout heading switches languages with one click. The script detects the browser language on first use and remembers manual selections.\n- All eight toggle settings have Hungarian and English hints.\n- The optional Direct links setting unwraps none.st redirects to direct HTTP(S) URLs. It is off by default.\n- The MAKEUP button has a new design in BruteCore, nDefault, nCold, and nSpring. BruteCore uses a graphite surface and a teal outline.\n- The Ko-fi cup icon is centered. Its border shows a four-second light trail in the theme accent while the menu is open. Reduced motion disables the animation.\n\n## 0.7.92 – Greasy Fork English localization\n\n### Bug fix\n\n- Synchronize the English name and description in the userscript metadata header for Greasy Fork.\n\n## 0.7.91 – Keep the streaming menu open\n\n### Improvement\n\n- The MAKEUP menu stays open when you select a streaming provider and reopens after same-tab navigation. Click outside, scroll the page, press Escape, or select the MAKEUP button to close it.\n\n## 0.7.90 – Support mobile view development\n\n### Improvement\n\n- The Ko-fi card heading and subtitle invite support for mobile view development.\n\n## 0.7.89 – Hungarian and English interface\n\n### New feature\n\n- Choose Auto, HU or EN in the MAKEUP Interface tab. Automatic mode uses the browser language to select Hungarian or English.\n- English release notes start with this release. The Hungarian changelog retains the full release history.\n"};
  // END GENERATED CHANGELOG
  const changelogFiles = { hu: 'CHANGELOG.md', en: 'CHANGELOG.en.md' };
  const watchProviders = [
    { label: 'NETFLIX', name: 'Netflix', query: 'NF.WEB-DL' },
    { label: 'HBO', name: 'HBO Max', query: 'HMAX.WEB-DL' },
    { label: 'DISNEY+', name: 'Disney+', query: 'DSNP.WEB-DL' },
    { label: 'PRIME', name: 'Prime Video', query: 'AMZN.WEB-DL' },
    { label: 'APPLE', name: 'Apple TV', query: 'ATVP.WEB-DL' },
  ];
  const watchTrendingHash = 'makeup-trending';
  const sportsHash = 'makeup-hide-sport';
  const hashParts = url => url.hash.slice(1).split('&').filter(Boolean);
  function hasHash(url, token) { return hashParts(url).includes(token); }
  function setHash(url, token, enabled) {
    const parts = hashParts(url).filter(part => part !== token);
    if (enabled) parts.push(token);
    url.hash = parts.join('&');
  }
  // Remove only the previous script-owned inverse tag, not a manual search.
  const legacySportUrl = new URL(location.href);
  if (legacySportUrl.pathname === '/torrents.php' && !legacySportUrl.searchParams.has('action') &&
      hasHash(legacySportUrl, sportsHash)) {
    const owned = legacySportUrl.searchParams.get('tags')?.trim().toLowerCase() === 'sport' &&
      legacySportUrl.searchParams.get('inverz_tags') === 'on';
    setHash(legacySportUrl, sportsHash, false);
    if (owned) {
      legacySportUrl.searchParams.delete('tags');
      legacySportUrl.searchParams.delete('inverz_tags');
      location.replace(legacySportUrl.href);
      return;
    }
    history.replaceState(history.state, '', legacySportUrl.href);
  }
  function isWatchSearch(url) {
    return url.origin === location.origin && url.pathname === '/torrents.php' &&
      !url.searchParams.has('action') &&
      url.searchParams.get('miben') === 'name' &&
      watchProviders.some(({ query }) => url.searchParams.get('mire')?.toUpperCase() === query) &&
      (!url.searchParams.has('miszerint') || url.searchParams.get('miszerint') === 'fid') &&
      url.searchParams.get('hogyan') !== 'ASC';
  }
  const watchTrending = savedWatchDiscovery && isWatchSearch(new URL(location.href)) &&
    hasHash(new URL(location.href), watchTrendingHash);
  if (savedWatchDiscovery && isWatchSearch(new URL(location.href))) {
    window.addEventListener('hashchange', () => {
      if (hasHash(new URL(location.href), watchTrendingHash) !== watchTrending) location.reload();
    });
  }
  const savedReleaseFilters = readBooleanPreference(releaseFiltersKey, true);
  const hideAds = savedHideAds && capabilities.hideAds;
  const hideCoverless = savedHideCoverless && capabilities.hideCoverless;
  const blocklistEnabled = savedBlocklist && capabilities.blocklist;
  const releaseFiltersEnabled = savedReleaseFilters && capabilities.releaseFilters;
  const derefererPattern = /^https?:\/\/(?:www\.)?none\.st\/\?q=(.+)/;

  function makeLinkDirect(link) {
    const destination = derefererPattern.exec(link.href)?.[1];
    // Require an explicit authority and keep the original destination spelling after validation.
    if (!destination || !/^https?:\/\/[^/\\?#]/i.test(destination) || !parseUrl(destination)) return;
    link.relList.add('noreferrer');
    link.href = destination;
  }

  if (savedDirectLinks) {
    document.querySelectorAll('a[href]').forEach(makeLinkDirect);
  }
  const toggleStyle = document.createElement('style');
  document.body.classList.toggle('makeup-hide-ads', hideAds && Boolean(theme));
  if (hideAds && theme) {
    for (const link of document.querySelectorAll('#main_tartalom a.premium[href="premium.php"]')) {
      if (link.textContent.trim() === 'PRÉMIUM AKCIÓ, KLIKK!') {
        link.classList.add('makeup-premium-promo');
      }
    }
    for (const heading of document.querySelectorAll('#main_tartalom .fobox_all > .fobox_fej')) {
      if (heading.textContent.trim() === 'Friss hírek, kritikák') {
        heading.parentElement.classList.add('makeup-promoted-news');
      }
    }
  }
  toggleStyle.textContent = `
    .makeup-spooky .infocsik:has(> a[href="premium.php"]):has(> a[href="discord.php"]) {
      box-sizing: border-box;
      width: min(460px, 85vw);
      min-width: 0 !important;
      margin: 14px auto 0;
      font-size: 10px;
      line-height: 1.35;
    }
    .makeup-hide-ads :is(img[src^="https://nc-img.burst.sh/bimages/"], a.hessteg-ad, .makeup-promoted-news, .makeup-premium-promo),
    .makeup-hide-ads .infocsik:has(> a[href="premium.php"]):has(> a[href="discord.php"]),
    .makeup-hide-ads :is(#details1, #details2) > .fobox_tartalom
      :is(.fobox_tartalom > iframe, .fobox_tartalom > center > iframe:only-child):is([width="800"], [style*="width:800px"], [style*="width: 800px"]):is([height="100"], [style*="height:100px"], [style*="height: 100px"]),
    .makeup-hide-ads #pager_bottom a.premium[href="/shop"],
    .makeup-hide-ads #pager_top > .premium,
    .makeup-hide-ads #hessteg,
    .makeup-hide-ads #main_tartalom .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *),
    .makeup-hide-ads #main_tartalom :is(div, center):has(> .banner:only-child):not(:is(.torrent_leiras, .hsz_jobb_comment) *, .torrent_leiras, .hsz_jobb_comment, .fobox_tartalom, .fobox_all),
    .makeup-hide-ads #main_tartalom :has(> .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *)) + .hr_stuff,
    .makeup-hide-ads #main_tartalom .hr_stuff:has(+ * > .banner:not(:is(.torrent_leiras, .hsz_jobb_comment) *)) {
      display: none !important;
    }
    :is(#fej_fejlec, #fej_fejlec_bg):has(> :is(.makeup-toggle, .makeup-options)) {
      position: relative;
    }
    [data-makeup-options-theme="default"],
    [data-makeup-options-theme="ncold"],
    [data-makeup-options-theme="nspring"] {
      --makeup-options-button: linear-gradient(#535353, #393939);
      --makeup-options-hover: #555;
      --makeup-options-panel: #414141;
      --makeup-options-accent: #bb895b;
      --makeup-options-border: #8d8d8d;
    }
    [data-makeup-options-theme="ncold"] {
      --makeup-options-accent: #6aadd6;
    }
    [data-makeup-options-theme="nspring"] {
      --makeup-options-accent: #7bac70;
    }
    @font-face {
      font-family: Creepster;
      src: url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/fonts/creepster/Creepster-Regular.ttf") format("truetype");
      font-style: normal;
      font-weight: 400;
      font-display: swap;
    }
    [data-makeup-options-theme="spooky"] {
      --makeup-options-button: linear-gradient(#4c2615, #1a0d08);
      --makeup-options-hover: #57311d;
      --makeup-options-panel: #20120b;
      --makeup-options-accent: #d3874b;
      --makeup-options-border: #8d5437;
    }
    :is(#torrents1, #details1) > .fobox_fej:has(> .makeup-spooky-options) {
      position: relative;
    }
    :is(#torrents1, #details1) > .fobox_fej > .makeup-spooky-options {
      position: absolute;
      inset: 6px 24px auto auto;
      line-height: normal;
    }
    #infosav_extra:has(> .makeup-spooky-header-options) {
      position: relative;
    }
    #infosav_extra > .makeup-spooky-header-options {
      position: absolute;
      inset: calc(100% + 27px) calc(60px + var(--makeup-spooky-extra, 0px) * .066) auto auto;
      line-height: normal;
    }
    .makeup-spooky-header-options > .makeup-toggle {
      white-space: nowrap;
      padding: 1px 9px 2px;
      color: #2b150a;
      font: 400 14px/1.1 Creepster, Georgia, serif;
      letter-spacing: 0.4px;
      border: 1px solid #9c8058;
      border-radius: 24% 33% 29% 27% / 70% 55% 65% 50%;
      background: linear-gradient(172deg, #f1e4c3, #c8ae7f 66%, #967245);
      box-shadow: inset 0 0 0 1px #e6d5aa80, 0 1px 3px #100703;
      text-shadow: 0 1px #f4e3b781;
    }
    .makeup-spooky-header-options > .makeup-toggle:hover,
    .makeup-spooky-header-options > .makeup-toggle[aria-expanded="true"] {
      background: linear-gradient(172deg, #fff2d6, #ddc69b 66%, #ab8657);
    }
    [data-makeup-options-theme="xmas"] {
      --makeup-options-button: linear-gradient(#3c5639, #233b23);
      --makeup-options-hover: #425f3c;
      --makeup-options-panel: #253f26;
      --makeup-options-accent: #d3b076;
      --makeup-options-border: #64805e;
    }
    .makeup-toggle {
      box-sizing: border-box;
      padding: 3px 8px;
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 3px;
      background: var(--makeup-options-button, #282828);
      color: #eee;
      font: 600 11px/1.3 sans-serif;
      cursor: pointer;
    }
    :is(#fej_fejlec, #fej_fejlec_bg) > :is(.makeup-toggle, .makeup-options) {
      position: absolute;
      right: 8px;
      bottom: 8px;
    }
    #fej_fejlec_bg > :is(.makeup-toggle, .makeup-options) {
      right: max(24px, calc((100% - 1160px) / 2 + 8px));
    }
    .makeup-toggle-active {
      border-color: var(--makeup-options-accent, #9abb74);
    }
    .makeup-toggle:hover {
      background: var(--makeup-options-hover, #444);
    }
    .makeup-options[data-makeup-options-theme="brutecore"] > .makeup-toggle {
      --makeup-trigger-surface: #2b3030;
      --makeup-trigger-accent: #537d70;
      --makeup-trigger-outline: var(--makeup-trigger-accent);
      color: #fff;
    }
    .makeup-options[data-makeup-options-theme="default"] > .makeup-toggle {
      --makeup-trigger-surface: linear-gradient(#4f4d49, #383632);
      --makeup-trigger-accent: var(--makeup-options-accent);
    }
    .makeup-options[data-makeup-options-theme="ncold"] > .makeup-toggle {
      --makeup-trigger-surface: linear-gradient(#354b5d, #263745);
      --makeup-trigger-accent: var(--makeup-options-accent);
    }
    .makeup-options[data-makeup-options-theme="nspring"] > .makeup-toggle {
      --makeup-trigger-surface: #354535;
      --makeup-trigger-accent: var(--makeup-options-accent);
    }
    .makeup-options:is([data-makeup-options-theme="brutecore"], [data-makeup-options-theme="default"],
      [data-makeup-options-theme="ncold"], [data-makeup-options-theme="nspring"]) > .makeup-toggle {
      border-color: var(--makeup-trigger-outline, color-mix(in srgb, var(--makeup-trigger-accent) 72%, transparent));
      background: linear-gradient(var(--makeup-trigger-tint, transparent), var(--makeup-trigger-tint, transparent)),
        var(--makeup-trigger-surface);
    }
    .makeup-options:is([data-makeup-options-theme="brutecore"], [data-makeup-options-theme="default"],
      [data-makeup-options-theme="ncold"], [data-makeup-options-theme="nspring"]) > .makeup-toggle:hover {
      --makeup-trigger-tint: color-mix(in srgb, var(--makeup-trigger-accent) 14%, transparent);
    }
    .makeup-options:is([data-makeup-options-theme="brutecore"], [data-makeup-options-theme="default"],
      [data-makeup-options-theme="ncold"], [data-makeup-options-theme="nspring"]) > .makeup-toggle:is(:active, [aria-expanded="true"]) {
      --makeup-trigger-tint: color-mix(in srgb, var(--makeup-trigger-accent) 23%, transparent);
      border-color: var(--makeup-trigger-accent);
    }
    .makeup-options:is([data-makeup-options-theme="ncold"], [data-makeup-options-theme="nspring"]) > .makeup-toggle {
      position: relative;
      padding-inline: 13px 3px;
    }
    .makeup-options[data-makeup-options-theme="ncold"] > .makeup-toggle {
      box-shadow: inset 0 1px color-mix(in srgb, var(--makeup-trigger-accent) 25%, transparent);
    }
    .makeup-trigger-icon {
      position: absolute;
      inset-inline-start: 3px;
      top: 50%;
      translate: 0 -50%;
      width: 8px;
      height: 8px;
      color: var(--makeup-trigger-accent);
      pointer-events: none;
    }
    .makeup-options[data-makeup-options-theme="xmas"] > .makeup-toggle {
      display: block;
      padding: 0;
      border: 0;
      background: none;
      box-shadow: none;
    }
    .makeup-xmas-trigger-image {
      display: block;
      width: 100px;
      height: auto;
      transition: transform 160ms ease-out, filter 160ms ease-out;
      transform-origin: right center;
    }
    @media (hover: hover) {
      .makeup-toggle:hover > .makeup-xmas-trigger-image {
        transform: scale(1.04);
        filter: drop-shadow(0 0 4px #d3b076aa);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .makeup-xmas-trigger-image { transition: none; }
      .makeup-toggle:hover > .makeup-xmas-trigger-image { transform: none; }
    }
    .makeup-toggle:focus-visible {
      outline: 2px solid #eee;
      outline-offset: 2px;
    }
    .makeup-thanks-list summary {
      cursor: pointer;
      width: fit-content;
    }
    .makeup-thanks-list summary + div {
      margin-top: 6px;
    }
  `;
  toggleStyle.textContent += `
    .makeup-options {
      z-index: 20;
    }
    .infosav_c:has(#infosav_extra > .makeup-info-options) {
      display: flex;
      justify-content: space-between;
    }
    .infosav_c:has(#infosav_extra > .makeup-info-options) #infosav_adatok {
      width: auto;
      min-width: 0;
    }
    #infosav_extra:has(> .makeup-info-options) {
      display: flex;
      align-items: flex-start;
      flex-shrink: 0;
    }
    #infosav_extra > .makeup-info-options {
      position: relative;
      margin-inline-end: 5px;
    }
    .makeup-info-options > .makeup-toggle {
      white-space: nowrap;
      padding: 1px 6px;
    }
    .makeup-info-options[data-makeup-options-theme="brutecore"] > .makeup-toggle {
      margin-top: 5px;
    }
    .makeup-options-panel {
      position: absolute;
      inset: calc(100% + 5px) 0 auto auto;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      gap: 8px;
      width: min(328px, calc(100vw - 24px));
      text-align: left;
      color: #eee;
      translate: var(--makeup-panel-offset, 0px) 0;
    }
    .makeup-options-panel:focus { outline: none; }
    .makeup-options-panel[hidden] {
      display: none;
    }
    .makeup-view-controls {
      display: grid;
      align-content: start;
      gap: 8px;
      min-width: 0;
      padding: 12px;
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 6px;
      background: var(--makeup-options-panel, #282828);
      font: 400 12px/1.45 system-ui, sans-serif;
    }
    .makeup-options-panel h2 {
      margin: 0;
      color: var(--makeup-options-accent, #b8d998);
      font-size: 11px;
      font-weight: 650;
      text-transform: uppercase;
    }
    .makeup-view-controls h2:not(:first-child),
    .makeup-other-section {
      margin-top: 5px;
      padding-top: 10px;
      border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent);
    }
    .makeup-view-controls label,
    .makeup-view-choice {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-view-controls label {
      cursor: pointer;
    }
    .makeup-view-controls input[type="checkbox"] {
      margin: 0;
      accent-color: var(--makeup-options-accent, #9abb74);
    }
    .makeup-settings-tabs {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 5px;
    }
    .makeup-options-panel .makeup-settings-tab {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      min-height: 24px;
      padding: 3px 6px;
      border: 1px solid color-mix(in srgb, currentColor 24%, transparent);
      border-radius: 4px;
      background: transparent;
      color: #ccc;
      font: 550 11px/1.2 system-ui, sans-serif;
      cursor: pointer;
    }
    .makeup-options-panel .makeup-settings-tab svg { width: 12px; height: 12px; }
    .makeup-options-panel .makeup-settings-tab:is(:hover, :focus-visible, [aria-selected="true"]) {
      color: var(--makeup-options-accent, #9abb74);
      --makeup-active-border: color-mix(in srgb, currentColor 70%, transparent);
      border-color: var(--makeup-active-border);
      background: color-mix(in srgb, currentColor 10%, transparent);
    }
    .makeup-settings-pages { display: grid; min-width: 0; }
    .makeup-settings-page {
      display: grid;
      grid-area: 1 / 1;
      align-content: start;
      gap: 8px;
      min-width: 0;
    }
    .makeup-settings-page[aria-hidden="true"] { visibility: hidden; pointer-events: none; }
    .makeup-option-setting {
      position: relative;
    }
    .makeup-layout-heading {
      position: relative;
    }
    .makeup-options-panel .makeup-language-toggle {
      position: absolute;
      inset-inline-end: 1px;
      top: 50%;
      translate: 0 -50%;
      box-sizing: border-box;
      width: 26px;
      height: 18px;
      padding: 0;
      border: 1px solid color-mix(in srgb, currentColor 24%, transparent);
      border-radius: 4px;
      background: color-mix(in srgb, currentColor 4%, transparent);
      color: inherit;
      font: 550 10px/1 system-ui, sans-serif;
      cursor: pointer;
    }
    .makeup-options-panel .makeup-language-toggle:is(:hover, :focus-visible) {
      color: var(--makeup-options-accent, currentColor);
      background: color-mix(in srgb, currentColor 10%, transparent);
    }
    .makeup-options-panel .makeup-language-toggle:focus-visible {
      outline: 1px solid currentColor;
      outline-offset: 1px;
    }
    .makeup-option-setting label:has(input:disabled) {
      color: color-mix(in srgb, currentColor 74%, var(--makeup-options-panel, #282828));
      cursor: default;
    }
    .makeup-option-setting input:disabled {
      opacity: .7;
    }
    .makeup-option-info {
      position: absolute;
      inset: 50% 0 auto auto;
      translate: 0 -50%;
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 3px;
      background: none;
      color: color-mix(in srgb, currentColor 72%, var(--makeup-options-panel, #282828));
      cursor: help;
    }
    .makeup-option-info:focus-visible {
      outline: 1px solid var(--makeup-options-accent, currentColor);
    }
    .makeup-option-info svg {
      width: 13px;
      height: 13px;
    }
    .makeup-option-info[hidden] {
      display: none;
    }
    .makeup-option-tooltip {
      position: absolute;
      z-index: 1;
      inset: 100% 0 auto auto;
      width: max-content;
      max-width: 100%;
      box-sizing: border-box;
      visibility: hidden;
      padding: 6px 8px;
      border: 1px solid var(--makeup-options-border, currentColor);
      border-radius: 4px;
      background: var(--makeup-options-panel, #282828);
      font-size: 11px;
      pointer-events: none;
    }
    .makeup-option-info:is(:focus-visible, [aria-expanded="true"]) + .makeup-option-tooltip {
      visibility: visible;
    }
    @media (hover: hover) {
      .makeup-option-info:hover + .makeup-option-tooltip {
        visibility: visible;
      }
    }
    .makeup-view-choices {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0;
      border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
      border-radius: 6px;
      overflow: hidden;
      --makeup-card-accent: var(--makeup-options-accent, #9abb74);
    }
    .makeup-options-panel .makeup-view-choice {
      position: relative;
      display: grid;
      justify-items: center;
      align-content: center;
      gap: 2px;
      min-width: 0;
      min-height: 80px;
      margin: 0;
      padding: 3px 6px 7px;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: center;
      white-space: normal;
      overflow-wrap: anywhere;
      transition: background-color .15s, color .15s;
    }
    .makeup-options-panel .makeup-view-choice + .makeup-view-choice {
      border-inline-start: 1px solid color-mix(in srgb, #eee 22%, transparent);
    }
    .makeup-options-panel .makeup-view-choice svg {
      width: 100%;
      height: clamp(36px, 12vw, 52px);
      scale: .92;
      opacity: .63;
    }
    .makeup-options-panel .makeup-view-choice:is(:hover, :focus-visible) {
      background: color-mix(in srgb, var(--makeup-card-accent) 9%, transparent);
    }
    .makeup-options-panel .makeup-view-choice:focus-visible {
      outline: 2px solid var(--makeup-card-accent);
      outline-offset: -3px;
    }
    .makeup-options-panel .makeup-view-choice[aria-pressed="true"] {
      background: color-mix(in srgb, var(--makeup-card-accent) 13%, transparent);
      color: var(--makeup-card-accent);
    }
    .makeup-options-panel .makeup-view-choice[aria-pressed="true"]::after {
      content: '';
      position: absolute;
      inset-inline-start: 50%;
      bottom: 3px;
      translate: -50% 0;
      width: 28px;
      height: 2px;
      border-radius: 2px;
      background: var(--makeup-card-accent);
      pointer-events: none;
    }
    .makeup-options-panel .makeup-view-choice[aria-pressed="true"] svg { opacity: 1; }
    @media (prefers-reduced-motion: reduce) {
      .makeup-options-panel .makeup-view-choice { transition: none; }
    }
    .makeup-watch-choices {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
    }
    .makeup-options-panel .makeup-watch-choice {
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: 0;
      min-height: 30px;
      padding: 3px 1px;
      border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
      border-radius: 5px;
      background: color-mix(in srgb, var(--makeup-options-accent, #b8d998) 4%, transparent);
      color: var(--makeup-options-accent, #b8d998);
      font: 600 clamp(9px, 3vw, 10px)/1.15 system-ui, sans-serif;
      text-align: center;
      text-decoration: none;
      white-space: nowrap;
      transition: background-color .15s, border-color .15s;
    }
    .makeup-options-panel .makeup-watch-choice:is(:hover, :focus-visible, [aria-current="page"]) {
      border-color: var(--makeup-options-accent, #b8d998);
      background: color-mix(in srgb, var(--makeup-options-accent, #b8d998) 13%, transparent);
      color: var(--makeup-options-accent, #b8d998);
      text-decoration: none;
    }
    .makeup-options-panel .makeup-watch-choice:focus-visible {
      outline: 2px solid var(--makeup-options-accent, #b8d998);
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      .makeup-options-panel .makeup-watch-choice { transition: none; }
    }
    .makeup-options-panel svg {
      width: 14px;
      height: 14px;
      flex: none;
    }
    .makeup-other-section {
      --makeup-footer-accent: var(--makeup-options-accent, #9abb74);
      display: grid;
      gap: 7px;
    }
    .makeup-other-meta,
    .makeup-other-links {
      display: flex;
      align-items: center;
    }
    .makeup-other-meta {
      justify-content: space-between;
      gap: 4px;
    }
    .makeup-other-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .makeup-other-mark {
      display: grid;
      place-items: center;
      flex: 0 0 52px;
      height: 30px;
      color: #eee;
    }
    .makeup-options-panel .makeup-other-mark svg {
      display: block;
      width: 52px;
      height: auto;
      overflow: hidden;
    }
    .makeup-other-mark .makeup-logo-accent {
      fill: var(--makeup-footer-accent);
    }
    .makeup-other-links { flex-shrink: 0; }
    .makeup-other-name {
      font-size: 12px;
      font-weight: 550;
    }
    .makeup-other-version {
      display: block;
      font-size: 11px;
      font-weight: 400;
      opacity: .7;
      white-space: nowrap;
    }
    .makeup-update-notice {
      box-sizing: border-box;
      display: grid;
      gap: 9px;
      min-width: 0;
      width: 100%;
      padding: 12px;
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 6px;
      background: var(--makeup-options-panel, #282828);
      color: #eee;
      text-align: left;
      font: 400 12px/1.45 system-ui, sans-serif;
      overflow-wrap: anywhere;
      --notice-accent: var(--makeup-options-accent, #b8d998);
    }
    .makeup-options > .makeup-update-notice {
      position: absolute;
      inset: calc(100% + 5px) 0 auto auto;
      width: min(328px, calc(100vw - 24px));
      translate: var(--makeup-notice-offset, 0px) 0;
    }
    .makeup-update-notice[hidden],
    .makeup-update-notice [hidden] { display: none !important; }
    .makeup-update-head, .makeup-update-footer, .makeup-update-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .makeup-update-head {
      color: var(--notice-accent);
      padding-bottom: 7px;
      border-bottom: 1px solid color-mix(in srgb, currentColor 28%, transparent);
    }
    .makeup-update-head strong { flex: 1; font-weight: 650; }
    .makeup-update-version { font-size: 11px; color: #ccc; }
    .makeup-update-notice svg { width: 15px; height: 15px; flex: none; }
    .makeup-update-notice button, .makeup-update-notice a {
      border: 0;
      background: transparent;
      color: var(--notice-accent);
      font: inherit;
      padding: 2px;
      text-decoration: none;
      cursor: pointer;
    }
    .makeup-update-notice :is(button, a):hover { text-decoration: underline; }
    .makeup-update-notice :is(button, a):focus-visible {
      outline: 1px solid var(--notice-accent);
      outline-offset: 2px;
    }
    .makeup-update-close { display: grid; place-items: center; }
    .makeup-update-body {
      display: grid;
      align-content: start;
      gap: 9px;
      min-height: 0;
      max-height: min(280px, 42vh);
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
    }
    .makeup-update-item { align-items: flex-start; }
    .makeup-update-item > svg { color: var(--notice-accent); margin-top: 2px; }
    .makeup-update-item > div { min-width: 0; }
    .makeup-update-items {
      margin: 3px 0 0;
      padding-inline-start: 16px;
    }
    .makeup-update-items > li + li { margin-top: 4px; }
    .makeup-update-category {
      display: block;
      color: var(--notice-accent);
      font-size: 11px;
      font-weight: 600;
    }
    .makeup-update-release {
      font-weight: 650;
      padding-top: 8px;
      border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent);
    }
    .makeup-update-release:first-child { padding-top: 0; border-top: 0; }
    .makeup-update-footer {
      justify-content: space-between;
      border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent);
      padding-top: 6px;
      font-size: 11px;
    }
    .makeup-other-version:is(a):hover { text-decoration: underline; }
    .makeup-other-section a {
      color: inherit;
      text-decoration: none;
    }
    .makeup-other-links a {
      display: grid;
      place-items: center;
      width: 25px;
      height: 25px;
      border-radius: 4px;
    }
    .makeup-other-links a:is(:hover, :focus-visible, :active) {
      background: color-mix(in srgb, var(--makeup-footer-accent) 15%, transparent);
    }
    .makeup-other-section a:focus-visible {
      outline: 1px solid var(--makeup-footer-accent);
      outline-offset: 2px;
    }
    .makeup-options-panel .makeup-other-link {
      box-sizing: border-box;
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr) max-content;
      align-items: center;
      gap: 7px;
      width: 100%;
      padding: 6px 8px;
      border: 1px solid color-mix(in srgb, var(--makeup-footer-accent) 32%, transparent);
      border-radius: 6px;
      background: color-mix(in srgb, var(--makeup-footer-accent) 5%, var(--makeup-options-panel, #282828));
      text-align: left;
    }
    .makeup-options-panel .makeup-other-link:is(:hover, :focus-visible, :active) {
      border-color: var(--makeup-footer-accent);
      background: color-mix(in srgb, var(--makeup-footer-accent) 10%, var(--makeup-options-panel, #282828));
    }
    @property --makeup-cup-trail-angle {
      syntax: "<angle>";
      inherits: false;
      initial-value: 0turn;
    }
    @keyframes makeup-cup-trail {
      to { --makeup-cup-trail-angle: 1turn; }
    }
    .makeup-other-cup {
      position: relative;
      box-sizing: border-box;
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border: 1px solid color-mix(in srgb, var(--makeup-footer-accent) 45%, transparent);
      border-radius: 7px;
      background: color-mix(in srgb, var(--makeup-footer-accent) 10%, transparent);
    }
    .makeup-cup-trail {
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      pointer-events: none;
    }
    @media (prefers-reduced-motion: no-preference) {
      @supports (mask-composite: exclude) {
        .makeup-options-panel:not([hidden]) .makeup-cup-trail {
          filter: drop-shadow(0 0 1.25px color-mix(in srgb, var(--makeup-footer-accent) 48%, transparent));
        }
        .makeup-options-panel:not([hidden]) .makeup-cup-trail::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 2px;
          background: conic-gradient(from var(--makeup-cup-trail-angle),
            transparent 0deg, color-mix(in srgb, var(--makeup-footer-accent) 55%, transparent) 46deg,
            color-mix(in oklch, var(--makeup-footer-accent) 68%, white) 74deg, transparent 90deg);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          animation: makeup-cup-trail 4s linear infinite;
        }
      }
    }
    .makeup-other-link .makeup-other-cup svg {
      width: 22px;
      height: 22px;
      color: var(--makeup-footer-accent);
    }
    .makeup-other-open {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      min-height: 28px;
      padding: 4px 6px;
      border: 1px solid color-mix(in srgb, var(--makeup-footer-accent) 70%, transparent);
      border-radius: 5px;
      color: var(--makeup-footer-accent);
      font: 500 10px/1.2 system-ui, sans-serif;
      white-space: nowrap;
    }
    .makeup-other-link .makeup-other-open svg {
      width: 11px;
      height: 11px;
    }
    .makeup-other-link:is(:hover, :focus-visible) .makeup-other-open {
      background: color-mix(in srgb, var(--makeup-footer-accent) 15%, transparent);
    }
    .makeup-other-support-text {
      display: grid;
      min-width: 0;
      gap: 1px;
      font-size: 12px;
      font-weight: 550;
      overflow-wrap: anywhere;
    }
    @media (max-width: 340px) {
      .makeup-options-panel .makeup-other-link {
        grid-template-columns: 30px minmax(0, 1fr) max-content;
        gap: 5px;
        padding: 6px;
      }
      .makeup-other-cup { width: 30px; height: 30px; }
      .makeup-other-open { padding-inline: 4px; }
    }
    .makeup-other-support-text small {
      font-size: 11px;
      font-weight: 400;
      opacity: .75;
    }
    .makeup-support-dialog {
      box-sizing: border-box;
      width: min(440px, calc(100vw - 24px));
      max-height: calc(100dvh - 24px);
      padding: 12px;
      color: #eee;
      background: var(--makeup-options-panel, #282828);
      border: 1px solid var(--makeup-options-border, #838383);
      border-radius: 6px;
      font: 400 12px/1.45 system-ui, sans-serif;
    }
    .makeup-support-dialog::backdrop {
      background: #0008;
    }
    .makeup-support-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .makeup-support-header h2 {
      margin: 0;
      font-size: 15px;
    }
    .makeup-support-dialog a {
      display: block;
      margin-top: 8px;
      color: inherit;
      font-size: 11px;
      text-decoration: underline;
    }
    .makeup-support-dialog iframe {
      display: block;
      width: 100%;
      height: min(640px, calc(100dvh - 120px));
      margin-top: 8px;
      border: 0;
      border-radius: 4px;
      background: #fff;
    }
    @media (prefers-reduced-motion: no-preference) {
      :is(.makeup-options-panel, .makeup-blocklist-panel):not([hidden]) {
        animation: makeup-open-panel 180ms ease-out;
      }
    }
    @keyframes makeup-open-panel {
      from { clip-path: inset(0 0 100%); opacity: 0; }
      to { clip-path: inset(0); opacity: 1; }
    }
  `;
  document.head.append(toggleStyle);
  const banner = document.getElementById('fej_fejlec');
  const header = theme === 'brutecore'
    ? document.getElementById('fej_fejlec_bg') || banner
    : banner;
  const spookyHeading = isSpooky && document.querySelector(isDetails ? '#details1 > .fobox_fej' : '#torrents1 > .fobox_fej');
  const infoBar = document.getElementById('infosav_extra');

  function openNewYearGreeting() {
    const expires = new Date(2027, 0, 4).getTime();
    const now = Date.now();
    if (now < new Date(2026, 11, 31).getTime() || now >= expires ||
        !globalThis.HTMLDialogElement?.prototype.showModal || document.querySelector('dialog[open]')) return;

    // Require native signed-in navigation. The page shell is also present on public pages.
    const signedIn = [...document.querySelectorAll(':is(#menu_all, #infosav, #fej_fejlec, #fej_fejlec_bg) a[href]')].some(link => {
      const url = parseUrl(link.getAttribute('href'), location.href);
      if (url?.origin !== location.origin) return false;
      return /^\/(?:logout|kilep(?:es)?)\.php$/i.test(url.pathname) ||
        (/^\/(?:index|login)\.php$/.test(url.pathname) && /^(?:logout|kilep(?:es)?)$/i.test(url.searchParams.get('action') || url.searchParams.get('page') || '')) ||
        (Boolean(document.getElementById('infosav_adatok')) && link.closest('#menu_all') &&
          /^(?:kilépés|log ?out|sign out)$/i.test(link.textContent.trim()));
    });
    const key = 'seasonalGreeting.newYear2027';
    if (!signedIn) return;
    let previous;
    try {
      previous = GM_getValue(key, '');
    } catch { return; }
    if (previous || !writePreference(key, 'shown')) return;

    const style = document.createElement('style');
    style.textContent = `
      #makeup-new-year-2027 {
        --season-gold: color-mix(in srgb, #f1ce86 78%, var(--makeup-options-accent, #f1ce86));
        --season-surface: color-mix(in srgb, var(--makeup-options-panel, #2d3439) 72%, #14181b);
        --season-text: color-mix(in srgb, white 92%, var(--season-surface));
        box-sizing: border-box;
        width: min(520px, calc(100% - 32px));
        max-height: calc(100dvh - 32px);
        margin: auto;
        padding: clamp(24px, 6vw, 46px);
        border: 1px solid color-mix(in srgb, var(--season-gold) 54%, var(--season-surface));
        border-radius: 16px;
        background: radial-gradient(ellipse at top, color-mix(in srgb, var(--season-gold) 15%, var(--season-surface)), var(--season-surface) 67%);
        color: var(--season-text);
        box-shadow: 0 16px 54px #0007, 0 0 30px color-mix(in srgb, var(--season-gold) 12%, transparent);
        font: 400 15px/1.6 system-ui, sans-serif;
        text-align: center;
        overflow: auto;
      }
      #makeup-new-year-2027::backdrop { background: #000a; }
      #makeup-new-year-2027 form { margin: 0; }
      #makeup-new-year-2027 .makeup-season-year {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(8px, 2vw, 20px);
        color: var(--season-gold);
        font: 500 clamp(54px, 12vw, 92px)/1.05 Georgia, serif;
        letter-spacing: .035em;
        font-variant-numeric: lining-nums;
      }
      #makeup-new-year-2027 .makeup-season-year::before,
      #makeup-new-year-2027 .makeup-season-year::after {
        content: "";
        width: 38px;
        height: 1px;
        background: var(--season-gold);
        opacity: .58;
      }
      #makeup-new-year-2027 h2 { margin: 16px 0 12px; color: inherit; font: 650 clamp(20px, 5vw, 26px)/1.25 system-ui, sans-serif; }
      #makeup-new-year-2027 p { margin: 8px 0; }
      #makeup-new-year-2027 .makeup-season-signature { color: var(--season-gold); margin: 15px 0 20px; font: italic 16px Georgia, serif; }
      #makeup-new-year-2027 button {
        min-height: 36px;
        padding: 5px 16px;
        border: 1px solid color-mix(in srgb, var(--season-gold) 70%, var(--season-surface));
        border-radius: 7px;
        background: color-mix(in srgb, var(--season-gold) 17%, var(--season-surface));
        color: var(--season-text);
        font: 650 14px system-ui, sans-serif;
        cursor: pointer;
      }
      #makeup-new-year-2027 button:hover { background: color-mix(in srgb, var(--season-gold) 27%, var(--season-surface)); }
      #makeup-new-year-2027 button:focus-visible { outline: 2px solid var(--season-gold); outline-offset: 3px; }
      #makeup-new-year-2027 .makeup-season-close {
        position: absolute;
        inset: 9px 9px auto auto;
        min-width: 34px;
        min-height: 34px;
        padding: 0;
        border-color: transparent;
        background: transparent;
        font-size: 22px;
      }
      @media (prefers-reduced-motion: no-preference) {
        #makeup-new-year-2027[open] { animation: makeup-season-arrive 180ms ease-out; }
      }
      @keyframes makeup-season-arrive { from { opacity: 0; transform: translateY(6px); } }
    `;
    const greeting = document.createElement('dialog');
    greeting.id = 'makeup-new-year-2027';
    greeting.lang = locale;
    greeting.dataset.makeupOptionsTheme = theme;
    greeting.setAttribute('aria-labelledby', 'makeup-season-title');
    greeting.setAttribute('aria-describedby', 'makeup-season-message');

    const form = document.createElement('form');
    form.method = 'dialog';
    const close = document.createElement('button');
    close.className = 'makeup-season-close';
    close.setAttribute('aria-label', t('common.close'));
    close.textContent = '×';
    const year = document.createElement('div');
    year.className = 'makeup-season-year';
    year.setAttribute('aria-hidden', 'true');
    year.textContent = '2027';
    const heading = document.createElement('h2');
    heading.id = 'makeup-season-title';
    heading.textContent = t('season.newYear.title');
    const message = document.createElement('div');
    message.id = 'makeup-season-message';
    for (const text of [t('season.newYear.thanks'), t('season.newYear.future')]) {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      message.append(paragraph);
    }
    const signature = document.createElement('p');
    signature.className = 'makeup-season-signature';
    signature.textContent = t('season.newYear.signature');
    const dismiss = document.createElement('button');
    dismiss.autofocus = true;
    dismiss.textContent = t('season.newYear.dismiss');
    form.append(close, year, heading, message, signature, dismiss);
    greeting.append(form);
    document.head.append(style);
    document.body.append(greeting);
    greeting.showModal();
    const expiration = setTimeout(() => greeting.close(), Math.max(0, expires - Date.now()));
    greeting.addEventListener('close', () => {
      clearTimeout(expiration);
      writePreference(key, 'dismissed');
      greeting.remove();
      style.remove();
    }, { once: true });
    return greeting;
  }
  let headerControl;
  if (theme) {
    const options = document.createElement('div');
    options.className = 'makeup-options';
    options.lang = locale;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'makeup-toggle';
    trigger.classList.toggle('makeup-toggle-active', !originalView);
    if (theme === 'xmas') {
      const artwork = document.createElement('img');
      artwork.className = 'makeup-xmas-trigger-image';
      artwork.alt = 'MAKEUP';
      artwork.src = 'data:image/webp;base64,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';
      trigger.append(artwork);
    } else {
      trigger.textContent = 'MAKEUP';
      const triggerIconPath = {
        ncold: 'M6 1v10M1.7 3.5l8.6 5M1.7 8.5l8.6-5M4.6 2l1.4 1.4L7.4 2M4.6 10l1.4-1.4L7.4 10',
        nspring: 'M2 9c0-5 3-7 8-7 0 5-2 8-7 8M1.5 10.5 7 5',
      }[theme];
      if (triggerIconPath) {
        trigger.insertAdjacentHTML('afterbegin',
          '<svg class="makeup-trigger-icon" viewBox="0 0 12 12" fill="none" stroke="currentColor" ' +
          'stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
          triggerIconPath + '"/></svg>');
      }
    }
    trigger.setAttribute('aria-controls', 'makeup-options-panel');
    const panel = document.createElement('div');
    panel.className = 'makeup-options-panel';
    panel.id = 'makeup-options-panel';
    panel.tabIndex = -1;
    let updateNotice;
    function fitPanel() {
      panel.style.removeProperty('--makeup-panel-offset');
      const bounds = panel.getBoundingClientRect();
      const offset = Math.max(8 - bounds.left, 0) - Math.max(bounds.right + 8 - document.documentElement.clientWidth, 0);
      panel.style.setProperty('--makeup-panel-offset', offset + 'px');
    }
    function closeOnPageScroll() {
      setOpen(false);
    }
    function setOpen(open) {
      trigger.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      resetViewPreview();
      if (open) {
        fitPanel();
        document.addEventListener('scroll', closeOnPageScroll, { passive: true });
      } else {
        document.removeEventListener('scroll', closeOnPageScroll);
      }
      updateNotice?.place();
    }
    window.addEventListener('resize', () => {
      if (!panel.hidden) fitPanel();
      updateNotice?.place();
    });
    trigger.addEventListener('click', () => setOpen(panel.hidden));
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (panel.hidden && !options.contains(event.target)) return;
      const noticeClosed = updateNotice?.closeIfOpen();
      if (!panel.hidden) setOpen(false);
      else if (!noticeClosed) return;
      trigger.focus({ preventScroll: true });
    });
    document.addEventListener('click', event => {
      if (savedDirectLinks) {
        const link = event.target.closest?.('a[href]');
        if (link) makeLinkDirect(link);
      }
      if (!panel.hidden && !options.contains(event.target)) setOpen(false);
    });
    const controls = document.createElement('section');
    controls.className = 'makeup-view-controls';
    function resetViewPreview() {
      updateSettingAvailability(currentView);
    }
    function hidePreviewOutsideViews(event) {
      if (!event.target.closest('.makeup-view-choice')) resetViewPreview();
    }
    controls.addEventListener('pointerover', hidePreviewOutsideViews);
    controls.addEventListener('focusin', hidePreviewOutsideViews);
    const viewHeading = document.createElement('h2');
    viewHeading.textContent = t('layout.heading');
    const layoutHeading = document.createElement('div');
    layoutHeading.className = 'makeup-layout-heading';
    const languageToggle = document.createElement('button');
    languageToggle.type = 'button';
    languageToggle.className = 'makeup-language-toggle';
    languageToggle.textContent = locale.toUpperCase();
    const nextLocale = locale === 'hu' ? 'en' : 'hu';
    languageToggle.title = t('settings.languageSwitch', {
      language: t(nextLocale === 'en' ? 'settings.languageEn' : 'settings.languageHu'),
    });
    languageToggle.setAttribute('aria-label', languageToggle.textContent + ' – ' + languageToggle.title);
    languageToggle.addEventListener('click', event => {
      if (!event.isTrusted || !writePreference(languageKey, nextLocale)) return;
      reloadWithMenu('language');
    });
    layoutHeading.append(viewHeading, languageToggle);
    controls.append(layoutHeading);
    const views = [
      ['covers', t('layout.covers'), '<path fill="currentColor" stroke="none" opacity=".7" d="M7 8h13v12H7zm0 17h13v12H7zm0 17h13v12H7z"/><path d="M27 9h66m-66 5h47m-47 4h59m-59 8h61m-61 5h44m-44 4h62m-62 8h66m-66 5h43m-43 4h58"/>'],
      ['list', t('layout.wideList'), '<path d="M7 9h86M7 14h75M7 19h85M7 28h86M7 33h73M7 38h86M7 46h86M7 51h80M7 56h86"/>'],
    ];
    const icon = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' + path + '</svg>';
    const menuRestoreKey = url => 'ncore-makeup-menu-restore:' + url.pathname + url.search;
    let restoreControl;
    try {
      restoreControl = sessionStorage.getItem(menuRestoreKey(location));
      sessionStorage.removeItem(menuRestoreKey(location));
    } catch {
      // The menu still works when the browser blocks session storage.
    }

    function rememberMenu(controlKey, destination = location) {
      try {
        sessionStorage.setItem(menuRestoreKey(destination), controlKey);
      } catch {
        // Navigation still works when the browser blocks session storage.
      }
    }

    function reloadWithMenu(controlKey) {
      rememberMenu(controlKey);
      location.reload();
    }

    function restoreMenu(controlKey, control) {
      if (controlKey !== restoreControl) return;
      requestAnimationFrame(() => {
        if (!panel.isConnected) return;
        setOpen(true);
        panel.getAnimations().forEach(animation => animation.finish());
        control.focus({ preventScroll: true });
      });
    }

    restoreMenu('language', languageToggle);

    const choices = document.createElement('div');
    choices.className = 'makeup-view-choices';
    for (const view of views) {
      const [key, title, symbol] = view;
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'makeup-toggle makeup-view-choice';
      choice.innerHTML = '<svg viewBox="0 0 100 62" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1" y="1" width="98" height="60" rx="4"/>' + symbol + '</svg><span></span>';
      choice.lastElementChild.textContent = title;
      choice.setAttribute('aria-pressed', String(currentView === key));
      choice.addEventListener('pointerenter', () => updateSettingAvailability(key));
      choice.addEventListener('focus', () => updateSettingAvailability(key));
      choice.addEventListener('click', event => {
        if (!event.isTrusted || currentView === key) return;
        if (!writePreference(viewKey, key)) return;
        reloadWithMenu('view:' + key);
      });
      restoreMenu('view:' + key, panel);
      choices.append(choice);
    }
    choices.addEventListener('pointerleave', resetViewPreview);
    choices.addEventListener('keydown', event => {
      if (event.key === 'Tab') resetViewPreview();
    });
    choices.addEventListener('focusout', event => {
      if (!choices.contains(event.relatedTarget)) resetViewPreview();
    });
    controls.append(choices);

    const watchHeading = document.createElement('h2');
    watchHeading.id = 'makeup-watch-heading';
    watchHeading.textContent = t('watch.heading');
    const watchChoices = document.createElement('div');
    watchChoices.className = 'makeup-watch-choices';
    watchChoices.setAttribute('role', 'group');
    watchChoices.setAttribute('aria-labelledby', watchHeading.id);

    for (const { label, name, query } of watchProviders) {
      const url = new URL('/torrents.php', location.origin);
      url.search = new URLSearchParams({
        mire: query,
        miben: 'name',
        tipus: 'all_own',
        miszerint: 'fid',
        hogyan: 'DESC',
      }).toString();
      setHash(url, watchTrendingHash, true);
      const choice = document.createElement('a');
      choice.className = 'makeup-watch-choice';
      choice.href = url.href;
      choice.setAttribute('aria-label', name);
      choice.title = name;
      if (watchTrending && params.get('mire')?.toUpperCase() === query) {
        choice.setAttribute('aria-current', 'page');
      }
      choice.textContent = label;
      if (savedWatchDiscovery) restoreMenu('watch:' + query, choice);
      watchChoices.append(choice);
    }
    watchChoices.addEventListener('click', event => {
      if (!event.isTrusted || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.altKey) return;
      const choice = event.target.closest('a');
      if (!choice || choice.href === location.href) return;
      const destination = new URL(choice.href);
      rememberMenu('watch:' + destination.searchParams.get('mire'), destination);
    });
    if (savedWatchDiscovery) controls.append(watchHeading, watchChoices);
    const settingsHeading = document.createElement('h2');
    settingsHeading.textContent = t('settings.heading');
    controls.append(settingsHeading);
    const infoIcon = icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v1"/>');
    const unavailableText = t('settings.unavailable');
    const settingRows = [];
    const tabs = document.createElement('div');
    tabs.className = 'makeup-settings-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', t('settings.categories'));
    const pages = document.createElement('div');
    pages.className = 'makeup-settings-pages';
    const settingTabs = new Map(), settingPages = new Map();
    function selectSettingsTab(key, { focus = false, persist = false } = {}) {
      for (const [id, button] of settingTabs) {
        const selected = id === key;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
        const page = settingPages.get(id);
        page.setAttribute('aria-hidden', String(!selected));
        page.inert = !selected;
      }
      if (persist && key !== savedTab && writePreference(settingsTabKey, key)) savedTab = key;
      if (focus) settingTabs.get(key)?.focus();
    }
    for (const [key, title, symbol] of [
      ['content', t('settings.filtersTab'), '<path d="M3 4h18l-7 8v7l-4 2v-9z"/>'],
      ['interface', t('settings.interfaceTab'), '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>'],
    ]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'makeup-settings-tab';
      button.id = 'makeup-settings-tab-' + key;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', 'makeup-settings-page-' + key);
      button.innerHTML = icon(symbol) + '<span></span>';
      button.lastElementChild.textContent = title;
      button.addEventListener('click', event => {
        if (event.isTrusted) selectSettingsTab(key, { persist: true });
      });
      button.addEventListener('keydown', event => {
        if (!event.isTrusted || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        selectSettingsTab(event.key === 'Home' ? 'content' : event.key === 'End' ? 'interface' :
          key === 'content' ? 'interface' : 'content', { focus: true, persist: true });
      });
      const page = document.createElement('div');
      page.className = 'makeup-settings-page';
      page.id = 'makeup-settings-page-' + key;
      page.setAttribute('role', 'tabpanel');
      page.setAttribute('aria-labelledby', button.id);
      settingTabs.set(key, button);
      settingPages.set(key, page);
      tabs.append(button);
      pages.append(page);
    }
    controls.append(tabs, pages);
    const settings = [
      [t('settings.releaseFilters'), savedReleaseFilters, releaseFiltersKey, 'releaseFilters', 'content', 'settings.releaseFiltersHint'],
      [t('settings.blocklist'), savedBlocklist, blocklistEnabledKey, 'blocklist', 'content', 'settings.blocklistHint'],
      [t('settings.hideCoverless'), savedHideCoverless, hideCoverlessKey, 'hideCoverless', 'content', 'settings.hideCoverlessHint'],
      [t('settings.hideSports'), savedHideSports, hideSportsKey, 'hideSports', 'content', 'settings.hideSportsHint'],
      [t('settings.watchDiscovery'), savedWatchDiscovery, watchDiscoveryKey, 'watchDiscovery', 'interface', 'settings.watchDiscoveryHint'],
      [t('settings.hideAds'), savedHideAds, hideAdsKey, 'hideAds', 'interface', 'settings.hideAdsHint'],
      [t('settings.directLinks'), savedDirectLinks, directLinksKey, 'directLinks', 'interface', 'settings.directLinksHint'],
      [t('settings.updateNotices'), savedUpdateNotices, updateNoticesKey, 'updateNotices', 'interface', 'settings.updateNoticesHint'],
    ];
    for (const [label, checked, key, capability, tab, hintKey] of settings) {
      const row = document.createElement('div');
      row.className = 'makeup-option-setting';
      const field = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      let applied = checked;
      input.checked = applied;
      // Native checkbox activation updates checked before click. Programmatic clicks can still produce change.
      input.addEventListener('click', event => {
        if (!event.isTrusted || input.disabled || !capabilities[capability]) {
          event.preventDefault();
          return;
        }
        if (!writePreference(key, input.checked)) {
          input.checked = applied;
          return;
        }
        applied = input.checked;
        if (key === hideSportsKey) {
          savedHideSports = input.checked;
          refreshSportsVisibility?.();
          return;
        }
        if (key === updateNoticesKey) {
          if (input.checked) updateNotice?.show(true);
          else updateNotice?.closeIfOpen();
          return;
        }
        reloadWithMenu('setting:' + key);
      });
      restoreMenu('setting:' + key, input);
      field.append(input, label);
      const hint = document.createElement('span');
      hint.id = 'makeup-option-hint-' + key;
      hint.hidden = true;
      hint.textContent = t(hintKey);
      input.setAttribute('aria-describedby', hint.id);
      field.title = hint.textContent;
      row.append(field, hint);
      const info = document.createElement('button');
      const tooltip = document.createElement('span');
      tooltip.id = 'makeup-option-info-' + key;
      tooltip.className = 'makeup-option-tooltip';
      tooltip.setAttribute('role', 'tooltip');
      tooltip.textContent = unavailableText;
      info.type = 'button';
      info.className = 'makeup-option-info';
      info.setAttribute('aria-label', t('settings.info', { label }));
      info.setAttribute('aria-describedby', tooltip.id);
      info.setAttribute('aria-expanded', 'false');
      info.innerHTML = infoIcon;
      info.addEventListener('click', () => {
        info.setAttribute('aria-expanded', String(info.getAttribute('aria-expanded') !== 'true'));
      });
      info.addEventListener('blur', () => info.setAttribute('aria-expanded', 'false'));
      row.append(info, tooltip);
      settingRows.push({ input, info, tooltip, capability });
      settingPages.get(tab).append(row);
    }
    const restoredTab = settings.find(([, , key]) => restoreControl === 'setting:' + key)?.[4];
    let savedTab = readPreference(settingsTabKey, 'content');
    // Session state can restore the displayed tab, but must not persist a preference.
    selectSettingsTab(restoredTab || (savedTab === 'interface' ? 'interface' : 'content'), { persist: !restoredTab });
    function updateSettingAvailability(view) {
      const available = viewCapabilities(view);
      for (const { input, info, tooltip, capability } of settingRows) {
        input.disabled = available[capability] === false;
        info.hidden = tooltip.hidden = !input.disabled;
      }
    }
    setOpen(false);
    const support = document.createElement('a');
    support.className = 'makeup-other-link';
    support.href = 'https://ko-fi.com/archttila';
    support.target = '_blank';
    support.rel = 'noopener noreferrer';
    support.innerHTML = '<span class="makeup-other-cup"><span class="makeup-cup-trail" aria-hidden="true"></span>' +
      // The cup path spans x=3 to 20, so center its 24-unit viewBox at x=11.5.
      icon('<path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 4h-2M3 21h15M8 3v3m4-3v3"/>')
        .replace('viewBox="0 0 24 24"', 'viewBox="-0.5 0 24 24"') +
      '</span><span class="makeup-other-support-text"><span></span><small></small></span>' +
      '<span class="makeup-other-open">' + icon('<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/>') + '<span></span></span>';
    support.querySelector('.makeup-other-support-text span').textContent = t('support.invitation');
    support.querySelector('small').textContent = t('support.mobile');
    support.querySelector('.makeup-other-open span').textContent = t('support.action');
    support.setAttribute('aria-haspopup', 'dialog');
    support.addEventListener('click', event => {
      if (!event.isTrusted) {
        event.preventDefault();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !HTMLDialogElement.prototype.showModal) return;
      event.preventDefault();
      setOpen(false);
      const dialog = document.createElement('dialog');
      dialog.className = 'makeup-support-dialog';
      dialog.lang = locale;
      dialog.dataset.makeupOptionsTheme = theme;
      dialog.setAttribute('aria-labelledby', 'makeup-support-title');
      dialog.innerHTML = '<div class="makeup-support-header"><h2 id="makeup-support-title"></h2><form method="dialog"><button class="makeup-toggle" autofocus></button></form></div>';
      dialog.querySelector('h2').textContent = t('support.heading');
      dialog.querySelector('button').textContent = t('common.close');
      const directLink = support.cloneNode(false);
      directLink.removeAttribute('aria-haspopup');
      directLink.removeAttribute('class');
      directLink.textContent = t('support.openKofi');
      const frame = document.createElement('iframe');
      frame.title = t('support.form');
      frame.referrerPolicy = 'no-referrer';
      frame.src = support.href + '/?hidefeed=true&widget=true&embed=true';
      dialog.append(frame, directLink);
      let pointerStartedOnBackdrop = false;
      const isBackdrop = event => {
        if (event.target !== dialog) return false;
        const bounds = dialog.getBoundingClientRect();
        return event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom;
      };
      dialog.addEventListener('pointerdown', event => {
        pointerStartedOnBackdrop = isBackdrop(event);
      });
      dialog.addEventListener('click', event => {
        if (pointerStartedOnBackdrop && isBackdrop(event)) dialog.close();
      });
      dialog.addEventListener('close', () => {
        dialog.remove();
        trigger.focus();
      }, { once: true });
      document.body.append(dialog);
      dialog.showModal();
    });
    const otherSection = document.createElement('section');
    otherSection.className = 'makeup-other-section';
    otherSection.setAttribute('aria-label', 'Makeup Extra');
    const projectUrl = 'https://github.com/hajosattila/ncore-makeup-extra';
    const github = document.createElement('a');
    github.href = projectUrl;
    github.target = support.target;
    github.rel = support.rel;
    github.title = 'GitHub';
    github.setAttribute('aria-label', github.title);
    github.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.18-.89-1.18-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.35-1.01.08-2.11 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.43 1.1.16 1.91.08 2.11.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.21c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';

    const changelog = document.createElement('a');
    changelog.href = projectUrl + '/blob/testing/' + (changelogFiles[locale] ?? changelogFiles.hu);
    changelog.target = support.target;
    changelog.rel = support.rel;
    changelog.title = t('changelog.heading');
    changelog.setAttribute('aria-label', changelog.title);
    changelog.innerHTML = icon('<path d="M3 12a9 9 0 1 1 2.65 6.36M3 6v6h6m3-5v5l3 2"/>');
    const otherLinks = document.createElement('div');
    otherLinks.className = 'makeup-other-links';
    otherLinks.append(changelog, github);

    const project = document.createElement('span');
    project.className = 'makeup-other-name';
    project.textContent = 'nCore Makeup Extra';
    const version = typeof GM_info !== 'undefined' && GM_info.script?.version;
    const versionLabel = document.createElement('a');
    versionLabel.href = changelog.href;
    versionLabel.target = changelog.target;
    versionLabel.rel = changelog.rel;
    versionLabel.title = t('changelog.heading');
    versionLabel.className = 'makeup-other-version';
    versionLabel.textContent = version ? 'v' + version + ' · Archttila' : 'Archttila';
    const mark = document.createElement('span');
    mark.className = 'makeup-other-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.innerHTML = '<svg viewBox="0 0 122 56" fill="currentColor" aria-hidden="true" focusable="false">' +
      '<g transform="translate(11 0) skewX(-12)">' +
      '<path d="M1 22h7v3q4-4 9-4c7 0 10 5 10 11v12h-8V33c0-4-1-6-4-6-4 0-6 3-6 7v10H1Z"/>' +
      '<path d="M31 17h8v4q4-5 9-5 6 0 9 5 4-5 11-5c7 0 11 5 11 13v15h-9V30c0-4-2-6-5-6-4 0-6 3-6 7v13h-9V30c0-4-2-6-5-6-4 0-6 3-6 7v13h-8Z"/>' +
      '<path class="makeup-logo-accent" d="M83 3h26v8H92v8h14v8H92v9h17v8H83Z"/>' +
      '</g><path class="makeup-logo-accent" d="M1 54Q40 43 107 49Q50 47 1 54Z"/></svg>';
    const brand = document.createElement('div');
    brand.className = 'makeup-other-brand';
    project.append(versionLabel);
    brand.append(mark, project);
    const meta = document.createElement('div');
    meta.className = 'makeup-other-meta';
    meta.append(brand, otherLinks);
    otherSection.append(meta, support);
    controls.append(otherSection);
    panel.append(controls);
    options.append(trigger, panel);

    function createUpdateNotice() {
      const categoryIcons = {
        feature: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8m-4-4h8"/>',
        improvement: '<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
        fix: '<path d="M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-4 3-3-3z"/>',
        change: '<path d="M4 12h16M12 4v16"/>',
      };
      const categoryLabels = {
        feature: t('changelog.feature'),
        improvement: t('changelog.improvement'),
        fix: t('changelog.fix'),
        change: t('changelog.change'),
      };
      // Markdown headings describe the source document, independently of the UI language.
      const sourceCategories = new Map([
        ['Új funkció', 'feature'], ['New feature', 'feature'],
        ['Finomítás', 'improvement'], ['Improvement', 'improvement'],
        ['Hibajavítás', 'fix'], ['Bug fix', 'fix'],
        ['Változás', 'change'], ['Change', 'change'],
      ]);
      function parseChangelog(language) {
        const entries = [];
        let release, category = 'change';
        for (const line of (embeddedChangelogs[language] ?? '').split(/\r?\n/)) {
          if (line.startsWith('## ')) {
            release = { title: line.slice(3), items: [], language };
            entries.push(release);
            category = 'change';
          } else if (line.startsWith('### ')) {
            category = sourceCategories.get(line.slice(4)) ?? 'change';
          } else if (release && line.startsWith('- ')) {
            release.items.push({ category, text: line.slice(2) });
          }
        }
        return entries;
      }
      let releases;
      const notice = document.createElement('section');
      notice.className = 'makeup-update-notice';
      notice.id = 'makeup-update-notice';
      notice.hidden = true;
      notice.lang = locale;
      notice.setAttribute('aria-label', t('changelog.notice'));
      notice.innerHTML = '<div class="makeup-update-head">' +
        icon('<path d="M3 12a9 9 0 1 1 2.65 6.36M3 6v6h6m3-5v5l3 2"/>') +
        '<strong></strong><span class="makeup-update-version"></span>' +
        '<button type="button" class="makeup-update-close">' +
        icon('<path d="m6 6 12 12M18 6 6 18"/>') + '</button></div>' +
        '<div class="makeup-update-body" tabindex="0" role="region"></div>' +
        '<div class="makeup-update-footer"><button type="button" aria-expanded="false"></button>' +
        '<a target="_blank" rel="noopener noreferrer" hidden>GitHub ↗</a></div>';
      const heading = notice.querySelector('strong');
      const body = notice.querySelector('.makeup-update-body');
      const close = notice.querySelector('.makeup-update-close');
      const expand = notice.querySelector('.makeup-update-footer button');
      const external = notice.querySelector('.makeup-update-footer a');
      close.setAttribute('aria-label', t('common.close'));
      body.setAttribute('aria-label', t('changelog.changes'));
      notice.querySelector('.makeup-update-version').textContent = version ? 'v' + version : '';
      external.href = changelog.href;
      options.append(notice);
      let frame = null, lastFrame = null, elapsed = 0;
      let expanded = false, automatic = false;
      const noticeDuration = 12000;
      const fadeDelay = 3000;
      function setNoticeOpacity(value) {
        notice.style.setProperty('opacity', String(value), 'important');
      }
      function stopAnimations() {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        lastFrame = null;
        elapsed = 0;
        setNoticeOpacity(1);
      }
      function place() {
        if (notice.hidden) return;
        const parent = panel.hidden ? options : panel;
        if (notice.parentElement !== parent) parent.append(notice);
        if (panel.hidden) {
          notice.style.removeProperty('--makeup-notice-offset');
          const bounds = notice.getBoundingClientRect();
          const offset = Math.max(8 - bounds.left, 0) - Math.max(bounds.right + 8 - document.documentElement.clientWidth, 0);
          notice.style.setProperty('--makeup-notice-offset', offset + 'px');
        }
        const top = notice.getBoundingClientRect().top;
        const available = window.innerHeight - top - 108;
        body.style.maxHeight = Math.max(70, Math.min(280, available)) + 'px';
      }
      function render() {
        body.replaceChildren();
        heading.textContent = expanded ? t('changelog.heading') : t('changelog.whatsNew');
        expand.textContent = expanded ? t('changelog.back') : t('changelog.full');
        expand.setAttribute('aria-expanded', String(expanded));
        external.hidden = !expanded;
        releases ??= parseChangelog(locale);
        const shown = expanded ? releases : releases.slice(0, 1);
        for (const entry of shown) {
          if (expanded) {
            const title = document.createElement('div');
            title.className = 'makeup-update-release';
            title.lang = entry.language;
            title.textContent = entry.title;
            body.append(title);
          }
          const groups = new Map();
          for (const item of entry.items) {
            if (!groups.has(item.category)) groups.set(item.category, []);
            groups.get(item.category).push(item.text);
          }
          for (const [category, texts] of groups) {
            const row = document.createElement('div');
            row.className = 'makeup-update-item';
            row.innerHTML = icon(categoryIcons[category]);
            const content = document.createElement('div');
            if (!expanded || category !== 'change') {
              const label = document.createElement('span');
              label.className = 'makeup-update-category';
              label.textContent = categoryLabels[category];
              content.append(label);
            }
            const list = document.createElement('ul');
            list.className = 'makeup-update-items';
            list.lang = entry.language;
            for (const text of texts) {
              const description = document.createElement('li');
              description.textContent = text;
              list.append(description);
            }
            content.append(list);
            row.append(content);
            body.append(row);
          }
        }
        body.scrollTop = 0;
        place();
      }
      function hide() {
        stopAnimations();
        notice.hidden = true;
        automatic = false;
        changelog.setAttribute('aria-expanded', 'false');
        versionLabel.setAttribute('aria-expanded', 'false');
      }
      function isNoticeActive() {
        return notice.matches(':hover') || notice.contains(document.activeElement);
      }
      function tick(now) {
        frame = null;
        if (notice.hidden || !automatic) return;
        if (document.hidden || isNoticeActive()) {
          syncPause();
          return;
        }
        if (lastFrame !== null) elapsed += Math.max(0, now - lastFrame);
        lastFrame = now;
        const opacity = 1 - Math.max(0, Math.min(1, (elapsed - fadeDelay) / (noticeDuration - fadeDelay)));
        setNoticeOpacity(opacity);
        if (elapsed >= noticeDuration) hide();
        else frame = requestAnimationFrame(tick);
      }
      function syncPause() {
        if (notice.hidden || !automatic) return;
        if (isNoticeActive()) {
          stopAnimations();
          return;
        }
        if (document.hidden) {
          if (frame !== null) cancelAnimationFrame(frame);
          frame = null;
          lastFrame = null;
          return;
        }
        if (frame === null) {
          lastFrame = null;
          frame = requestAnimationFrame(tick);
        }
      }
      function show(auto = false) {
        stopAnimations();
        expanded = false;
        automatic = auto;
        notice.hidden = false;
        changelog.setAttribute('aria-expanded', 'true');
        versionLabel.setAttribute('aria-expanded', 'true');
        render();
        if (auto) syncPause();
      }
      expand.addEventListener('click', () => {
        stopAnimations();
        automatic = false;
        expanded = !expanded;
        render();
      });
      close.addEventListener('click', () => { hide(); trigger.focus(); });
      for (const event of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
        notice.addEventListener(event, () => queueMicrotask(syncPause));
      }
      document.addEventListener('visibilitychange', syncPause);
      for (const link of [changelog, versionLabel]) {
        link.setAttribute('aria-controls', notice.id);
        link.setAttribute('aria-expanded', 'false');
        link.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          if (!notice.hidden && !automatic) hide();
          else show(false);
        });
      }
      function start() {
        if (!version) return;
        const savedVersion = readPreference(seenVersionKey, '');
        const previous = typeof savedVersion === 'string' && /^\d+(?:\.\d+)*$/.test(savedVersion)
          ? savedVersion : '';
        if (previous === version) return;
        const isNewer = (a, b) => {
          const left = a.split('.').map(Number), right = b.split('.').map(Number);
          for (let i = 0; i < Math.max(left.length, right.length); i++) {
            const diff = (left[i] || 0) - (right[i] || 0);
            if (diff) return diff > 0;
          }
          return false;
        };
        if (previous && !isNewer(version, previous)) return;
        writePreference(seenVersionKey, version);
        if (savedUpdateNotices && (previous || existingInstallation)) show(true);
      }
      return { place, start, show, closeIfOpen() { if (notice.hidden) return false; hide(); return true; } };
    }
    updateNotice = createUpdateNotice();
    requestAnimationFrame(() => {
      if (!options.isConnected) return;
      const greeting = openNewYearGreeting();
      if (greeting) greeting.addEventListener('close', () => updateNotice.start(), { once: true });
      else updateNotice.start();
    });
    headerControl = options;
  }
  if (theme) headerControl.dataset.makeupOptionsTheme = theme;
  if (isSpooky && infoBar) {
    headerControl.classList.add('makeup-spooky-header-options');
    infoBar.append(headerControl);
  } else if (spookyHeading) {
    headerControl.classList.add('makeup-spooky-options');
    spookyHeading.append(headerControl);
  } else if (infoBar && theme === 'brutecore') {
    headerControl.classList.add('makeup-info-options');
    infoBar.prepend(headerControl);
  } else if (header) {
    header.append(headerControl);
  } else {
    document.getElementById('main_all').prepend(headerControl);
  }

  if (!infoBar && originalView && theme === 'brutecore' && header) {
    const content = document.getElementById('main_tartalom') || document.getElementById('main_all');
    const alignOptions = () => {
      const headerRight = header.getBoundingClientRect().right;
      const contentRight = content.getBoundingClientRect().right;
      headerControl.style.right = Math.max(8, headerRight - contentRight + 8) + 'px';
    };
    const observer = new ResizeObserver(alignOptions);
    observer.observe(header);
    observer.observe(content);
    window.addEventListener('resize', alignOptions);
    alignOptions();
  }

  const isDefaultTheme = theme === 'default' || theme === 'ncold' || theme === 'nspring' || theme === 'xmas';

  if (originalView) return;
  if (isDetails) collapseThankYouList();

  const $list = isTorrents ? $('.box_torrent_all').first() : $();
  const $originalRows = $list.children('.box_torrent');

  const detailLink = 'a[href*="torrents.php?action=details"][title]';

  document.body.classList.add(isSpooky ? 'makeup-spooky' : 'makeup-wide');
  if (location.pathname === '/helpdesk.php') document.body.classList.add('makeup-helpdesk');
  if (location.pathname === '/profile.php') document.body.classList.add('makeup-profile');
  if (isDetails) document.body.classList.add('makeup-details');
  else if ($originalRows.length) document.body.classList.add('makeup-list');
  else document.body.classList.add('makeup-site-page');
  if (theme === 'xmas') document.body.classList.add('makeup-xmas');
  if (theme === 'brutecore') document.body.classList.add('makeup-brutecore');
  if (isDefaultTheme) document.body.classList.add('makeup-default');
  if (isSpooky && spookySitePages.includes(location.pathname)) document.body.classList.add('makeup-spooky-site');
  if (isSpooky && isRequests) document.body.classList.add('makeup-spooky-requests');
  if (isDefaultTheme || isSpooky) {
    if (isForum) document.body.classList.add('makeup-forum');
    if (isRequests && params.get('action') === 'details') {
      document.body.classList.add('makeup-request-details');
    }
  }

  if (location.pathname === '/upload.php') document.body.classList.add('makeup-upload');
  if (isDefaultTheme && (isTorrents && !isDetails || utilityPages.includes(location.pathname) ||
      ['/helpdesk.php', '/users.php', '/upload.php'].includes(location.pathname))) {
    document.body.classList.add('makeup-native-footer-height');
  }
  if ((isDefaultTheme || isSpooky || theme === 'brutecore') && utilityPages.includes(location.pathname)) {
    document.body.dataset.makeupUtilityPage = location.pathname.slice(1, -4);
  }

  const style = document.createElement('style');
  style.textContent = `
    [data-makeup-utility-page="wiki"] #wiki_left {
      box-sizing: border-box;
      width: calc(100% - min(25%, 220px) - 20px);
    }
    [data-makeup-utility-page="wiki"] #wiki_right {
      width: min(25%, 220px);
    }
    [data-makeup-utility-page="wiki"] #wiki_right input {
      max-width: 100%;
    }
    [data-makeup-utility-page="inbox"] :is(.pmlist, .no_pm, .pm_jobb, .pm_header_control, .pm_korabbi, .pm_also, .pm_header_sepa, .pm_sepa, .pm_reply_sepa, .reply_sepa, .reply_textarea) {
      box-sizing: border-box;
      width: stretch;
      max-width: 100%;
    }
    [data-makeup-utility-page="inbox"] .pmlist:has(> .pmlist_three) {
      display: grid;
      grid-template-columns: minmax(0, 80px) minmax(0, 130px) minmax(0, 1fr);
      gap: 8px;
      height: auto;
      min-height: 40px;
    }
    [data-makeup-utility-page="inbox"] .pmlist > :is(.pmlist_one, .pmlist_two, .pmlist_three) {
      width: auto;
      height: auto;
      margin-inline: 0;
      overflow-wrap: anywhere;
    }
    [data-makeup-utility-page="bookmarks"] #profil_left4 {
      width: calc(100% - min(25%, 200px) - 25px);
    }
    [data-makeup-utility-page="bookmarks"] #profil_right3 {
      width: min(25%, 200px);
    }
    [data-makeup-utility-page="bookmarks"] :is(#profil_left4, #profil_right3)
        :is(.userbox_fej, .userbox_fej2, .userbox_fej_mini, .userbox_fej_mini2, .lista_mini_fej) {
      background-repeat: no-repeat;
      background-size: 100% 100%;
    }
    [data-makeup-utility-page="bookmarks"] table:has(> :is(tbody, thead) > tr > .bookmark_1) {
      width: 100%;
    }
    [data-makeup-utility-page="bookmarks"] tr:has(> .bookmark_1) > td:nth-child(-n+2):has(~ .bookmark_1) {
      width: 1%;
      padding-inline: 8px;
      white-space: nowrap;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 {
      width: auto;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_2 {
      width: clamp(94px, 14vw, 148px);
    }
    [data-makeup-utility-page="bookmarks"] #profil_right3 input {
      box-sizing: border-box;
      max-width: 100%;
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 .bookmark_name {
      max-width: calc(100% - 44px);
    }
    [data-makeup-utility-page="bookmarks"] .bookmark_1 :is(a, nobr, .bookmark_name_txt),
    [data-makeup-utility-page="log"] :is(table#log, table:has(> tbody > #log_head), table:has(> tbody#log)) td:last-child {
      overflow-wrap: anywhere;
      white-space: normal;
    }
    [data-makeup-utility-page="log"] :is(table#log, table:has(> tbody > #log_head), table:has(> tbody#log)) {
      width: 100% !important;
    }
    [data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      box-sizing: border-box;
      width: calc(50% - 8px);
    }
    .makeup-spooky[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      width: calc(50% - 10px);
    }
    [data-makeup-utility-page="profile"] #profil_right .baratok_center {
      width: calc(100% - 70px);
      overflow-wrap: anywhere;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt) {
      position: relative;
      width: calc(50% - 20px);
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right .baratok_center {
      box-sizing: border-box;
      width: calc(100% - 60px);
      height: auto;
      min-height: 80px;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_block, .baratok_block_jelolt):has(.baratok_add, .baratok_del) .baratok_center {
      padding-inline-end: 26px;
    }
    .makeup-brutecore[data-makeup-utility-page="profile"] #profil_right :is(.baratok_add, .baratok_del) {
      inset: 7px 5px auto auto;
      margin: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-container] {
      box-sizing: border-box;
      width: 100% !important;
      max-width: 100% !important;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] .hnr_torrents[data-makeup-hnr-container]:has(> [data-makeup-hnr-columns="entry"]) {
      position: relative;
      border-bottom-color: transparent;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] .hnr_torrents[data-makeup-hnr-container]:has(> [data-makeup-hnr-columns="entry"])::after {
      content: '';
      position: absolute;
      inset: auto 6px -1px 0;
      border-bottom: 1px solid #1f0d03;
      pointer-events: none;
    }
    .makeup-spooky[data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] {
      margin-inline: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      width: 100% !important;
      height: auto;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] > * {
      box-sizing: border-box;
      height: auto;
      margin-inline: 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] > * {
      box-sizing: border-box;
      min-width: 0;
      flex: 0 0 var(--makeup-hnr-column);
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns] > :first-child {
      flex: 1 1 0;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] > :last-child {
      flex-basis: calc(var(--makeup-hnr-column) + var(--makeup-hnr-row-inset));
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim {
      width: 100%;
      table-layout: fixed;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim td:has(.alcim_bal, .alcim_jobb) {
      width: 8px;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="heading"] .alcim td:nth-child(2) > div {
      width: auto;
    }
    [data-makeup-utility-page="hitnrun"] [data-makeup-hnr-columns="entry"] .hnr_tname :is(a, nobr) {
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-profile {
      --makeup-hnr-columns: minmax(0, 1fr) repeat(7, minmax(0, 9.2%));
    }
    .makeup-default.makeup-profile
        :is(.hnr_torrents, table:has(> tbody > tr > .hnr_name)) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-default.makeup-profile
        :is(.box_alcimek_all, .box_alcimek_all_mini):has(.hnr_tname) {
      display: grid;
      grid-template-columns: var(--makeup-hnr-columns);
      width: 100%;
    }
    .makeup-default.makeup-profile
        :is(.box_alcimek_all, .box_alcimek_all_mini):has(.hnr_tname) :is(.alcim, [class^="hnr_t"]) {
      width: 100%;
      box-sizing: border-box;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl),
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl):has(> .hnr_name),
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) {
      display: grid;
      grid-template-columns: var(--makeup-hnr-columns);
      align-items: center;
    }
    .makeup-default.makeup-profile :is(.hnr_all, .hnr_all2, .hnr_hl) > [class^="hnr_"],
    .makeup-default.makeup-profile div:has(> .hnr_tname + .hnr_tstart) > [class^="hnr_t"] {
      width: auto;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .makeup-upload #main_tartalom table:has(> tbody > tr > .feltoltes_doboz) {
      width: 100%;
    }
    .makeup-upload #main_tartalom :is(#torrent_nev, #hasonlo_torrentek) {
      box-sizing: border-box;
      width: min(100%, 508px) !important;
    }
    .makeup-upload #main_tartalom #hasonlo_torrentek > * {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-upload #main_tartalom .feltoltes_lapoz {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 5px;
      width: auto;
      height: auto;
      min-height: 33px;
      margin: 30px auto 0;
    }
    .makeup-upload #main_tartalom .feltoltes_lapoz > :is(.upload_back, .upload_backin, .upload_next, .upload_nextin) {
      margin-inline: 0;
    }
    .makeup-list, .makeup-details {
      --makeup-cover: clamp(72px, 10vw, 128px);
      --makeup-type: 58px;
      --makeup-columns: minmax(0, 1fr) clamp(65px, 8vw, 100px)
                        clamp(55px, 7vw, 88px) repeat(3, clamp(22px, 4vw, 42px));
    }
    .makeup-wide {
      --makeup-site-width: 1160px;
      --makeup-site-gutter: 16px;
    }
    .makeup-wide :is(#container, #container_in) {
      width: 100%;
      table-layout: fixed;
      background-position: center top;
    }
    .makeup-wide #fej_fejlec {
      max-width: 100%;
    }
    .makeup-wide #main {
      background-position: center top;
    }
    .makeup-wide :is(#main_all, #menu_all, #infosav, #footer) {
      box-sizing: border-box;
      width: calc(100% - 2 * var(--makeup-site-gutter));
      max-width: var(--makeup-site-width);
      margin-inline: auto;
    }
    .makeup-default {
      /* The default frame has two 32 px edges in a 982 px texture. */
      --makeup-site-gutter: min(3.259vw, 40.44px);
    }
    .makeup-default:is(.makeup-list, .makeup-details) {
      --makeup-type: 54px;
    }
    .makeup-default.makeup-list .makeup-has-covers .makeup-group {
      padding-top: 3px;
    }
    .makeup-default.makeup-list .makeup-cover {
      min-width: 0;
      padding: 0 2px 3px;
    }
    .makeup-default.makeup-list .makeup-cover img:not([hidden]) {
      box-sizing: border-box;
      margin-bottom: 0;
      border: 1px solid #828282;
    }
    .makeup-default #container {
      max-width: calc(var(--makeup-site-width) + 2 * var(--makeup-site-gutter));
      background-size: 100% auto;
    }
    .makeup-xmas {
      --makeup-site-gutter: min(2.4vw, 23px);
      --makeup-request-border: #3b593b;
      --makeup-request-icon: #224622;
      --makeup-request-icon-alt: #244c24;
      /* The original red surround extends 1397 px from each edge of the green frame. */
      --makeup-xmas-surround-offset: calc(var(--makeup-site-width) / 2 + var(--makeup-site-gutter) + 698.5px);
      background:
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/xmas-surround-left.png")
          calc(50% - var(--makeup-xmas-surround-offset)) top repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/xmas-surround-right.png")
          calc(50% + var(--makeup-xmas-surround-offset)) top repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/xmas-page-tile.png")
          center top repeat;
    }
    .makeup-xmas #container {
      background:
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/xmas-frame-left.png")
          left top / var(--makeup-site-gutter) 54px repeat-y,
        url("https://raw.githubusercontent.com/hajosattila/ncore-makeup-extra/main/images/xmas-frame-right.png")
          right top / var(--makeup-site-gutter) 54px repeat-y,
        #173f17;
    }
    .makeup-default #main {
      background-size: 100% auto;
    }
    .makeup-default :is(#fej_csik_felso, #fej_fejlec, #menu_bg) {
      width: calc(100% - 2 * var(--makeup-site-gutter));
      max-width: var(--makeup-site-width);
      background-size: 100% 100%;
    }
    .makeup-default #fej_fejlec {
      height: auto;
      aspect-ratio: 918 / 132;
      background-repeat: no-repeat;
    }
    .makeup-default #menu_bg #menu_all {
      width: 100%;
    }
    .makeup-xmas :is(#fej_csik_felso, #menu_bg, #footer) {
      position: relative;
      isolation: isolate;
      background-image: none;
    }
    .makeup-xmas #fej_csik_felso {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/fej_csik_felso.png");
      --makeup-xmas-strip-slice: 43;
      --makeup-xmas-strip-height: 9px;
    }
    .makeup-xmas #menu_bg {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/menu_bg.png");
      --makeup-xmas-strip-slice: 44;
      --makeup-xmas-strip-height: 29px;
    }
    .makeup-xmas #footer {
      --makeup-xmas-strip: url("https://static.ncore.pro/styles/xmas/footer_bg.png");
      --makeup-xmas-strip-slice: 43;
      --makeup-xmas-strip-height: 28px;
    }
    .makeup-xmas :is(#fej_csik_felso, #menu_bg, #footer)::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      --makeup-xmas-strip-tail: clamp(0px, (100vw - var(--makeup-site-width)) / 2 - var(--makeup-site-gutter) - 8px, calc((var(--makeup-xmas-strip-slice) - 23) * 1px));
      --makeup-xmas-strip-edge: calc(var(--makeup-site-gutter) + var(--makeup-xmas-strip-tail));
      inset-inline: calc(-1 * var(--makeup-xmas-strip-edge));
      height: var(--makeup-xmas-strip-height);
      z-index: -1;
      pointer-events: none;
      border-image: var(--makeup-xmas-strip) 0 var(--makeup-xmas-strip-slice) fill / 0 var(--makeup-xmas-strip-edge);
    }
    .makeup-default #infosav {
      background-size: 100% 100%;
    }
    .makeup-default #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .lista_fej, .commentbox_fej, .box_forumtopic_all_fej) {
      background-repeat: no-repeat;
      background-size: 100% 100%;
    }
    .makeup-default #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .lista_fej:not(.makeup-browser-header)) {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      height: auto;
      min-height: 23px;
      padding-block: 3px;
    }
    .makeup-default:not(.makeup-native-footer-height) :is(#container, #container_in, #div_body) {
      height: auto;
    }
    .makeup-request-details #main {
      min-height: 0;
    }
    .makeup-default #div_body {
      background-size: calc(100% - 2 * var(--makeup-site-gutter)) auto;
    }
    .makeup-default #div_body_space {
      height: 36px;
    }
    .makeup-default #footer {
      padding-left: 0;
      background-size: 100% 100%;
    }
    .makeup-wide :is(#menu_all, #footer) {
      display: flex;
    }
    .makeup-wide #menu_center {
      box-sizing: border-box;
      display: flex;
      flex: 1;
      flex-wrap: wrap;
      justify-content: space-between;
      width: auto;
      height: auto;
      min-width: 0;
    }
    .makeup-wide #menu_center .menu_text {
      flex-shrink: 0;
    }
    .makeup-wide #infosav {
      display: flex;
    }
    .makeup-wide .infosav_c {
      display: flex;
      flex: 1;
      justify-content: space-between;
      min-width: 0;
    }
    .makeup-wide #infosav_adatok {
      width: auto;
    }
    .makeup-wide #infosav_extra {
      flex-shrink: 0;
    }
    .makeup-wide #footer_center {
      flex: 1;
      min-width: 0;
    }
    .makeup-site-page #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .box_forumtopic_all, .commentbox_all, #profile_top) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-site-page #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .box_forumtopic_all, .commentbox_all)
        > :is(.fobox_fej, .fobox_fej_alone, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t,
              .fobox_tartalom, .fobox_tartalom_alone, .fobox_lab, .fobox_lab_minimal,
              .lista_fej, .lista_fej_t, .lista_fej_b, .lista_lab, .box_forumtopic_all_fej,
              .forum_fobox_lab, .commentbox_fej, .commentbox_tartalom,
              .box_alcimek_all, .box_forum_all, .box_keresek_all, .box_toplista_all) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-helpdesk #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .commentbox_fej, .userbox_fej, .lista_mini_fej) {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-helpdesk #main_tartalom :is(.commentbox_fej, .commentbox_lab) {
      display: flex;
      align-items: center;
      height: auto;
      min-height: 34px;
      padding: 4px 15px;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] :is(select, .hsz_iconok, .hsz_textarea, .textarea_fancy) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] .hsz_iconok {
      overflow-x: auto;
    }
    .makeup-xmas.makeup-helpdesk form[name="helpdesk"] .hsz_textarea {
      background-size: 100% 100%;
    }
    .makeup-xmas.makeup-request-details :is(.keres_hatter, .keres_nev) {
      max-width: 100%;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      margin-block: 0;
      border-inline: 0;
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_doboz {
      width: clamp(110px, 20%, 180px);
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_box > input.beviteliMezo[type="text"] {
      box-sizing: border-box;
      width: min(100%, 508px);
    }
    .makeup-xmas.makeup-site-page #main_tartalom .feltoltes_box :is(textarea, select, iframe) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-xmas.makeup-site-page #main_tartalom :is(.box_alcimek_all:has(.box_users_varos), .box_felhasznalok:has(.box_telepules)) {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin-inline: 5px;
    }
    .makeup-xmas.makeup-site-page :is(.box_alcimek_all:has(.box_users_varos),
        .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules)) {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      align-items: center;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin: 0;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-xmas.makeup-site-page .box_alcimek_all:has(.box_users_varos) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules) {
      float: none;
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok :is(.box_nev_users, .box_rang, .box_regtime, .box_lastvisit, .box_telepules) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-xmas.makeup-site-page .box_felhasznalok:has(.box_telepules) .users_box_sepa {
      display: none;
    }
    .makeup-profile #profile_top {
      display: flex;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 32px;
    }
    .makeup-default.makeup-profile #profile_top {
      display: block;
      min-height: 24px;
      padding: 4px 8px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profile_top .profile_top_c {
      flex: 1;
      min-width: 0;
      height: auto;
      width: auto;
      padding-inline: 8px;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profil_right {
      --makeup-profile-stats: minmax(0, 1fr) repeat(5, clamp(46px, 7vw, 75px));
      display: flow-root;
      float: none;
      width: auto;
    }
    .makeup-profile #profil_right :is(.lista_mini_all, .profile_torrent_lenyilo_middle) {
      box-sizing: border-box;
      width: 100% !important;
    }
    .makeup-profile #profil_right :is(.lista_mini_fej, .userbox_fej) {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l),
    .makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2, .box_torrent):has(.box_profil_arany2, .box_profil_l2) {
      display: grid;
      grid-template-columns: 58px var(--makeup-profile-stats);
      align-items: center;
      box-sizing: border-box;
      width: 100%;
      height: auto;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim
        :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2, .box_torrent):has(.box_profil_arany2, .box_profil_l2) > .box_alap_img {
      position: static;
      box-sizing: border-box;
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      height: auto;
      margin: 0;
      padding: 2px;
      text-align: center;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) {
      display: grid;
      grid-column: 2 / -1;
      grid-row: 1;
      grid-template-columns: var(--makeup-profile-stats);
      align-items: center;
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 34px;
      margin: 0;
      padding: 0;
      border-inline-width: 0;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) > div:not(.users_box_sepa),
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) :is(.torrent_txt_mini, .torrent_txt_mini2, .box_nev_mini, .box_nev_mini2) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 5px;
      overflow-wrap: anywhere;
      white-space: normal;
      float: none;
    }
    .makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) :is(.torrent_txt_mini, .torrent_txt_mini2, .box_nev_mini, .box_nev_mini2) :is(a, nobr) {
      overflow-wrap: anywhere;
      white-space: normal;
    }
    .makeup-profile #profil_right :is(
      .box_alcimek_all:has(.box_profil_l), .box_alcimek_all_mini:has(.box_profil_l),
      .box_torrent_mini:has(.box_profil_l2), .box_torrent_mini2:has(.box_profil_l2), .box_torrent:has(.box_profil_l2),
      .box_torrent_all_mini:has(> .box_nagy_mini > .box_profil_l2)
    ) {
      --makeup-profile-stats: minmax(0, 1fr) repeat(3, clamp(34px, 5vw, 52px));
    }
    .makeup-profile #profil_right .box_torrent_all_mini:has(> .box_alap_img + .box_nagy_mini > .box_profil_l2) {
      display: grid;
      grid-template-columns: 58px var(--makeup-profile-stats);
      align-items: center;
      width: 100%;
    }
    .makeup-profile #profil_right .box_torrent_all_mini:has(> .box_alap_img + .box_nagy_mini > .box_profil_l2) > .box_alap_img {
      position: static;
      height: auto;
      grid-column: 1;
      margin: 0;
      text-align: center;
    }
    .makeup-profile #profil_right .box_torrent_all_mini > .box_nagy_mini:has(> .box_profil_l2) {
      grid-row: auto;
    }
    @media (max-width: 700px) {
      .makeup-profile #profil_left {
        float: none;
        max-width: 100%;
        margin: 0 auto 12px;
      }
    }
    .makeup-site-page {
      --makeup-request-columns: minmax(0, 1fr) 64px 60px 82px 90px 100px 100px;
      --makeup-forum-columns: minmax(0, 1fr) 80px 80px clamp(180px, 23vw, 290px);
    }
    .makeup-site-page .box_alcimek_all:has(.box_keres_nev),
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      display: grid;
      grid-template-columns: 58px var(--makeup-request-columns);
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev),
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      grid-template-columns: 54px var(--makeup-request-columns);
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev) + .box_keresek_all {
      margin-top: 2px;
    }
    .makeup-default.makeup-site-page .box_alcimek_all:has(.box_keres_nev) .alcim td:nth-child(2) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 20px;
      padding-block: 3px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) {
      border-block: 1px solid var(--makeup-request-border, #828282);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) {
      border: 0;
      box-shadow: inset -1px 0 var(--makeup-request-border, #828282);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) > .users_box_sepa {
      display: none;
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      display: grid;
      place-items: center;
      align-self: stretch;
      border-block: 0;
      background-color: var(--makeup-request-icon, #616161);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek:has(> .box_nagy2 > .box_nev_keres) > .box_alap_img {
      background-color: var(--makeup-request-icon-alt, #545454);
    }
    .makeup-default.makeup-site-page .box_torrent_keresek > .box_alap_img img {
      display: block;
      max-width: 100%;
    }
    .makeup-site-page .box_alcimek_all:has(.box_forum_tema):not(:has(.box_forum_indito)),
    .makeup-site-page .box_forum:has(.box_forum_tema_txt) {
      display: grid;
      grid-template-columns: 50px var(--makeup-forum-columns);
    }
    .makeup-site-page :is(.box_torrent_keresek:has(.box_nev_keres), .box_forum:has(.box_forum_tema_txt)) {
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 41px;
    }
    .makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres),
    .makeup-site-page .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      display: grid;
      grid-column: 2 / -1;
      grid-row: 1;
      align-items: center;
      box-sizing: border-box;
      min-width: 0;
      width: auto;
      height: auto;
      margin: 0;
      padding: 0;
      border-inline-width: 0;
      transition-property: background-color, border-color;
    }
    .makeup-site-page .box_torrent_keresek > :is(.box_nagy, .box_nagy2):has(.box_nev_keres) {
      grid-template-columns: var(--makeup-request-columns);
    }
    .makeup-site-page .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      grid-template-columns: var(--makeup-forum-columns);
    }
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img,
    .makeup-site-page .box_forum:has(.box_forum_tema_txt) > :is(.box_nagy_forum_left, .box_nagy2_forum_left) {
      position: static;
      grid-column: 1;
      grid-row: 1;
      box-sizing: border-box;
      width: auto;
      margin: 0;
    }
    .makeup-site-page .box_torrent_keresek:has(.box_nev_keres) > .box_alap_img {
      align-self: center;
      height: auto;
      text-align: center;
    }
    .makeup-site-page :is(.box_nev_keres, .box_kerve_keres, .box_pont_keres, .box_teljesitve_keres,
        .box_feltolto_keres, .box_ideje_keres, .box_kerte_keres, .box_forum_tema_txt,
        .box_forum_temak_txt, .box_forum_szoltak_txt, .box_forum_utolso_txt) {
      box-sizing: border-box;
      min-width: 0;
      width: auto;
      height: auto;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) {
      width: 100%;
      height: auto;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-site-page .box_alcimek_all:is(:has(.box_keres_nev), :has(.box_forum_tema):not(:has(.box_forum_indito))) .alcim td:nth-child(2) > div {
      width: auto;
    }
    .makeup-site-page .forum_oldalnev {
      width: auto;
      max-width: 65%;
    }
    .makeup-site-page .forum_kedvencek {
      float: right;
      width: auto;
    }
    .makeup-forum #main_tartalom :is(.fobox_fej, .lista_fej, .commentbox_fej, .box_forumtopic_all_fej) {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 23px;
      padding-block: 3px;
      margin-inline: 0;
      background-size: 100% 100%;
    }
    .makeup-forum :is(.fobox_tartalom, .forum_fobox_lab, .hsz_block) {
      display: flow-root;
      overflow-wrap: anywhere;
    }
    .makeup-forum :is(.forum_pager, .forum_newtopic),
    .makeup-forum :is(.forum_oldalnev, .forum_kedvencek) {
      max-width: 100%;
      width: auto;
    }
    .makeup-forum .forum_newtopic {
      float: right;
    }
    .makeup-forum .forum_stuff {
      height: auto;
      min-height: 12px;
    }
    .makeup-forum .box_forum_all {
      width: 100%;
      margin-inline: 0;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) {
      display: grid;
      grid-template-columns: 50px var(--makeup-forum-columns);
      height: auto;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) > div {
      min-width: 0;
      margin: 0;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    .makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim td:nth-child(2) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      min-height: 20px;
      padding-block: 3px;
      line-height: 14px;
      overflow-wrap: anywhere;
    }
    .makeup-forum .box_forum:has(.box_forum_tema_txt) {
      border-block: 1px solid #828282;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_left, .box_nagy2_forum_left) {
      display: grid;
      place-items: center;
      height: auto;
      border-block: 0;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_left, .box_nagy2_forum_left) > div {
      float: none;
      margin: 0;
    }
    .makeup-forum .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      border: 0;
      box-shadow: inset -1px 0 #828282;
    }
    .makeup-forum .box_forum_indito_txt {
      box-sizing: border-box;
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-forum .box_forum_tema_txt2 {
      margin-top: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_bal {
      width: min(168px, 24%);
      margin: 0 10px 0 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_all,
    .makeup-spooky.makeup-details .hsz_jobb_all {
      display: flow-root;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb {
      float: none;
      width: auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_ico {
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3px 8px;
      min-height: 31px;
      height: auto;
      box-sizing: border-box;
      padding: 4px 8px;
      margin: 0;
      background-size: 100% 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_txt {
      flex: 1 1 140px;
      min-width: 0;
      width: auto;
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_date {
      margin: 0 0 0 auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_felso_thumbs {
      order: 1;
      margin: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_jobb_comment {
      margin-inline: 0;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar_also, .hr_stuff, .hsz_iconok, .hsz_textarea, .textarea_fancy),
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar, .hsz_jobb_comment) :is(img, iframe, video) {
      box-sizing: border-box;
      max-width: 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hsz_avatar, .hsz_jobb_comment) img {
      height: auto;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hr_stuff {
      width: 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) :is(.hr_stuff, .hsz_avatar_also) {
      background-size: 100% 100%;
    }
    :is(.makeup-forum, .makeup-xmas:where(.makeup-details)) .hsz_iconok {
      overflow-x: auto;
    }
    .makeup-site-page .news_block_left {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-site-page .news_block_left:has(~ .news_block_right) {
      width: calc(100% - 252px);
    }
    .makeup-site-page .news_block_right {
      box-sizing: border-box;
      float: right;
      width: 218px;
      margin-left: 0;
    }
    .makeup-site-page .news_block_left .news_right2 {
      width: 100%;
    }
    .makeup-site-page .news_block_left .news_right {
      width: calc(100% - 85px);
    }
    .makeup-site-page #wiki_left:has(~ #wiki_right) {
      box-sizing: border-box;
      width: calc(100% - 244px);
      margin-right: 0;
    }
    .makeup-site-page #wiki_right {
      box-sizing: border-box;
      float: right;
      width: 220px;
      margin-left: 0;
    }
    @media (max-width: 1000px) {
      .makeup-wide #menu_all {
        height: auto;
      }
    }
    @media (max-width: 850px) {
      .makeup-site-page {
        --makeup-request-columns: minmax(0, 1fr) 46px 42px 65px 70px 82px 72px;
        --makeup-forum-columns: minmax(0, 1fr) 58px 60px clamp(125px, 25vw, 220px);
      }
    }
    @media (max-width: 720px) {
      .makeup-site-page .news_block_left:has(~ .news_block_right),
      .makeup-site-page :is(.news_block_right, #wiki_left:has(~ #wiki_right), #wiki_right) {
        float: none;
        width: 100%;
      }
    }
    .makeup-list :is(#torrents1, #torrents2), .makeup-list .makeup-browser,
    .makeup-details #main_tartalom > :is(.fobox_all, .fobox_all_alone) {
      width: 100%;
    }
    .makeup-list :is(#torrents1, #torrents2) > :is(.fobox_tartalom, .fobox_fej, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t, .fobox_lab),
    .makeup-list .makeup-browser > :is(.lista_fej, .lista_fej_t, .lista_fej_b, .box_alcimek_all, .box_torrent_all, .lista_lab),
    .makeup-details #main_tartalom :is(.fobox_fej, .fobox_fej_t, .fobox_fej_b, .fobox_tartalom_t, .fobox_tartalom, .fobox_tartalom_alone, .fobox_lab) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-list #torrents1 #kategoriak div[id$="_resz"]:has(> table),
    .makeup-list #torrents1 #kategoriak div[id$="_resz"] > table {
      margin-inline: auto;
    }
    .makeup-list #torrents1 table, .makeup-details #main_tartalom img {
      max-width: 100%;
    }
    .makeup-details #main_tartalom :is(.fobox_tartalom, .torrent_leiras) {
      overflow-wrap: anywhere;
    }
    .makeup-details #main_tartalom .torrent_leiras {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-details :is(.commentbox_all, .commentbox_fej, .commentbox_tartalom) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-wide.makeup-details:not(.makeup-default) .commentbox_fej {
      display: flex;
      align-items: center;
      min-height: 22px;
      height: auto;
      padding: 3px 12px;
      background: #303134;
      border-inline-start: 4px solid #84bd00;
    }
    .makeup-xmas #main_tartalom .commentbox_fej {
      display: flex;
      align-items: center;
      min-height: 23px;
      height: auto;
      padding-block: 3px;
    }
    .makeup-default.makeup-details #main_tartalom :is(.hsz_block, .hsz_jobb_all) {
      display: flow-root;
    }
    .makeup-default.makeup-details #main_tartalom :is(.hsz_jobb_all, .hsz_jobb) {
      float: none;
      width: auto;
    }
    .makeup-default.makeup-details #main_tartalom .hsz_jobb_comment {
      overflow-wrap: anywhere;
    }
    .makeup-default.makeup-details #main_tartalom .hsz_block + .hr_stuff {
      width: 100%;
      background-size: 100% 100%;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 2px 12px;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      height: auto;
      min-height: 23px;
      margin: 0 0 10px;
      padding: 3px 6px;
      text-align: left;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_txt {
      width: auto;
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_date {
      margin: 0 0 0 auto;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb_felso .hsz_jobb_felso_thumbs {
      order: 1;
      margin: 0;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb .hsz_jobb_comment {
      margin-top: 0;
    }
    .makeup-details:not(.makeup-default) .hsz_jobb {
      display: flow-root;
      float: none;
      width: auto;
    }
    .makeup-list .makeup-browser:not(.makeup-has-covers) {
      --makeup-cover: 0px;
      --makeup-uploader: 100px;
    }
    .makeup-list .makeup-browser .box_alcimek_all,
    .makeup-details #otherlist .box_alcimek_all_mini {
      display: grid;
      grid-template-columns: var(--makeup-type) var(--makeup-columns);
      height: auto;
    }
    .makeup-list .makeup-browser .box_alcimek_all {
      grid-template-columns: var(--makeup-type) var(--makeup-columns) var(--makeup-uploader, 0px);
    }
    .makeup-list .makeup-has-covers .box_alcimek_all {
      grid-template-columns: var(--makeup-cover) var(--makeup-type) var(--makeup-columns);
    }
    .makeup-list .makeup-browser .box_alcimek_all > div,
    .makeup-details #otherlist .box_alcimek_all_mini > div {
      box-sizing: border-box;
      min-width: 0;
      margin: 0;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist) .alcim :is(td:first-child, td:last-child) {
      width: 8px;
    }
    :is(.makeup-list .makeup-browser .box_alcimek_all, .makeup-details #otherlist .box_alcimek_all_mini) .alcim td:nth-child(2) > div {
      width: auto;
    }
    .makeup-wide-list .makeup-group {
      grid-template-columns: minmax(0, 1fr);
    }
    .makeup-wide-list .makeup-cover {
      display: none;
    }
    .makeup-group {
      display: grid;
      grid-template-columns: var(--makeup-cover) minmax(0, 1fr);
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-cover {
      padding-top: 3px;
    }
    .makeup-list:not(.makeup-default, .makeup-spooky) .makeup-has-covers .makeup-entry .box_alap_img {
      align-self: start;
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-entry .box_alap_img :is(a, img) {
      display: block;
    }
    .makeup-list:not(.makeup-default) .makeup-has-covers .makeup-entry .box_alap_img > :is(a, img) {
      margin-inline-start: 2px;
    }
    .makeup-cover img:not([hidden]) {
      display: block;
      width: 100%;
      height: auto;
      margin-bottom: 6px;
    }
    .makeup-group[hidden], .makeup-entry[hidden], .makeup-empty[hidden] {
      display: none;
    }
    .makeup-list .makeup-entry > .box_torrent,
    .makeup-details #otherlist :is(.box_torrent_mini, .box_torrent_mini2) {
      display: grid;
      grid-template-columns: var(--makeup-type) minmax(0, 1fr);
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-list .makeup-entry :is(.box_nagy, .box_nagy2),
    .makeup-details #otherlist .box_nagy_mini {
      display: grid;
      align-items: center;
      grid-template-columns: var(--makeup-columns);
      box-sizing: border-box;
      padding: 0;
      margin: 0;
      width: auto;
      height: auto;
      min-width: 0;
    }
    .makeup-list .makeup-browser:not(.makeup-has-covers) .makeup-entry :is(.box_nagy, .box_nagy2) {
      grid-template-columns: var(--makeup-columns) var(--makeup-uploader);
    }
    :is(.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2), .makeup-details #otherlist .box_nagy_mini) > div {
      width: auto;
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .users_box_sepa {
      display: none;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .box_alap_img {
      position: static;
      box-sizing: border-box;
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      height: auto;
      padding: 2px;
      margin: 0;
      text-align: center;
    }
    .makeup-default.makeup-list .makeup-entry > .box_torrent,
    .makeup-default.makeup-details #otherlist :is(.box_torrent_mini, .box_torrent_mini2) {
      box-sizing: border-box;
      border: 1px solid #828282;
    }
    .makeup-default.makeup-list .makeup-entry > .box_torrent > :is(.box_nagy, .box_nagy2),
    .makeup-default.makeup-details #otherlist .box_nagy_mini {
      border: 0;
    }
    .makeup-default :is(.makeup-entry, #otherlist) .box_alap_img {
      display: grid;
      place-items: center;
      align-self: stretch;
      min-width: 0;
      padding-inline: 1px;
      border-width: 0 1px 0 0;
    }
    .makeup-default .makeup-entry .box_alap_img {
      align-items: start;
      background-color: #616161;
    }
    .makeup-default .makeup-entry .box_torrent:has(> .box_nagy2) > .box_alap_img {
      background-color: #545454;
    }
    :is(.makeup-list .makeup-entry, .makeup-details #otherlist) .box_alap_img img {
      max-width: 100%;
      vertical-align: middle;
    }
    .makeup-brutecore.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2) {
      border-right: 2px solid transparent;
    }
    .makeup-brutecore.makeup-list .makeup-entry :is(.box_nagy, .box_nagy2):hover {
      border-right-color: #84bd00;
    }
    .makeup-list .makeup-entry .tabla_szoveg {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 4px 5px;
    }
    .makeup-list .makeup-entry .makeup-status-icons {
      display: flex;
      flex: none;
      align-items: center;
      gap: 4px;
      margin-inline-start: auto;
    }
    .makeup-spooky.makeup-list .makeup-entry :has(> .tabla_szoveg + .makeup-status-icons) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) max-content;
    }
    .makeup-spooky.makeup-list .makeup-entry .tabla_szoveg {
      grid-column: 1;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons {
      grid-column: 2;
      grid-row: 1;
      align-self: center;
      flex-direction: row-reverse;
      min-inline-size: 48px;
      padding-inline-end: 5px;
      margin-inline-start: 0;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons > :not(.torrent_hidden) {
      scale: 0.9;
    }
    .makeup-list .makeup-entry .makeup-status-icons > .torrent_new {
      order: -1;
    }
    .makeup-spooky.makeup-list .makeup-entry .makeup-status-icons > .torrent_new {
      order: 1;
    }
    .makeup-list .makeup-entry .makeup-status-icons > * {
      flex: none;
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_konyvjelzo, .torrent_konyvjelzo2) {
      flex: none;
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2),
    .makeup-details #otherlist .box_txt_ownfree {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 5px;
      overflow: visible;
    }
    .makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2) {
      flex: 1;
      padding: 0;
    }
    :is(.makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2), .makeup-details #otherlist .box_txt_ownfree) :is(a, nobr) {
      white-space: normal;
      overflow-wrap: anywhere;
      max-width: 100%;
    }
    :is(.makeup-list .makeup-entry :is(.torrent_txt, .torrent_txt2), .makeup-details #otherlist .box_txt_ownfree) a[href*="action=details"] {
      font-size: 13px;
      line-height: 1.35;
    }
    .makeup-details #otherlist {
      box-sizing: border-box;
    }
    .makeup-details #otherlist :is(.lista_mini_all, .box_torrent_all, .box_alcimek_all_mini, .box_torrent_mini, .box_torrent_mini2),
    .makeup-details #otherlist :has(.lista_mini_all, .box_alcimek_all_mini, .box_torrent_mini, .box_torrent_mini2) {
      box-sizing: border-box;
      width: 100% !important;
      max-width: 100% !important;
      margin-inline: 0 !important;
      padding-inline: 0 !important;
    }
    .makeup-details #otherlist table:not(.alcim) {
      border-spacing: 0 !important;
    }
    .makeup-details #otherlist .lista_mini_fej {
      background-repeat: no-repeat !important;
      background-size: 100% 100% !important;
    }
    .makeup-details #otherlist,
    .makeup-details:not(.makeup-default) .hsz_jobb_felso {
      position: relative;
      left: var(--makeup-panel-offset, 0px);
      right: auto;
      width: var(--makeup-panel-width, 100%) !important;
      max-width: none;
      margin-inline: 0 !important;
    }
    .makeup-details #otherlist :is(.box_nagy_mini, .box_nev_mini_ownfree, .box_txt_ownfree, .box_nev_ownfree) {
      width: auto !important;
    }
    .makeup-details #otherlist .box_nev_ownfree {
      text-align: left;
    }
    .makeup-list .makeup-entry :is(.torrent_lenyilo, .torrent_lenyilo2) {
      margin: 0;
    }
    .makeup-list .makeup-entry :is(.torrent_lenyilo_lehetoseg, .torrent_lenyilo_tartalom, .torrent_leiras, .hr_stuff) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-list .makeup-entry .torrent_lenyilo_tartalom {
      overflow-x: auto;
    }
    .makeup-list .makeup-entry .torrent_lenyilo_tartalom .banner {
      zoom: 50%;
    }
    .makeup-spooky {
      --makeup-spooky-extra: clamp(0px, calc(100vw - 1007px), 253px);
      --makeup-spooky-panel-width: calc(907px + var(--makeup-spooky-extra));
      /* Match the width of the painted frame to the panels while keeping the artwork's height. */
      background-size: calc(1700px + var(--makeup-spooky-extra) * 1.8743) 1076px;
    }
    .makeup-spooky #main_all {
      width: calc(975px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #main {
      width: calc(973px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #menu_bg {
      width: calc(768px + var(--makeup-spooky-extra) * .847);
      padding-left: calc(135px + var(--makeup-spooky-extra) * .149);
    }
    .makeup-spooky #infosav {
      width: calc(740px + var(--makeup-spooky-extra) * .816);
      padding-left: calc(140px + var(--makeup-spooky-extra) * .154);
    }
    .makeup-spooky #infosav_adatok {
      width: calc(580px + var(--makeup-spooky-extra) * .816);
    }
    .makeup-spooky #footer_bg {
      width: calc(947px + var(--makeup-spooky-extra));
      background-size: 100% 100%;
    }
    .makeup-spooky #footer_center {
      width: calc(747px + var(--makeup-spooky-extra));
    }
    .makeup-spooky #main_tartalom :is(.fobox_fej, .fobox_fej_alone, .fobox_lab, .fobox_lab_alone, .commentbox_fej, .commentbox_lab, .lista_fej) {
      background-size: 100% auto;
    }
    .makeup-spooky #main_tartalom :is(.fobox_tartalom, .fobox_tartalom_alone, .commentbox_tartalom) {
      background-size: 100% auto;
    }
    .makeup-spooky-site #main_tartalom {
      width: var(--makeup-spooky-panel-width);
      margin-inline: auto;
    }
    .makeup-spooky-site #main_tartalom > :is(.userbox_all, .lista_mini_all) {
      box-sizing: border-box;
      width: 100%;
    }
    .makeup-spooky-site #main_tartalom .feltoltes_doboz {
      width: 180px;
    }
    .makeup-spooky-site #main_tartalom .feltoltes_box > input.beviteliMezo[type="text"] {
      box-sizing: border-box;
      width: min(100%, 508px);
    }
    .makeup-spooky-site #main_tartalom .feltoltes_box :is(textarea, select, iframe) {
      box-sizing: border-box;
      max-width: 100%;
    }
    .makeup-spooky-site #main_tartalom :is(.box_alcimek_all:has(.box_users_varos), .box_felhasznalok:has(.box_telepules)) {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin-inline: 5px;
    }
    .makeup-spooky-site :is(.box_alcimek_all:has(.box_users_varos),
        .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules)) {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      align-items: center;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) > div {
      box-sizing: border-box;
      width: auto;
      height: auto;
      margin: 0;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim {
      width: 100%;
      table-layout: fixed;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky-site .box_alcimek_all:has(.box_users_varos) .alcim td:nth-child(2) > div {
      width: auto;
      overflow-wrap: anywhere;
    }
    .makeup-spooky-site .box_felhasznalok :is(.box_nagy_users, .box_nagy2_users):has(.box_telepules) {
      float: none;
      width: 100%;
      height: auto;
      min-height: 34px;
    }
    .makeup-spooky-site .box_felhasznalok :is(.box_nev_users, .box_rang, .box_regtime, .box_lastvisit, .box_telepules) {
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 4px 6px;
      overflow-wrap: anywhere;
    }
    .makeup-spooky-site .box_felhasznalok:has(.box_telepules) .users_box_sepa {
      display: none;
    }
    .makeup-spooky.makeup-profile #profile_top {
      min-height: 0;
      padding: 5px 10px;
      line-height: 1.4;
    }
    .makeup-spooky.makeup-profile #profile_top .profile_top_c {
      padding-inline: 0;
    }
    .makeup-spooky.makeup-profile #profil1 > .fobox_tartalom:has(> #profil_left + #profil_right) {
      display: grid;
      grid-template-columns: 274px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
      padding: 6px 14px 14px;
    }
    .makeup-spooky.makeup-profile #profil1 :is(#profil_left, #profil_right) {
      float: none;
      width: auto;
      min-width: 0;
      margin: 0;
    }
    .makeup-spooky.makeup-profile #profil_avatar img {
      max-width: 100%;
      height: auto;
    }
    .makeup-spooky.makeup-profile #profil_left .userbox_tartalom_mini:has(> :is(.profil_jobb_elso, .profil_jobb_elso2)) {
      display: grid;
      grid-template-columns: 60px minmax(0, 1fr);
      column-gap: 8px;
      align-items: baseline;
      overflow-wrap: anywhere;
    }
    .makeup-spooky.makeup-profile #profil_left .userbox_tartalom_mini:has(> .profil_jobb_elso2) {
      grid-template-columns: 140px minmax(0, 1fr);
    }
    .makeup-spooky.makeup-profile #profil_left :is(.profil_jobb_elso, .profil_jobb_elso2) {
      float: none;
      width: auto;
    }
    .makeup-spooky.makeup-profile #profil_left .profil_jobb_valaszto {
      grid-column: 1 / -1;
      margin: 3px 0;
    }
    .makeup-spooky.makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l),
    .makeup-spooky.makeup-profile #profil_right :is(.box_torrent_mini, .box_torrent_mini2):has(.box_profil_arany2, .box_profil_l2) {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-profile #profil_right .box_alcimek_all_mini:has(.box_profil_arany, .box_profil_l) > div {
      height: auto;
    }
    .makeup-spooky.makeup-profile #profil_right :is(.box_alcimek_all, .box_alcimek_all_mini):has(.box_profil_arany, .box_profil_l) .alcim :is(td:first-child, td:last-child),
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) > .users_box_sepa {
      display: none;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2)
        > :is(.box_profil_nev2, .box_profil_d2, .box_profil_s2, .box_profil_l2) {
      grid-row: 1;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_nev2 {
      grid-column: 1;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_d2 {
      grid-column: 2;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_s2 {
      grid-column: 3;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > .box_profil_l2 {
      grid-column: 4;
    }
    .makeup-spooky.makeup-profile #profil_right .box_nagy_mini:has(> .box_profil_l2) > div:empty:not([class^="box_profil_"]) {
      display: none;
    }
    .makeup-spooky.makeup-profile #profil_right .box_alcimek_all_mini:has(.box_profil_l) .box_profil_tipus {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-site-page #main_all #main_tartalom :is(.fobox_all, .fobox_all_alone, .lista_all, .commentbox_all) {
      width: var(--makeup-spooky-panel-width);
    }
    .makeup-spooky.makeup-site-page #main_all #main_tartalom .box_forumtopic_all {
      width: calc(var(--makeup-spooky-panel-width) + 15px);
    }
    .makeup-spooky.makeup-site-page #main_tartalom :is(.fobox_fej, .fobox_fej_alone) {
      min-height: 40px;
      background-size: 100% auto;
    }
    .makeup-spooky.makeup-site-page {
      --makeup-forum-columns: minmax(0, 1fr) 78px 92px 245px;
      --makeup-request-columns: minmax(0, 1fr) 76px 60px 86px 104px 104px 90px;
    }
    .makeup-spooky.makeup-forum #main_tartalom :is(.fobox_fej, .lista_fej, .fobox_lab) {
      background-size: 100% 100%;
      background-repeat: no-repeat;
    }
    .makeup-spooky.makeup-forum .lista_all:has(.box_forum_tema) {
      background-color: #000;
    }
    .makeup-spooky.makeup-forum .lista_all:has(.box_forum_tema) > .lista_lab {
      height: 7px;
      background: url(https://static.ncore.pro/styles/spooky/fobox_lab.png) center / 100% 100% no-repeat;
    }
    .makeup-spooky.makeup-forum :is(.box_forum_utolso, .box_forum_utolso_txt) {
      text-align: right;
      padding-inline: 8px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_block:has(> .hsz_bal + .hsz_jobb_all) {
      display: grid;
      grid-template-columns: min(160px, 24%) minmax(0, 1fr);
      column-gap: 8px;
      margin-inline: 4px;
      overflow-wrap: anywhere;
      align-items: start;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_block > .hsz_bal {
      width: 100%;
      margin: 0;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb_felso {
      min-height: 0;
      padding: 2px 0 6px;
      margin-bottom: 8px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb_felso .hsz_jobb_felso_txt {
      flex: 1 1 140px;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) .hsz_jobb .hsz_jobb_comment {
      margin-inline: 0;
      margin-top: 0;
    }
    .makeup-spooky:is(.makeup-forum, .makeup-details) :is(.hsz_jobb_edit, .hsz_jobb_edit_last) {
      margin-inline-start: 0;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .szerkesztes_box > table,
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .hsz_textarea {
      width: 100%;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .textarea_fancy {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .hsz_iconok_table {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] > center {
      display: flex;
      justify-content: flex-end;
      padding: 14px 5px 4px;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] > center > br {
      display: none;
    }
    .makeup-spooky.makeup-forum form[name="uj_hozzaszolas"] .g_mehet {
      display: block;
      border: 0;
      padding: 0;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      cursor: pointer;
    }
    .makeup-spooky.makeup-forum .forum_fobox_lab {
      background-size: 100% 100% !important;
      background-repeat: no-repeat !important;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) {
      width: 100%;
      margin-inline: 0;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) > div {
      box-sizing: border-box;
      height: auto;
    }
    .makeup-spooky.makeup-forum .box_alcimek_all:has(.box_forum_tema) .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky.makeup-forum .box_forum:has(.box_forum_tema_txt) {
      margin-inline: 0;
      border-block: 0;
      border-bottom: 1px solid #1f0d03;
    }
    .makeup-spooky.makeup-forum .box_forum > :is(.box_nagy_forum_right, .box_nagy2_forum_right) {
      box-shadow: none;
    }
    .makeup-spooky.makeup-forum .box_forum_tema_txt2,
    .makeup-spooky.makeup-forum .hsz_jobb_felso {
      width: 100%;
    }
    .makeup-spooky-requests #main_tartalom :is(.box_alcimek_all:has(.box_keres_nev), .box_keresek_all) {
      width: auto;
      margin-inline: 5px 3px;
    }
    .makeup-spooky-requests .box_alcimek_all:has(.box_keres_nev) {
      height: auto;
    }
    .makeup-spooky-requests .box_torrent_keresek:has(.box_nev_keres) {
      margin-inline: 0;
    }
    .makeup-spooky-requests .box_torrent_keresek > :is(.box_nagy, .box_nagy2) > .users_box_sepa {
      display: none;
    }
    .makeup-spooky-requests .box_nev_keres .torrent_txt_keres {
      float: none;
      width: auto;
    }
    .makeup-spooky-requests .box_ideje_keres {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-list :is(#torrents1, #torrents2, .makeup-browser),
    .makeup-spooky.makeup-details #main_tartalom > :is(.fobox_all, .fobox_all_alone, .commentbox_all) {
      width: var(--makeup-spooky-panel-width);
    }
    .makeup-spooky :is(#torrents1, #details1, #details2) > .fobox_fej {
      height: 40px;
    }
    .makeup-spooky:is(.makeup-list, .makeup-details) {
      --makeup-cover: calc(96px + var(--makeup-spooky-extra) * 32 / 253);
      --makeup-type: 56px;
      --makeup-columns: minmax(0, 1fr) 83px 76px repeat(3, 36px);
    }
    .makeup-spooky.makeup-details #otherlist .box_alcimek_all_mini > div:first-child .alcim :is(td:first-child, td:last-child) {
      display: none;
    }
    .makeup-spooky.makeup-details #otherlist .box_alcimek_all_mini > div:first-child .alcim {
      white-space: nowrap;
    }
    .makeup-spooky.makeup-details .hsz_avatar img {
      display: block;
      max-width: 100%;
      height: auto;
    }
    .makeup-spooky.makeup-details .hsz_block + .hr_stuff {
      width: 100%;
    }
    .makeup-spooky.makeup-details #main_tartalom .commentbox_tartalom {
      background-repeat: repeat-y;
    }
    .makeup-spooky.makeup-details #main_tartalom :is(.commentbox_fej, .commentbox_lab) {
      background-size: 100% 100%;
      background-repeat: no-repeat;
    }
    .makeup-spooky.makeup-details .torrent_leiras {
      width: 750px;
      max-width: 100%;
    }
    .makeup-spooky.makeup-list .makeup-browser > :is(.box_alcimek_all, .box_torrent_all) {
      width: auto;
    }
    .makeup-spooky.makeup-list #main_tartalom .makeup-has-covers .makeup-cover {
      padding-top: 2px;
    }
    .makeup-spooky.makeup-list .makeup-entry > .box_torrent {
      margin-inline: 0;
    }
    .makeup-spooky.makeup-list .makeup-browser > .lista_fej.makeup-browser-header {
      min-height: 37px;
      padding-inline-start: 70px;
    }
    .makeup-list .makeup-browser > .makeup-browser-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px 12px;
      height: auto;
      min-height: 36px;
      padding: 5px 12px;
    }
    .makeup-browser-title {
      font-weight: 700;
    }
    .makeup-release-feedback:not(:empty) {
      margin: 4px 8px;
      text-align: right;
    }
    .makeup-release-filters {
      margin: 1px 8px 8px;
    }
    .makeup-release-filters summary {
      cursor: pointer;
      width: fit-content;
    }
    .makeup-release-filter-body {
      display: grid;
    }
    .makeup-release-filter-body > div {
      min-height: 0;
      overflow: clip;
    }
    @media (prefers-reduced-motion: no-preference) {
      :is(.makeup-release-filters, .makeup-blocklist-panel details)[open] > .makeup-release-filter-body {
        animation: makeup-open-filters 180ms ease-out;
      }
    }
    @keyframes makeup-open-filters {
      from { grid-template-rows: 0fr; }
      to { grid-template-rows: 1fr; }
    }
    .makeup-release-filter-fields {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 6px 10px;
      margin-top: 6px;
    }
    .makeup-list {
      --makeup-filter-surface: #373737;
    }
    .makeup-default.makeup-list {
      --makeup-filter-surface: #454545;
      --makeup-filter-border: #777;
    }
    .makeup-spooky.makeup-list {
      --makeup-filter-surface: #36291f;
      --makeup-filter-border: #79513a;
    }
    .makeup-xmas.makeup-list {
      --makeup-filter-surface: #395638;
      --makeup-filter-border: #607758;
    }
    .makeup-release-filter-fields select.makeup-button option {
      background-color: var(--makeup-filter-surface);
    }
    .makeup-release-filter-fields select.makeup-button {
      color-scheme: dark;
      appearance: auto;
    }
    .makeup-series-filter-fields {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 10px;
      flex-basis: 100%;
    }
    .makeup-series-filter-fields[hidden] {
      display: none;
    }
    .makeup-release-filter-fields label[hidden] {
      display: none;
    }
    .makeup-release-filter-fields label {
      display: grid;
      gap: 3px;
    }
    .makeup-group-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .makeup-group-info {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
      align-items: center;
      padding-block: 5px;
    }
    .makeup-group-info:has(> .siterank + .makeup-group-actions:not(:empty)) {
      column-gap: 8px;
    }
    .makeup-group-info > .siterank {
      display: flex;
      align-items: baseline;
      justify-self: start;
      margin-inline: 8px 6px;
      /* Keep the margins inside the cap and relax it on narrow tracks. */
      max-inline-size: calc(min(100%, max(80%, 24em)) - 14px);
      gap: 4px;
      min-width: 0;
      width: auto;
      white-space: nowrap;
    }
    .makeup-group-info > .makeup-group-actions {
      grid-column: 2;
      margin-inline: 0 8px;
    }
    .makeup-group-info > .siterank > span[title] {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .makeup-group-info > .siterank > .infolink {
      flex-shrink: 0;
    }
    .makeup-group-actions {
      white-space: nowrap;
      justify-content: flex-end;
    }
    .makeup-list button {
      cursor: pointer;
    }
    .makeup-button {
      color: inherit;
      background: color-mix(in srgb, currentColor 12%, transparent);
      border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
      border-radius: 4px;
      font: inherit;
      font-weight: 700;
      padding: 4px 10px;
    }
    .makeup-hide-split {
      position: relative;
      display: inline-flex;
    }
    .makeup-hide-split > .makeup-button:first-child {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }
    .makeup-hide-split > .makeup-button + .makeup-button {
      border-inline-start: 0;
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }
    .makeup-blocklist-panel {
      position: absolute;
      inset: calc(100% + 4px) 0 auto auto;
      z-index: 20;
      box-sizing: border-box;
      width: min(390px, 85vw);
      max-height: 55vh;
      overflow: auto;
      padding: 10px;
      color: inherit;
      background: var(--makeup-filter-surface);
      border: 1px solid var(--makeup-filter-border, color-mix(in srgb, currentColor 45%, transparent));
      border-radius: 4px;
    }
    .makeup-blocklist-panel:not([hidden]) {
      display: flex;
      flex-direction: column;
    }
    .makeup-blocklist-search {
      box-sizing: border-box;
      width: 100%;
      padding: 4px 6px;
      margin-bottom: 6px;
      color: inherit;
      background: transparent;
      border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
    }
    .makeup-blocklist-panel ul {
      min-height: 0;
      max-height: 32vh;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 0;
      margin: 0 0 8px;
      list-style: none;
    }
    .makeup-blocklist-panel li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-block: 4px;
      overflow-wrap: anywhere;
    }
    .makeup-blocklist-panel li > span {
      min-width: 0;
      white-space: normal;
    }
    .makeup-blocklist-panel li > button {
      flex-shrink: 0;
      white-space: nowrap;
    }
    .makeup-blocklist-panel li[hidden] {
      display: none;
    }
    .makeup-blocklist-panel details {
      flex-shrink: 0;
    }
    .makeup-blocklist-panel textarea {
      box-sizing: border-box;
      display: block;
      width: 100%;
      margin-block: 6px;
      color: inherit;
      background: transparent;
    }
    .makeup-blocklist-panel :is(textarea, .makeup-blocklist-search) {
      background: color-mix(in srgb, var(--makeup-filter-surface) 83%, black);
      border: 1px solid var(--makeup-filter-border, color-mix(in srgb, currentColor 45%, transparent));
    }
    .makeup-blocklist-panel button[type="submit"] {
      display: block;
      margin-inline-start: auto;
    }
    .makeup-wide-list .box_feltolto2 {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .makeup-wide-list .box_feltolto2:has(.makeup-wide-hide) {
      display: flex;
      overflow: visible;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    .makeup-wide-list .makeup-uploader-name {
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .makeup-wide-hide {
      display: inline-flex;
      flex: 0 0 16px;
      width: 16px;
      font: inherit;
      height: 1lh;
      align-items: center;
      padding: 0;
      border: 0;
      border-radius: 2px;
      background: transparent;
      color: inherit;
      opacity: .7;
    }
    .makeup-wide-hide:is(:hover, :focus-visible) {
      color: var(--makeup-options-accent, var(--makeup-wide-hide-accent, currentColor));
      opacity: 1;
    }
    .makeup-wide-hide:focus-visible { outline: 1px solid currentColor; }
    .makeup-wide-hide svg { width: 16px; height: 16px; }
    .makeup-blocklist-fallback > .makeup-blocklist-panel[data-placement="above"] {
      inset: auto 0 calc(100% + 4px) auto;
    }
    .makeup-browser-header > .makeup-blocklist-fallback {
      margin-inline-start: auto;
      padding: 0;
    }
    .makeup-blocklist-fallback > .makeup-blocklist-panel {
      text-align: left;
      font-weight: normal;
    }
    .makeup-blocklist-fallback {
      position: relative;
      text-align: right;
      padding: 4px;
    }
    .makeup-button:hover:not(:disabled),
    .makeup-button[aria-expanded="true"] {
      background: color-mix(in srgb, currentColor 22%, transparent);
    }
    .makeup-group:not(.makeup-filtering) .makeup-disc-hint {
      display: none;
    }
    .makeup-disc-hint {
      flex: none;
      margin-inline: 4px;
      cursor: help;
    }
    .makeup-button.makeup-filter-reset {
      font-size: 0.95em;
      padding: 3px 8px;
    }
    .makeup-button:disabled {
      cursor: default;
      opacity: 0.65;
    }
    .makeup-empty {
      padding: 8px;
    }
  `;
  document.head.append(style);
  if (theme === 'xmas' && document.body.classList.contains('makeup-request-details')) {
    document.querySelectorAll('.keres_nev[title]').forEach(showFullTitle);
  }
  if (theme === 'xmas' && location.pathname === '/requests.php') {
    document.querySelectorAll('.box_nev_keres a[title]').forEach(showFullTitle);
  }
  if (location.pathname === '/profile.php') {
    document.querySelectorAll('#profil_right .box_nagy_mini:has(.box_profil_arany2, .box_profil_l2) a[href*="action=details"][title]')
      .forEach(showFullTitle);
  }
  if (document.body.dataset.makeupUtilityPage === 'bookmarks') {
    document.querySelectorAll('.bookmark_1 a[href*="action=details"][title]').forEach(showFullTitle);
  }
  if (document.body.dataset.makeupUtilityPage === 'hitnrun') {
    const rows = [...document.querySelectorAll('#main_tartalom :is(.hnr_all, .hnr_all2, .hnr_hl)')]
      .filter(row => row.children.length === 8 && row.firstElementChild.matches('.hnr_tname') &&
        row.lastElementChild.matches('.hnr_tratio'));
    if (rows.length) {
      const firstRow = rows[0];
      const nativeStyle = getComputedStyle(firstRow);
      const inset = parseFloat(nativeStyle.paddingLeft) + parseFloat(nativeStyle.borderLeftWidth);
      const widths = [...firstRow.children].map(cell => cell.getBoundingClientRect().width);
      const heading = [...document.querySelectorAll('#main_tartalom .box_alcimek_all:has(.hnr_name):has(.hnr_ratio)')]
        .find(row => row.children.length === 8);

      for (const row of heading ? [...rows, heading] : rows) {
        row.dataset.makeupHnrColumns = row === heading ? 'heading' : 'entry';
        row.style.setProperty('--makeup-hnr-row-inset', inset + 'px');
        for (let parent = row.parentElement; parent && parent.id !== 'main_tartalom'; parent = parent.parentElement) {
          parent.dataset.makeupHnrContainer = '';
        }
        [...row.children].forEach((cell, index) => {
          cell.style.setProperty('--makeup-hnr-column', widths[index] + 'px');
        });
      }
      for (const row of rows) {
        row.querySelectorAll('.hnr_tname a[href*="action=details"][title]').forEach(showFullTitle);
      }
    }
  }
  if (isDefaultTheme && location.pathname === '/profile.php') {
    document.querySelectorAll('.hnr_name a[href*="action=details"][title]').forEach(showFullTitle);
  }
  if (!isTorrents || (!isDetails && !$originalRows.length)) return;

  function showFullTitle(link) {
    if (!link.title) return;
    const label = link.querySelector('nobr') || link;
    if (link.title !== label.textContent.trim()) label.textContent = link.title;
  }

  if (isDetails) {
    const otherVersions = document.getElementById('otherlist');
    if (otherVersions) {
      const showOtherTitles = () => otherVersions.querySelectorAll('.box_txt_ownfree ' + detailLink).forEach(showFullTitle);
      showOtherTitles();
      const observer = new MutationObserver(() => {
        showOtherTitles();
        // Clear the synchronous text replacements so they do not trigger another scan.
        observer.takeRecords();
      });
      observer.observe(otherVersions, { childList: true, subtree: true });
    }
    alignDetailPanels(otherVersions);
    return;
  }

  function collapseThankYouList() {
    const thanks = document.getElementById('ncoreKoszonetAjax');
    const panel = thanks?.closest('.torrent_leiras');
    if (!panel) return;

    for (const node of panel.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = node.textContent.replace(/Akik (?:eddig )?megköszönték:\s*/i, '');
      }
    }
    while (panel.firstElementChild?.matches('br')) panel.firstElementChild.remove();

    const updateList = () => {
      const profiles = thanks.querySelectorAll('a[href*="profile.php?id="]').length;
      if (!profiles) return;

      const existing = thanks.querySelector(':scope > .makeup-thanks-list');
      const list = existing || document.createElement('details');
      const label = existing?.firstElementChild || document.createElement('summary');
      const names = existing?.lastElementChild || document.createElement('div');
      list.className = 'makeup-thanks-list';
      label.lang = locale;
      label.textContent = t('details.thanks', { count: profiles });

      const button = thanks.querySelector('.g_koszi')?.closest('a');
      const buttonRow = button?.closest('p') || button;
      for (const node of [...thanks.childNodes]) {
        if (node !== list && node !== buttonRow && !node.contains(buttonRow)) names.append(node);
      }
      if (!existing) {
        list.append(label, names);
        thanks.prepend(list);
      }
    };

    updateList();
    // nCore replaces this container's contents after the native thank-you action.
    const observer = new MutationObserver(() => {
      observer.disconnect();
      updateList();
      observer.observe(thanks, { childList: true });
    });
    observer.observe(thanks, { childList: true });
  }

  function alignDetailPanels(otherVersions) {
    const selector = '.fobox_tartalom, .fobox_tartalom_alone, .commentbox_tartalom';
    const panels = new Map();
    const elements = document.querySelectorAll((isDefaultTheme || isSpooky) ? '#otherlist' : '.hsz_jobb_felso, #otherlist');

    for (const element of elements) {
      let panel = element.closest('#main_tartalom');
      // Use the outer panel even when nCore nests the list inside another content box.
      for (let parent = element.parentElement; parent && parent.id !== 'main_tartalom'; parent = parent.parentElement) {
        if (parent.matches(selector)) panel = parent;
      }
      if (!panel) continue;
      if (!panels.has(panel)) panels.set(panel, []);
      panels.get(panel).push(element);
    }

    function align() {
      const positions = [];
      for (const [panel, children] of panels) {
        const { paddingLeft, paddingRight } = getComputedStyle(panel);
        const leftInset = parseFloat(paddingLeft);
        const left = panel.getBoundingClientRect().left + panel.clientLeft + leftInset;
        const width = panel.clientWidth - leftInset - parseFloat(paddingRight);
        if (width <= 0) continue;
        for (const child of children) positions.push({ child, left, width });
      }
      for (const { child, width } of positions) {
        child.style.setProperty('--makeup-panel-width', width + 'px');
        child.style.removeProperty('--makeup-panel-offset');
      }
      const offsets = positions.map(({ child, left }) => left - child.getBoundingClientRect().left);
      positions.forEach(({ child }, index) => {
        child.style.setProperty('--makeup-panel-offset', offsets[index] + 'px');
      });
    }

    align();
    const observer = new ResizeObserver(align);
    for (const panel of panels.keys()) observer.observe(panel);
    if (otherVersions) observer.observe(otherVersions);
  }

  function torrentId(link) {
    return link?.getAttribute('href')?.match(/[?&]id=(\d+)(?:[&#]|$)/)?.[1];
  }

  function mediaUrl(source, kind) {
    if (!source) return undefined;
    let url;
    try {
      url = new URL(source, location.origin);
    } catch {
      return undefined;
    }
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash) return undefined;
    if (kind === 'cover') {
      return url.hostname === 'nc-img.burst.sh' &&
        /^\/covers\/[A-Za-z0-9_-]+$/.test(url.pathname) &&
        (!url.search || /^\?\d+$/.test(url.search)) ? url.href : undefined;
    }
    if ((url.hostname === 'static.ncore.pro' || url.hostname === 'ncore.pro') &&
        /^\/styles\/[a-z0-9_-]+\/ico\/[a-z0-9_.-]+\.(?:png|gif|jpe?g|webp|svg)$/i.test(url.pathname)) {
      // Theme icons do not need query parameters.
      url.search = '';
      return url.href;
    }
    return undefined;
  }

  function createImage(source, alt, title = '') {
    const image = document.createElement('img');
    image.alt = alt;
    if (title) image.title = title;
    image.referrerPolicy = 'no-referrer';
    if (source) image.src = source;
    return image;
  }

  const releaseLink = 'a[onclick^="torrent("]';
  const trendingNow = Date.now();
  function watchTrendingScore(uploaded, leechers) {
    if (!Number.isFinite(uploaded)) return -1;
    const ageDays = Math.max(0, (trendingNow - uploaded) / 86400000);
    return Math.log2(2 + leechers) * Math.pow(0.5, ageDays / 10);
  }
  function watchPeerCount(row, selector) {
    const value = row.querySelector(selector)?.textContent.trim().replace(/[\s.,]/g, '') || '';
    return /^\d+$/.test(value) ? Number(value) : 0;
  }
  if (watchTrending) {
    for (const link of document.querySelectorAll('#pager_top a[href], #pager_bottom a[href]')) {
      const url = parseUrl(link.href, location.href);
      if (url && isWatchSearch(url) && url.searchParams.get('mire') === params.get('mire')) {
        setHash(url, watchTrendingHash, true);
        link.href = url.href;
      }
    }
  }
  const torrentRows = $originalRows.get().map((row) => {
    const $row = $(row);
    const link = row.querySelector(releaseLink);
    return {
      row,
      id: torrentId(link),
      detail: $row.nextUntil('.box_torrent', '.torrent_lenyilo, .torrent_lenyilo2').first()[0],
      imdbId: (($row.find('.infolink').attr('href') || '').match(/\/(ev\d{7}\/\d{4}(?:-\d)?|(?:ch|co|ev|nm|tt)\d{7,})/i) || [])[1]?.toLowerCase() || '',
      cover: mediaUrl($row.find('img.infobar_ico').attr('onmouseover')?.match(/'([^']*)'/)?.[1], 'cover'),
      title: link ? link.title || link.textContent.trim() : '',
      uploaded: Date.parse(($row.find('.box_feltoltve2').html() || '').replace(/<br\s*\/?>/i, 'T')),
      leechers: watchTrending ? watchPeerCount(row, '.box_l2') : 0,
    };
  });

  const torrentIds = new Set(torrentRows.map((torrent) => torrent.id));
  const hasCovers = !wideList && torrentRows.some(torrent => torrent.imdbId || torrent.cover);
  const $browser = $list.closest('.lista_all').addClass('makeup-browser').toggleClass('makeup-has-covers', hasCovers).toggleClass('makeup-wide-list', wideList);
  const $headings = $browser.children('.box_alcimek_all');
  if (hasCovers) {
    $headings.prepend(`
      <div class="box_alap">
        <table class="alcim"><tbody><tr>
          <td><div class="alcim_bal"></div></td>
          <td class="makeup-cover-heading"></td>
          <td><div class="alcim_jobb"></div></td>
        </tr></tbody></table>
      </div>
    `);
    $headings.find('.makeup-cover-heading').attr('lang', locale).text(t('list.cover'));
    $headings.children('.box_alap_utolso').remove();
    $headings.children('.box_alap').last().removeClass('box_alap').addClass('box_alap_utolso');
  }

  const $header = $browser.children('.lista_fej').addClass('makeup-browser-header');
  $header.contents().wrapAll('<span class="makeup-browser-title"></span>');
  const $empty = $('<div class="makeup-empty" hidden>').attr('lang', locale).text(t('list.filteredEmpty'));
  const imdbRulePattern = /^((?:ch|co|ev|nm|tt)\d{7,}(?:\/\d{4}(?:-\d)?)?)(?:\s+\((.*)\))?$/i;
  const blocklistKey = 'blocklist';
  const automaticTitleRulesKey = 'blocklistAutomaticTitles';
  let { rules: blocklist = '', titles: automaticTitleRules = new Map(), warning: blocklistStorageWarning } =
    blocklistEnabled ? readStoredBlocklist() : {};
  let blocklistSaveWarning;
  let blocklistEditorBase;
  let blocklistConflict;
  let blockedIds = new Set();
  let blockedKeywords = [];
  let activeBlocklistButton;
  const imdbYearRequests = new Map();
  let imdbYearQueue = Promise.resolve();
  const $blocklistPanel = $(`
    <div class="makeup-blocklist-panel" id="makeup-blocklist-panel" hidden>
      <input class="makeup-blocklist-search" type="search" hidden>
      <ul></ul>
      <p class="makeup-blocklist-status" role="status"></p>
      <p class="makeup-blocklist-storage-warning" role="alert" hidden></p>
      <details>
        <summary></summary>
        <div class="makeup-release-filter-body"><div>
          <form>
            <label for="makeup-blocklist-rules"></label>
            <textarea id="makeup-blocklist-rules" rows="4"></textarea>
            <button type="submit" class="makeup-button"></button>
            <div class="makeup-blocklist-conflict" hidden>
              <p role="alert"></p>
              <label for="makeup-blocklist-latest"></label>
              <textarea id="makeup-blocklist-latest" rows="4" readonly></textarea>
              <button type="button" class="makeup-button"></button>
            </div>
          </form>
        </div></div>
      </details>
    </div>
  `).attr('lang', locale);
  const $blocklistFallback = $('<div class="makeup-blocklist-fallback" hidden>');
  const $blocklistEditor = $blocklistPanel.find('#makeup-blocklist-rules');
  const $blocklistConflict = $blocklistPanel.find('.makeup-blocklist-conflict');
  if (blocklistEnabled) {
    $blocklistPanel.find('input[type="search"]').attr({
      'aria-label': t('blocklist.search'),
      placeholder: t('blocklist.searchPlaceholder'),
    }).on('input', filterBlocklist);
    $blocklistPanel.find('summary').text(t('blocklist.manualRules'));
    $blocklistPanel.find('label[for="makeup-blocklist-rules"]').text(t('blocklist.ruleHint'));
    const saveButton = $blocklistPanel.find('button[type="submit"]').text(t('blocklist.save'))[0];
    $blocklistConflict.find('label').text(t('blocklist.currentRules'));
    const keepDraft = $blocklistConflict.find('button').text(t('blocklist.keepDraft'))[0];
    keepDraft.addEventListener('click', event => {
      if (!event.isTrusted || !blocklistConflict) return;
      blocklistEditorBase = blocklistConflict;
      clearBlocklistConflict();
      $blocklistEditor[0].focus();
    });
    addBlocklistTrigger($blocklistFallback, t('blocklist.open'));
    $blocklistPanel.children('details').on('toggle', event => {
      if (!event.currentTarget.open || !activeBlocklistButton || blocklistEditorDirty()) return;
      const current = readStoredBlocklist();
      if (current.warning !== blocklistStorageWarning || (current.rules !== undefined &&
          (current.rules !== blocklist || !sameBlocklistTitles(current.titles, automaticTitleRules)))) {
        applyBlocklist(current);
      }
    });
    // requestSubmit() can fire a trusted submit event without user activation.
    saveButton.form.addEventListener('submit', event => event.preventDefault());
    saveButton.addEventListener('click', event => {
      event.preventDefault();
      if (!event.isTrusted) return;
      const current = readStoredBlocklist();
      if (!canWriteBlocklist(current)) return;
      const draft = $blocklistEditor.val();
      if (!blocklistEditorDirty()) {
        applyBlocklist(current);
      } else if (current.rules !== blocklistEditorBase.rules ||
          !sameBlocklistTitles(current.titles, blocklistEditorBase.titles)) {
        blocklistConflict = current;
        $blocklistConflict.find('textarea').val(current.rules);
        $blocklistConflict.prop('hidden', false).find('[role="alert"]').text(t('blocklist.conflict'));
      } else {
        saveBlocklist(current, draft, undefined, true);
      }
    });
    $(document).on('click', event => {
      // A restore or opener click can move the panel before it bubbles to the document.
      if (activeBlocklistButton && !event.target.closest?.('[aria-controls="makeup-blocklist-panel"]')
          && !event.originalEvent?.composedPath().includes(activeBlocklistButton.parentElement)
          && !activeBlocklistButton.parentElement.contains(event.target)) closeBlocklist();
    }).on('keydown', event => {
      if (event.key === 'Escape' && activeBlocklistButton) {
        const button = activeBlocklistButton;
        closeBlocklist();
        button.focus();
      }
    });
    readBlocklist();
  }
  const collapsedReleaseLimit = 4;
  const releaseFilterOrder = {
    hdr: ['SDR', 'HDR', 'HDR10', 'HDR10+', 'Dolby Vision', 'HLG'],
    edition: ['Encode', 'REMUX', 'fullDisc'],
  };
  const anyReleaseLabel = t('releases.any');
  const groups = [];
  const firstGroupByImdb = new Map();
  const failedCovers = new Set();
  let coverRefreshFrame;

  // Preserve the existing group order, including for entries without an IMDb ID.
  const byImdb = new Map();
  for (const torrent of torrentRows) {
    if (!byImdb.has(torrent.imdbId)) byImdb.set(torrent.imdbId, []);
    byImdb.get(torrent.imdbId).push(torrent);
  }

  const orderedGroups = wideList ? torrentRows.map(torrent => [torrent]) : [...byImdb.values()];
  const sortBy = params.get('miszerint');
  if (watchTrending) {
    const score = torrent => watchTrendingScore(torrent.uploaded, torrent.leechers);
    const ageDays = torrent => Number.isFinite(torrent.uploaded)
      ? Math.max(0, (trendingNow - torrent.uploaded) / 86400000) : Infinity;
    const uniqueRecent = days => new Set(torrentRows.filter(torrent => ageDays(torrent) <= days)
      .map(torrent => torrent.imdbId || torrent.id || torrent.title)).size;
    const preferredDays = [7, 14, 30].find(days => uniqueRecent(days) >= 10) || 30;
    const compare = (a, b) => Number(ageDays(b) <= preferredDays) - Number(ageDays(a) <= preferredDays) ||
      score(b) - score(a) || (b.uploaded || 0) - (a.uploaded || 0);
    for (let i = orderedGroups.length - 1; i >= 0; i--) {
      const group = orderedGroups[i];
      if (!group[0].imdbId && group.length > 1) {
        orderedGroups.splice(i, 1, ...group.map(torrent => [torrent]));
      } else {
        group.sort(compare);
      }
    }
    orderedGroups.sort((a, b) => compare(a[0], b[0]));
  } else if (hasCovers && (!sortBy || sortBy === 'fid') && params.get('hogyan') !== 'ASC') {
    orderedGroups.sort((a, b) => Math.min(...b.map((t) => t.uploaded)) - Math.min(...a.map((t) => t.uploaded)));
  }

  $list.children().detach();
  for (const torrents of orderedGroups) {
    if (torrents[0].imdbId) {
      addGroup(torrents);
    } else {
      for (const torrent of torrents) addGroup([torrent]);
    }
  }
  $list.append($empty);
  if (blocklistEnabled) {
    if (wideList && $header.length) $header.append($blocklistFallback);
    else $list.append($blocklistFallback);
  }
  refreshSportsVisibility = refreshTorrentList;
  refreshTorrentList();

  function normalizeTitle(title) {
    return title.normalize('NFD').toLowerCase().replace(/\p{M}+/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function readBlocklist() {
    blockedIds = new Set();
    blockedKeywords = [];
    for (const line of blocklist.split(/\r?\n/)) {
      const match = line.trim().match(imdbRulePattern);
      if (match) blockedIds.add(match[1].toLowerCase());
      else {
        const keyword = normalizeTitle(line);
        if (keyword) blockedKeywords.push(keyword);
      }
    }
  }

  function readStoredBlocklist() {
    let rules, storedTitles;
    try {
      rules = GM_getValue(blocklistKey, '');
      storedTitles = GM_getValue(automaticTitleRulesKey, {});
    } catch {
      return { warning: 'blocklist.readError' };
    }
    const validRules = typeof rules === 'string';
    const validTitleObject = Object.prototype.toString.call(storedTitles) === '[object Object]';
    const entries = validTitleObject ? Object.entries(storedTitles) : [];
    const titles = new Map(entries.filter(([, title]) => typeof title === 'string' && title.trim()));
    return {
      rules: validRules ? rules : '',
      titles: validRules ? titles : new Map(),
      warning: !validRules || !validTitleObject || titles.size !== entries.length ? 'blocklist.invalidStorage' : undefined,
    };
  }

  function sameBlocklistTitles(left, right) {
    return left.size === right.size && [...left].every(([rule, title]) => right.get(rule) === title);
  }

  function blocklistEditorDirty() {
    return blocklistEditorBase && $blocklistEditor.val() !== blocklistEditorBase.rules.replace(/\r\n?/g, '\n');
  }

  function clearBlocklistConflict() {
    blocklistConflict = undefined;
    $blocklistConflict.prop('hidden', true).find('[role="alert"]').text('');
  }

  function canWriteBlocklist(current) {
    if (!current.warning) return true;
    applyBlocklist(current);
    if (!activeBlocklistButton) window.alert(t(current.warning));
    return false;
  }

  function applyBlocklist({ rules = blocklist, titles = automaticTitleRules, warning }) {
    blocklistStorageWarning = warning;
    const rulesChanged = rules !== blocklist;
    blocklist = rules;
    automaticTitleRules = titles;
    if (rulesChanged) readBlocklist();
    const update = () => {
      if (rulesChanged) refreshTorrentList();
      if (activeBlocklistButton) renderBlocklist();
    };
    if (rulesChanged && activeBlocklistButton) keepFilterPosition(activeBlocklistButton, update);
    else update();
  }

  function saveBlocklist(previous, value, automaticTitle, fromEditor = false) {
    const rules = value === previous.rules ? value : value.trim();
    let titles = previous.titles;
    if (titles.size || automaticTitle) {
      // Only carry metadata for unchanged, unambiguous rules in the fresh snapshot.
      const previousRules = new Set(previous.rules.split(/\r?\n/).map(line => line.trim()));
      const nextRuleCounts = new Map();
      for (const line of rules.split(/\r?\n/)) {
        const rule = line.trim();
        nextRuleCounts.set(rule, (nextRuleCounts.get(rule) ?? 0) + 1);
      }
      titles = new Map([...titles].filter(([rule]) =>
        previousRules.has(rule) && nextRuleCounts.get(rule) === 1));
      if (automaticTitle && nextRuleCounts.get(automaticTitle.rule) === 1) {
        titles.set(automaticTitle.rule, automaticTitle.title);
      }
    }
    // The managers do not expose a conditional write or a transaction for these keys.
    let rulesWritten = false;
    try {
      if (rules !== previous.rules) {
        GM_setValue(blocklistKey, rules);
        rulesWritten = true;
      }
      if (!sameBlocklistTitles(titles, previous.titles)) {
        GM_setValue(automaticTitleRulesKey, Object.fromEntries(titles));
      }
    } catch {
      blocklistSaveWarning = rulesWritten ? 'blocklist.partialWrite' : 'blocklist.writeError';
      applyBlocklist(readStoredBlocklist());
      if (!activeBlocklistButton) {
        window.alert([blocklistSaveWarning, blocklistStorageWarning].filter(Boolean).map(key => t(key)).join(' '));
      }
      return false;
    }
    blocklistSaveWarning = undefined;
    if (fromEditor) blocklistEditorBase = undefined;
    applyBlocklist({ rules, titles });
    return true;
  }

  function renderBlocklist() {
    const $titles = $blocklistPanel.children('ul');
    const scrollTop = $titles.scrollTop();
    $titles.empty();
    for (const line of blocklist.split(/\r?\n/)) {
      const rule = line.trim();
      const match = rule.match(imdbRulePattern);
      const automaticTitle = automaticTitleRules.get(rule);
      if (!match && !automaticTitle) continue;
      const [, id, savedTitle] = match ?? [];
      const savedYear = savedTitle?.match(/^(.*?)(?:,\s*((?:19|20)\d{2})|\s+\(((?:19|20)\d{2})\))$/);
      const group = id && firstGroupByImdb.get(id.toLowerCase());
      const title = savedYear?.[1] || savedTitle || group?.blocklistTitle || automaticTitle;
      const year = savedYear?.[2] || savedYear?.[3] || group?.blocklistYear;
      const label = title || t('blocklist.unknownTitle');
      const $label = $('<span>').text(year ? label + ' (' + year + ')' : label);
      const $item = $('<li>').append($label).appendTo($titles);
      const searchText = (year) => normalizeTitle([title, year, id].filter(Boolean).join(' '));
      $item[0].dataset.searchText = searchText(year);
      if (id && !year) lookupBlocklistYear(id).then(imdbYear => {
        if (imdbYear && $label[0].isConnected) {
          $label.text(label + ' (' + imdbYear + ')');
          $item[0].dataset.searchText = searchText(imdbYear);
          const query = normalizeTitle($blocklistPanel.find('input[type="search"]').val());
          if (!query) return;
          const item = $item[0];
          const hidden = !item.dataset.searchText.includes(query);
          if (hidden === item.hidden) return;
          item.hidden = hidden;
          $blocklistPanel.children('.makeup-blocklist-status')
            .prop('hidden', !hidden || Boolean($titles[0].querySelector('li:not([hidden])')));
        }
      });
      const restoreButton = $('<button type="button" class="makeup-button">').text(t('blocklist.restore')).appendTo($item)[0];
      restoreButton.addEventListener('click', event => {
        if (!event.isTrusted) return;
        const oldButtons = $titles.find('li:not([hidden]) > button').get();
        const index = oldButtons.indexOf($item.children('button')[0]);
        const current = readStoredBlocklist();
        if (!canWriteBlocklist(current)) return;
        const lines = current.rules.split(/\r?\n/);
        // A formerly automatic rule may have been replaced by a manual rule on another tab.
        if (id || current.titles.has(rule)) {
          const remaining = lines.filter(entry => entry.trim() !== rule);
          if (!saveBlocklist(current, remaining.length === lines.length ? current.rules : remaining.join('\n'))) return;
        } else {
          applyBlocklist(current);
        }
        if (activeBlocklistButton && !$titles.children().length) {
          const trigger = activeBlocklistButton;
          closeBlocklist();
          const focusTarget = trigger.closest('[hidden]')
            ? $list.find('[aria-controls="makeup-blocklist-panel"]:visible')[0]
            : trigger;
          focusTarget?.focus({ preventScroll: true });
          return;
        }
        if (activeBlocklistButton) {
          const buttons = $titles.find('li:not([hidden]) > button').get();
          const search = $blocklistPanel.find('input[type="search"]:not([hidden])')[0];
          (buttons[Math.min(index, buttons.length - 1)] || search || activeBlocklistButton).focus({ preventScroll: true });
        }
      });
    }
    filterBlocklist();
    $titles.scrollTop(scrollTop);
    const warnings = [blocklistSaveWarning, blocklistStorageWarning].filter(Boolean);
    $blocklistPanel.children('.makeup-blocklist-storage-warning')
      .prop('hidden', !warnings.length)
      .text(warnings.map(key => t(key)).join(' '));
    if (!blocklistEditorDirty()) {
      blocklistEditorBase = { rules: blocklist, titles: automaticTitleRules };
      $blocklistEditor.val(blocklist);
      clearBlocklistConflict();
    }
  }

  function lookupBlocklistYear(id) {
    id = id.toLowerCase();
    if (!/^tt\d{7,}$/.test(id) || typeof GM_xmlhttpRequest !== 'function') return Promise.resolve();
    const cacheKey = 'blocklistImdbYear:' + id;
    try {
      const cached = GM_getValue(cacheKey, null);
      if (Number.isInteger(cached)) return Promise.resolve(cached);
    } catch {
      // An unreadable optional cache entry is a cache miss.
    }
    if (!imdbYearRequests.has(id)) {
      const request = imdbYearQueue.then(() => new Promise(resolve => {
        GM_xmlhttpRequest({
          method: 'GET',
          url: 'https://v3.sg.media-imdb.com/suggestion/t/' + id + '.json',
          anonymous: true,
          timeout: 5000,
          responseType: 'json',
          onload(response) {
            const matches = response?.response?.d;
            const year = response?.status === 200 && Array.isArray(matches)
              ? matches.find(entry => entry && typeof entry === 'object' && !Array.isArray(entry) &&
                entry.id === id && Number.isInteger(entry.y) && entry.y >= 1800 && entry.y <= 2100)?.y
              : undefined;
            if (year !== undefined) {
              try {
                GM_setValue(cacheKey, year);
              } catch {
                // A failed cache write must not discard the result or stall the queue.
              }
            }
            resolve(year);
          },
          onerror: () => resolve(),
          ontimeout: () => resolve(),
          onabort: () => resolve(),
        });
      })).catch(() => undefined);
      imdbYearRequests.set(id, request);
      imdbYearQueue = request;
    }
    return imdbYearRequests.get(id);
  }

  function filterBlocklist() {
    const $search = $blocklistPanel.find('input[type="search"]');
    const query = normalizeTitle($search.val());
    const $items = $blocklistPanel.find('li');
    $search.prop('hidden', $items.length < 8 && !$search.val());
    let matches = 0;
    $items.each(function () {
      const match = this.dataset.searchText.includes(query);
      this.hidden = !match;
      if (match) matches++;
    });
    const emptyMessage = t(blockedKeywords.length ? 'blocklist.manualOnly' : 'blocklist.empty');
    $blocklistPanel.children('.makeup-blocklist-status')
      .text($items.length ? t('blocklist.noResults') : emptyMessage)
      .prop('hidden', matches > 0);
  }

  function closeBlocklist() {
    activeBlocklistButton?.setAttribute('aria-expanded', 'false');
    activeBlocklistButton = undefined;
    $blocklistPanel.prop('hidden', true).detach();
    $blocklistPanel.find('input[type="search"]').val('');
    $blocklistPanel.children('ul').scrollTop(0);
    updateBlocklistFallback();
  }

  function addBlocklistTrigger($parent, label) {
    $('<button type="button" class="makeup-button" aria-expanded="false" aria-controls="makeup-blocklist-panel">')
      .attr({ lang: locale, 'aria-label': t('blocklist.heading') }).text(label).appendTo($parent).on('click', function () {
        const wasOpen = activeBlocklistButton === this;
        closeBlocklist();
        if (wasOpen) return;
        applyBlocklist(readStoredBlocklist());
        const button = this.closest('[hidden]')
          ? $browser.find('[aria-controls="makeup-blocklist-panel"]:visible')[0] : this;
        if (!button) return;
        activeBlocklistButton = button;
        button.setAttribute('aria-expanded', 'true');
        renderBlocklist();
        if (!$blocklistPanel.find('li').length) {
          $blocklistPanel.children('details').prop('open', true);
        }
        $blocklistPanel.appendTo(button.parentElement).prop('hidden', false);
      if (wideList) {
        const bounds = $parent[0].getBoundingClientRect();
        const above = Math.max(0, bounds.top - 8);
        const below = Math.max(0, document.documentElement.clientHeight - bounds.bottom - 8);
        const flip = $blocklistPanel.css('max-height', '').outerHeight() > below && above > below;
        $blocklistPanel.attr('data-placement', flip ? 'above' : 'below')
          .css('max-height', 'min(55vh, ' + (flip ? above : below) + 'px)');
      }
      });
  }

  function updateBlocklistFallback() {
    const anchoredHere = activeBlocklistButton?.parentElement === $blocklistFallback[0];
    const hasVisibleTrigger = groups.some(group => group.hasBlocklistTrigger && !group.element.hidden);
    const hasBlocklistState = blocklist || blocklistStorageWarning || blocklistSaveWarning;
    $blocklistFallback.prop('hidden', !wideList && !anchoredHere && (hasVisibleTrigger || !hasBlocklistState));
  }

  function usableCover(cover) {
    return cover && !failedCovers.has(cover);
  }

  function refreshTorrentGroup(group) {
    const hideWithoutCover = hideCoverless && !group.entries.some(entry => usableCover(entry.cover));
    const blocked = blockedIds.has(group.imdbId?.toLowerCase());
    const allowedEntries = new Set(hideWithoutCover || blocked ? [] : group.entries.filter(entry =>
      !(savedHideSports && isSportsTitle(entry.normalizedTitle)) &&
      !blockedKeywords.some(keyword => entry.normalizedTitle.includes(keyword))
    ));
    let activeFilters = [];
    if (group.releaseFilters) {
      const previous = group.filterableEntries;
      group.filterableEntries = allowedEntries;
      if (previous?.size !== allowedEntries.size ||
          [...allowedEntries].some(entry => !previous.has(entry))) {
        refreshReleaseFilters(group);
      }
      activeFilters = selectedReleaseFilters(group);
    }
    const filtering = activeFilters.length > 0;
    group.element.classList.toggle('makeup-filtering', filtering);
    const showOtherVersions = filtering || group.showOtherVersions;
    if (group.versionsButton) {
      group.versionsButton.hidden = filtering;
      const expanded = Boolean(showOtherVersions);
      const label = expanded ? t('releases.showLess') : t('releases.showMore');
      if (group.versionsButton.textContent !== label) group.versionsButton.textContent = label;
      group.versionsButton.setAttribute('aria-expanded', String(expanded));
    }
    let eligible = 0;
    let matched = 0;
    for (const entry of group.entries) {
      const eligibleEntry = allowedEntries.has(entry) && (showOtherVersions ||
        (!entry.additionalVersion && (!group.versionsButton || eligible < collapsedReleaseLimit)));
      if (eligibleEntry) eligible++;
      entry.element.hidden = !eligibleEntry || !matchesReleaseFilters(entry, activeFilters);
      if (!entry.element.hidden) matched++;
    }
    group.element.hidden = !matched && !(group.releaseFilters && eligible);
    if (group.releaseCount) {
      const label = t('releases.matchCount', { count: eligible, matched });
      if (group.releaseCount.textContent !== label) group.releaseCount.textContent = label;
    }
  }

  function refreshTorrentList(changedGroup) {
    // A failed cover can be shared by multiple groups.
    if (changedGroup && !coverRefreshFrame) refreshTorrentGroup(changedGroup);
    else groups.forEach(refreshTorrentGroup);

    let visibleRows = 0;
    let showGroup = false;
    for (const group of groups) {
      showGroup ||= !group.element.hidden;
      let firstCover;
      for (const entry of group.entries) {
        if (entry.element.hidden) continue;
        const even = visibleRows++ % 2 === 0;
        entry.rowClasses?.toggle('box_nagy', even);
        entry.rowClasses?.toggle('box_nagy2', !even);
        entry.detailClasses?.toggle('torrent_lenyilo2', even);
        entry.detailClasses?.toggle('torrent_lenyilo', !even);
        if (group.cover && !firstCover && usableCover(entry.cover)) firstCover = entry.cover;
      }
      if (group.cover) {
        firstCover ||= group.entries.find(entry => usableCover(entry.cover))?.cover;
        if (firstCover && group.cover.getAttribute('src') !== firstCover) group.cover.src = firstCover;
        if (!firstCover) group.cover.removeAttribute('src');
        group.cover.hidden = !firstCover;
      }
    }
    if (blocklistEnabled) {
      updateBlocklistFallback();
      if (activeBlocklistButton?.closest('[hidden]')) closeBlocklist();
    }
    $empty.prop('hidden', showGroup);
  }

  function addGroup(torrents) {
    const first = torrents[0];
    const $group = $('<div class="makeup-group">').appendTo($list);
    const $cover = $('<div class="makeup-cover">').appendTo($group);
    const $content = $('<div>').appendTo($group);
    const $entries = $('<div>').appendTo($content);
    const usesReleaseFilters = releaseFiltersEnabled && Boolean(first.imdbId) && !wideList;
    const group = { imdbId: first.imdbId, element: $group[0], entries: [], usesReleaseFilters };
    groups.push(group);
    if (blocklistEnabled && group.imdbId && !firstGroupByImdb.has(group.imdbId)) {
      // Wide view can have multiple rows for one IMDb ID. Keep the first group.
      firstGroupByImdb.set(group.imdbId, group);
    }

    if (hasCovers && (first.imdbId || first.cover)) {
      group.cover = createImage(undefined, '');
      group.cover.hidden = true;
      $cover.append(group.cover);
      group.cover.addEventListener('error', () => {
        const failed = group.cover.getAttribute('src');
        if (!failed || failedCovers.has(failed)) return;
        failedCovers.add(failed);
        if (!coverRefreshFrame) {
          coverRefreshFrame = requestAnimationFrame(() => {
            coverRefreshFrame = undefined;
            refreshTorrentList();
          });
        }
      });
    }

    const catalogTitle = blocklistEnabled && first.imdbId && torrents.map(({ row }) => row.querySelector('.siterank span[title]')?.title.trim()).find(Boolean);
    const $rank = first.imdbId && !wideList ? $(first.row).find('.siterank').first().detach() : $();
    for (const torrent of torrents) addEntry(group, $entries, torrent);

    if (wideList && blocklistEnabled && (first.imdbId || group.entries[0].normalizedTitle)) {
      const $uploader = $(first.row).find('.box_feltolto2').first();
      if ($uploader.length) addGroupBlocklistActions(group, first, catalogTitle, $uploader);
    } else if (blocklistEnabled && !first.imdbId && group.entries[0].normalizedTitle) {
      const $info = $('<div class="makeup-group-info">').appendTo($content);
      const $actions = $('<div class="makeup-group-actions">').appendTo($info);
      addGroupBlocklistActions(group, first, catalogTitle, $actions);
    }
    if (!first.imdbId || wideList) return;

    $rank.find('span[title]').each(function () { $(this).text(this.title); });
    const $info = $('<div class="makeup-group-info">').append($rank).appendTo($content);
    const source = torrents.find((torrent) => torrent.id);
    group.canLoadVersions = Boolean(source);
    if (group.usesReleaseFilters) group.filterPanel = createReleaseFilters(group, $content[0]);
    const $actions = $('<div class="makeup-group-actions">').appendTo($info);
    if (source) {
      const $feedback = $('<div class="makeup-release-feedback" role="status">').attr('lang', locale).appendTo($content);
      const $button = $('<button type="button" class="makeup-button">').attr('lang', locale)
        .text(t('releases.showMore')).appendTo($actions);
      group.versionsButton = $button[0];
      const load = () => loadOtherVersions(group, $entries, source.id, $button, $feedback);
      $button.on('click', () => {
        group.showOtherVersions = $button.attr('aria-expanded') !== 'true';
        keepFilterPosition(group.versionsButton, () => refreshTorrentList(group));
        if (group.showOtherVersions && !group.versionsLoaded) load();
      });
      group.filterPanel?.addEventListener('toggle', () => {
        if (group.filterPanel.open && !group.versionsLoaded) load();
      });
    }

    if (blocklistEnabled) addGroupBlocklistActions(group, first, catalogTitle, $actions);
  }

  function addGroupBlocklistActions(group, first, catalogTitle, $actions) {
    const release = first.title.match(/^(.+?)[ ._-]+(?:((?:19|20)\d{2})[ ._-]+)?(?:S\d{1,2}(?:E\d{1,3})?|\d{3,4}[pi]|UHD|BluRay|WEB(?:[ ._-]?(?:DL|Rip))?|BDRip|DVDRip)\b/i);
    const blocklistTitle = (catalogTitle || release?.[1].replace(/[._]+/g, ' ') || first.title).trim();
    // An IMDb label must occupy one stored rule, while ordinary spacing stays intact.
    group.blocklistTitle = group.imdbId
      ? blocklistTitle.replace(/[\s\u0085]+/g, whitespace =>
        /[\r\n\v\f\u0085\u2028\u2029]/.test(whitespace) ? ' ' : whitespace).trim()
      : blocklistTitle;
    const label = t('blocklist.hide');
    const $button = $('<button type="button">').attr('lang', locale);
    if (wideList) {
      const uploaderLink = $actions.find('a')[0];
      if (uploaderLink) $button[0].style.setProperty('--makeup-wide-hide-accent', getComputedStyle(uploaderLink).color);
      $actions.contents().wrapAll('<span class="makeup-uploader-name">');
      $button.addClass('makeup-wide-hide').attr({
        title: label, 'aria-label': label, 'data-makeup-options-theme': theme,
      }).html('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9 5.5a11 11 0 0 1 3-.5c6 0 10 7 10 7a18 18 0 0 1-3 3.8M6.3 6.3C3.6 8.4 2 12 2 12s4 7 10 7a10 10 0 0 0 4.1-.9"/></svg>').appendTo($actions);
    } else {
      $button.addClass('makeup-button').text(label).appendTo($('<div class="makeup-hide-split">').appendTo($actions));
    }
    $button[0].addEventListener('click', event => {
      if (!event.isTrusted) return;
      const { blocklistTitle: title, blocklistYear: year } = group;
      const label = [title, year && !title.endsWith('(' + year + ')') ? year : ''].filter(Boolean).join(', ');
      const normalizedTitle = group.entries[0].normalizedTitle;
      // Keep an IMDb-shaped release title in the keyword parser.
      const keyword = imdbRulePattern.test(normalizedTitle) ? normalizedTitle + '.' : normalizedTitle;
      const rule = group.imdbId
        ? (label ? group.imdbId + ' (' + label + ')' : group.imdbId)
        : keyword;
      const automaticTitle = group.imdbId ? undefined : { rule, title: first.title };
      const current = readStoredBlocklist();
      if (!canWriteBlocklist(current)) return;
      const alreadyBlocked = current.rules.split(/\r?\n/).some(line => {
        const id = line.trim().match(imdbRulePattern)?.[1]?.toLowerCase();
        return id ? id === group.imdbId : !group.imdbId && normalizeTitle(line) === normalizedTitle;
      });
      if (alreadyBlocked) applyBlocklist(current);
      else saveBlocklist(current, [current.rules, rule].filter(Boolean).join('\n'), automaticTitle);
      const nextTrigger = $browser.find('[aria-controls="makeup-blocklist-panel"]:visible')[0];
      nextTrigger?.focus();
    });
    if (!wideList) {
      group.hasBlocklistTrigger = true;
      addBlocklistTrigger($button.parent(), '▾');
    }
  }

  function seriesTags(title) {
    const standard = title.match(/\bS(\d{1,2})((?:[._ -]?E\d{1,3})*)(?:[._ ]*-[._ ]*E?(\d{1,3}))?(?![\p{L}\p{N}])/iu);
    const alternate = standard ? null : title.match(/\b(\d{1,2})x(\d{1,3})(?![\p{L}\p{N}])/iu);
    if (!standard && !alternate) return { season: [], episode: [] };

    const season = String(Number((standard || alternate)[1]));
    const episodes = standard
      ? [...standard[2].matchAll(/E(\d+)/gi)].map(match => Number(match[1]))
      : [Number(alternate[2])];
    if (episodes.length && standard?.[3]) {
      const end = Number(standard[3]);
      for (let next = episodes.at(-1) + 1; next <= end; next++) episodes.push(next);
    }
    return { season: [season], episode: episodes.length ? episodes.map(String) : ['fullSeason'] };
  }

  function releaseTeam(title) {
    const suffix = title.trim().match(/-([a-z0-9][a-z0-9._]*)$/i)?.[1];
    if (!suffix) return [];
    // A hyphen inside technical tags (such as DoVi-HDR) can mimic the team separator.
    const team = suffix.replace(/^(?:(?:hdr(?:10p(?:lus)?)?|hevc|avc|x26[456]|hun|eng)[._]+)+/i, '');
    return team.length <= 30 ? [team.toUpperCase()] : [];
  }

  function releaseTags(title, words) {
    const bluRay = /\b(?:blu ?ray|uhd ?bd)\b/.test(words);
    const discSize = /\b(?:uhd ?)?bd ?(?:25|50|66|100)\b/.test(words);
    const discRip = /\b(?:uhd ?)?(?:bd ?rip|br ?rip)\b/.test(words);
    const fullDisc = /\b(?:bdmv|bd ?iso|full disc|complete (?:uhd )?(?:blu ?ray|bd|disc)|full (?:uhd )?(?:blu ?ray|bd))\b/.test(words)
      || ((bluRay || discSize) && /\biso\b/.test(words));
    const remux = /\bremux\b/.test(words);
    const encode = discRip || (bluRay && !discSize && /\b(?:x264|x265|x266|av1)\b/.test(words))
      || ((bluRay || discSize || fullDisc) && /\b(?:re ?encode|encode)\b/.test(words));
    const inferredDisc = discSize && !fullDisc && !remux && !encode;
    const edition = remux ? ['REMUX'] : fullDisc || inferredDisc ? ['fullDisc'] : encode ? ['Encode'] : [];
    const hdr = [
      /\b(?:hdr10plus|hdr10p)\b|\bhdr10\+/i.test(title) && 'HDR10+',
      /\bhdr10\b(?!\+)/i.test(title) && 'HDR10',
      /\bhdr\b/.test(words) && 'HDR',
      /\b(?:dv|dovi|dolby vision)\b/.test(words) && 'Dolby Vision',
      /\bhlg\b/.test(words) && 'HLG',
    ].filter(Boolean);
    return {
      ...seriesTags(title),
      resolution: words.match(/\b(?:480|576|720|1080|1440|2160|4320)p\b|\b1080i\b/g)
        || (/\b(?:uhd|4k)\b/.test(words) ? ['2160p'] : []),
      source: [
        (bluRay || discSize || discRip || fullDisc) && 'Blu-ray',
        /\bweb ?dl\b/.test(words) && 'WEB-DL',
        /\bweb ?rip\b/.test(words) && 'WEBRip',
        /\bhdtv\b/.test(words) && 'HDTV',
      ].filter(Boolean),
      edition,
      inferredDisc,
      hdr: hdr.length ? hdr : ['SDR'],
      team: releaseTeam(title),
    };
  }

  function matchesReleaseFilters(entry, filters) {
    return filters.every(({ key, value }) => entry.tags[key].includes(value));
  }

  function selectedReleaseFilters(group) {
    return group.releaseFilters
      .map(({ key, select }) => ({ key, value: select.value }))
      .filter(({ value }) => value);
  }

  function keepFilterPosition(anchor, update) {
    const top = anchor.getBoundingClientRect().top;
    update();
    if (!anchor.getClientRects().length) return;
    const shift = anchor.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
  }

  function createReleaseFilters(group, content) {
    const panel = document.createElement('details');
    panel.className = 'makeup-release-filters';
    panel.lang = locale;
    const summary = document.createElement('summary');
    summary.textContent = t('releases.filters');
    const fields = document.createElement('div');
    fields.className = 'makeup-release-filter-fields';
    const seriesFields = document.createElement('div');
    seriesFields.className = 'makeup-series-filter-fields';
    group.seriesFields = seriesFields;
    group.releaseFilters = Object.entries({
      season: t('releases.season'),
      episode: t('releases.episode'),
      resolution: t('releases.resolution'),
      source: t('releases.source'),
      edition: t('releases.edition'),
      hdr: t('releases.dynamicRange'),
      team: t('releases.team'),
    }).map(([key, title]) => {
      const label = document.createElement('label');
      label.textContent = title;
      const select = document.createElement('select');
      select.className = 'makeup-button';
      select.setAttribute('aria-label', title);
      label.append(select);
      (key === 'season' || key === 'episode' ? seriesFields : fields).append(label);
      return { key, select, label };
    });
    group.releaseCount = document.createElement('span');
    group.releaseCount.setAttribute('role', 'status');
    fields.prepend(seriesFields);
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'makeup-button makeup-filter-reset';
    reset.textContent = t('releases.reset');
    reset.addEventListener('click', () => {
      keepFilterPosition(reset, () => {
        for (const { select } of group.releaseFilters) select.value = '';
        refreshReleaseFilters(group);
        refreshTorrentList(group);
      });
    });
    fields.append(reset, group.releaseCount);
    const [{ select: season }, { select: episode }] = group.releaseFilters;
    fields.addEventListener('change', event => {
      if (event.target.tagName !== 'SELECT') return;
      keepFilterPosition(event.target, () => {
        if (event.target === season) episode.value = '';
        refreshReleaseFilters(group);
        refreshTorrentList(group);
      });
    });
    const body = document.createElement('div');
    body.className = 'makeup-release-filter-body';
    const clip = document.createElement('div');
    clip.append(fields);
    body.append(clip);
    panel.append(summary, body);
    content.append(panel);
    return panel;
  }

  function refreshReleaseFilters(group) {
    let hasOptions = false;
    const [{ select: season }] = group.releaseFilters;
    const allEntries = [...group.filterableEntries];
    const draft = [];
    let matchingEntries = allEntries;
    for (const filter of selectedReleaseFilters(group)) {
      const matches = matchingEntries.filter(entry => matchesReleaseFilters(entry, [filter]));
      if (matches.length) {
        draft.push(filter);
        matchingEntries = matches;
      }
    }

    for (const { key, select, label } of group.releaseFilters) {
      const selected = draft.find(filter => filter.key === key)?.value || '';
      const constraints = draft.filter(filter =>
        filter.key !== key && !(key === 'season' && filter.key === 'episode'));
      const entries = key === 'episode' && !season.value ? [] :
        allEntries.filter(entry => matchesReleaseFilters(entry, constraints));
      const available = new Set(entries.flatMap(({ tags }) => tags[key]));
      const orderedValues = releaseFilterOrder[key];
      const values = orderedValues ? orderedValues.filter(value => available.has(value))
        : [...available].sort((a, b) => a.localeCompare(b, 'hu', { numeric: true }));
      select.replaceChildren(new Option(anyReleaseLabel, ''), ...values.map(value => {
        const name = key === 'edition' && value === 'fullDisc' ? t('releases.fullDisc')
          : key === 'episode' && value === 'fullSeason' ? t('releases.fullSeason') : value;
        return new Option(name, value);
      }));
      select.value = selected;
      label.hidden = key === 'episode' ? !season.value : !values.length;
      hasOptions ||= values.length > 0;
    }
    group.seriesFields.hidden = season.options.length < 2;
    group.filterPanel.hidden = !group.canLoadVersions && (allEntries.length < 2 || !hasOptions);
  }

  function releaseYear(title) {
    const [name, tags] = title.split(/[ ._-]+(?:S\d{1,2}(?:E\d{1,3})?|\d{3,4}[pi]|UHD|BluRay|WEB(?:[ ._-]?(?:DL|Rip))?|BDRip|DVDRip)\b/i, 2);
    if (tags === undefined) return;
    // Take the last year before the release tags to handle titles that contain a year themselves.
    const years = [...name.matchAll(/(?:[ ._-]+\(?|\()((?:19|20)\d{2})(?=$|[ ._)-])/g)];
    return years.at(-1)?.[1];
  }

  function addEntry(group, $target, torrent, additionalVersion = false) {
    if (blocklistEnabled && group.imdbId) group.blocklistYear ||= releaseYear(torrent.title);
    const $row = $(torrent.row);
    const link = torrent.row.querySelector(releaseLink);
    if (link) {
      showFullTitle(link);
      if (theme === 'brutecore' || isDefaultTheme) {
        const label = link.querySelector('nobr') || link;
        const parts = label.textContent.split(/(?<=[._])/);
        label.replaceChildren();
        parts.forEach((part, index) => {
          if (index) label.append(document.createElement('wbr'));
          label.append(part);
        });
      }
    }
    const titleBar = torrent.row.querySelector('.tabla_szoveg');
    const normalizedTitle = normalizeTitle(torrent.title);
    const tags = group.usesReleaseFilters ? releaseTags(torrent.title, normalizedTitle) : undefined;
    if (tags?.inferredDisc && titleBar) {
      const hint = document.createElement('span');
      hint.className = 'makeup-disc-hint';
      hint.lang = locale;
      hint.title = t('releases.discHint');
      hint.setAttribute('aria-label', hint.title);
      hint.textContent = 'ⓘ';
      titleBar.append(hint);
    }
    if (titleBar) {
      const badges = titleBar.parentElement.querySelectorAll(
        '.torrent_new, .torrent_ok, .torrent_unchecked, .torrent_err, .torrent_gold, .torrent_hidden'
      );
      if (badges.length) {
        const statusIcons = document.createElement('span');
        statusIcons.className = 'makeup-status-icons';
        statusIcons.append(...badges);
        if (isSpooky) titleBar.after(statusIcons);
        else titleBar.append(statusIcons);
      }
    }
    if (hasCovers) $row.find('.box_feltolto2').remove();
    if (group.imdbId && !wideList) $row.find('.siterank').remove();
    if (wideList) {
      torrent.row.querySelectorAll('.siterank span[title]').forEach(showFullTitle);
    }
    if (group.cover && torrent.cover) {
      $row.find('.infobar').remove();
      $row.on('mouseenter', () => {
        if (!usableCover(torrent.cover) || group.cover.getAttribute('src') === torrent.cover) return;
        group.cover.src = torrent.cover;
        group.cover.hidden = false;
      });
    }
    const $extra = $row.find('.torrent_txt_also');
    if (!$extra.children().length) {
      $extra.remove();
      $row.find('.torrent_txt').removeClass('torrent_txt').addClass('torrent_txt2');
    }

    const $entry = $('<div class="makeup-entry">').prop('hidden', additionalVersion).append(torrent.row, torrent.detail).appendTo($target);
    group.entries.push({
      element: $entry[0],
      additionalVersion,
      rowClasses: $row.children('.box_nagy, .box_nagy2')[0]?.classList,
      detailClasses: torrent.detail?.classList,
      cover: torrent.cover,
      tags,
      normalizedTitle,
    });
  }

  function loadOtherVersions(group, $entries, id, $button, $feedback) {
    if ($button.prop('disabled')) return;
    const loadError = t('releases.loadError');
    $button.prop('disabled', true);
    $feedback.text(t('releases.loading'));

    $.ajax({
      url: location.origin + '/ajax.php',
      method: 'GET',
      data: { action: 'other_versions', id: group.imdbId.slice(2), fid: id, details: 1 },
      dataType: 'html',
      timeout: 10000,
    })
      .done((html) => {
        if (typeof html !== 'string') {
          $feedback.text(loadError);
          return;
        }
        // A template keeps response resources and scripts inert while extracting text and IDs.
        const template = document.createElement('template');
        template.innerHTML = html;
        const response = template.content;
        const rows = response.querySelectorAll('.box_torrent_mini, .box_torrent_mini2');
        const initialLength = group.entries.length;
        let invalidResponse = false;
        for (const row of rows) {
          const link = row.querySelector('.box_txt_ownfree a[href*="action=details"], .torrent_txt_mini a[href*="action=details"], .torrent_txt_mini2 a[href*="action=details"]')
            || row.querySelector('a[href*="torrents.php?action=details"]:not([href*="peers="])');
          const versionId = torrentId(link);
          if (!versionId) {
            invalidResponse = true;
            continue;
          }
          if (torrentIds.has(versionId)) continue;

          addEntry(group, $entries, createVersion(row, link, versionId), true);
          torrentIds.add(versionId);
        }

        if (!rows.length && html.trim() && !response.querySelector('.lista_mini_error, .lista_mini_all')) {
          invalidResponse = true;
        }
        const added = group.entries.length - initialLength;
        if (added) {
          const focused = document.activeElement;
          const panel = group.filterPanel;
          const anchor = focused === group.versionsButton ? focused
            : panel?.open && (panel.contains(focused) ? focused : panel.firstElementChild);
          const bounds = anchor && anchor.getBoundingClientRect();
          if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
            keepFilterPosition(anchor, () => refreshTorrentList(group));
          } else {
            refreshTorrentList(group);
          }
        }
        // Empty bodies and mini-list containers alone do not prove a successful empty result.
        group.versionsLoaded = rows.length > 0 && !invalidResponse;
        $feedback.text(invalidResponse ? loadError : added ? t('releases.loaded', { count: added }) : t('releases.noneAdded'));
      })
      .fail(() => $feedback.text(loadError))
      .always(() => $button.prop('disabled', false));
  }

  function createVersion(source, link, id) {
    const title = link.title || link.textContent.trim();
    const $row = $(`
      <div class="box_torrent">
        <div class="box_alap_img"></div>
        <div class="box_nagy2">
          <div class="box_nev2">
            <div class="tabla_szoveg">
              <div class="torrent_konyvjelzo2" style="cursor:pointer"></div>
              <div class="torrent_txt2"><a></a></div>
            </div>
          </div>
          <div class="box_feltoltve2"></div><div class="box_meret2"></div>
          <div class="box_d2"></div><div class="box_s2"></div><div class="box_l2"></div>
        </div>
      </div>
    `);
    $row.find('.torrent_txt2 a').attr({
      href: 'torrents.php?action=details&id=' + id,
      onclick: `torrent(${id}); return false;`,
      title,
    }).text(title);
    $row.find('.torrent_konyvjelzo2').attr('onclick', `konyvjelzo('${id}');`);

    const icon = source.querySelector('.box_alap_img img');
    const iconUrl = mediaUrl(icon?.getAttribute('src'), 'icon');
    if (iconUrl) $row.find('.box_alap_img').append(createImage(iconUrl, icon.alt, icon.title));
    const uploaded = source.querySelector('.box_feltoltve_other_short, .box_feltoltve2_short, .box_feltoltve2');
    if (uploaded) {
      const $date = $row.find('.box_feltoltve2');
      for (const part of uploaded.childNodes) {
        $date.append(part.nodeName === 'BR' ? $('<br>') : document.createTextNode(part.textContent));
      }
    }
    for (const column of ['.box_meret2', '.box_d2', '.box_s2', '.box_l2']) {
      $row.find(column).text(source.querySelector(column)?.textContent.trim() || '');
    }
    const detail = $('<div class="torrent_lenyilo" style="display:none">').attr('id', id)[0];
    return { row: $row[0], detail, title };
  }
})();
