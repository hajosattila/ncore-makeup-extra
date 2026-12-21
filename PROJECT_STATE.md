# Project state

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. This snapshot describes stable desktop v0.7.93. Desktop development continues on `testing`.
Verify remote refs before continuing; commit IDs below are reference points, not permanent branch heads.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop v0.7.93 |
| testing | Desktop testing 0.7.93.5 with blocklist audit and display fixes |
| feature/i18n | Integrated localization feature, final feature build 0.7.88.7 |
| feature/cinema-view | Isolated Cinema View experiment; retains the prior testing history |
| theme/mobile | Separate mobile userscript, last inspected `83985f6` |
| extension | Separate browser extension, last inspected `dc33987` |

The former desktop theme branches remain consolidated. `theme/brutecore`, `theme/default`, `theme/spooky`, `theme/mousy` were removed; their full histories are ancestors of testing through `e353918`. Earlier `test`, `experimental`, and `feature/mobile-layout` are obsolete. Do not recreate them. Main was not changed by consolidation.

## Released desktop state
- Main v0.7.93 adds the HU / EN toggle, bilingual setting hints, and optional direct none.st links. It restyles the four base MAKEUP buttons and centers the Ko-fi cup with a four-second border trail that respects reduced motion.
- Main v0.7.92 adds synchronized English metadata name and description for Greasy Fork.
- Main v0.7.91 keeps the MAKEUP menu open across same-tab streaming provider selection. Outside clicks, page scroll, Escape and the trigger close the menu. The user verified the behavior on the live site with testing 0.7.90.1.
- Main v0.7.90 updates the localized Ko-fi card heading and subtitle for mobile view development support.
- Main v0.7.88 ships the embedded xMaS menu button artwork.
- Main v0.7.87 shows up to four releases in collapsed cover groups.
- Main v0.7.86 expands the local sports filter with Formula, cycling, cup and NASCAR series titles.
- Main v0.7.85 groups update notice and changelog items by category within each release, including older entries.
- Main and the active desktop test baseline support nDefault, nCold, nSpring, BruteCore, Spookye and Xmas.
- Grouped cover view and native wide list; dynamic release filters, blacklist/manual rules, coverless filtering, local keyword-based sports filtering and optional streaming discovery buttons.
- Main v0.7.84: shared frame for the two view choices, selected background/bottom indicator, previews scaled to 92%, `Tartalom` renamed `Szűrés`, shorter setting labels. Settings icons and positions were retained.
- Menu identity: compact uppercase MAKEUP trigger; compact project footer with logo, full nCore Makeup Extra name, version and Archttila author. Changelog/GitHub controls have matching compact hover areas. Support section remains.
- Settings tabs: Szűrés and Felület. Preserve the existing arrangement and behavior unless asked.
- Streaming buttons use compact single-line uppercase labels. Sports hiding uses local title keywords, not native inverse-tag search.
- Unsupported themes show no Makeup UI.

## Experimental desktop work
- Testing 0.7.93.5 indexes the first group per IMDb ID and updates only the affected search row when a year arrives (PERF-003). PERF-004 remains deferred. In the Chromium fixture, eight linear group searches became eight index lookups and two arriving years triggered no full search passes.
- BUG-001 is fixed for new automatic title rules. Their display titles are stored separately under `blocklistAutomaticTitles` while the existing rule text and matching semantics remain intact. Historical unmarked rules are indistinguishable from manual keywords and stay editable there. Remove a legacy rule and hide the release again to give it a visual row. Routed Chromium fixtures verified both views and languages across all six desktop themes.
- Testing 0.7.93.4 limits release filter changes, group expansion and AJAX additions to one group eligibility pass (PERF-001). Row striping, cover selection and list summaries still use the full list. Sports, blocklist changes and shared cover failures still reevaluate all groups. Routed Chromium fixtures matched previous results in both views across all six themes and reduced local eligibility passes from three groups to one per refresh. The user accepted PERF-001 after live nCore testing.
- Testing 0.7.93.3 computes technical release tags only for groups with release filters and reuses the normalized release title (PERF-002). Filter panels are still initialized before interaction. Routed Chromium fixtures verified all six desktop themes, both filter settings, wide view, and additional releases. The user accepted PERF-002 after live nCore testing.
- Testing 0.7.93.2 skips unchanged settings tab writes (PERF-005) and avoids the extra title scan caused by its own text replacements in the other-versions observer (PERF-006). Routed Chromium fixtures covered all six desktop themes, tab persistence, and initial and dynamic title updates. The user accepted both fixes after live nCore testing.
- The testing script tracks the stable application baseline. The previous testing tip (`ed938c3`) and experimental Mousy work remain in its history and on `feature/cinema-view`.
- Cinema View development is paused on `feature/cinema-view`. Migrate its interface to the shared localization API when it is ready for integration. Cinema View integration into `testing` requires explicit approval.

## Desktop localization
- `locales/hu.json` and `locales/en.json` are the translation sources. `scripts/sync-i18n.mjs` validates and embeds them in the standalone userscript. The lookup supports named parameters, plural forms and per-key Hungarian fallback.
- `makeupLanguage` defaults to `auto`: use Hungarian for a Hungarian browser language, English for other valid browser languages and Hungarian if the browser language is absent or invalid. Explicit choices override detection.
- The HU / EN button at the right edge of the Layout heading shows the effective language. Activating it saves the other language and reloads through the existing menu restore path, which restores focus to the button. Existing automatic preferences still use browser detection.
- The feature build uses its own Violentmonkey identity and update URL. Its storage is isolated from other builds. All existing keys and formats are retained, and the language selector only adds `makeupLanguage`.
- Release filter values and blocklist search use underlying identifiers and data. A placeholder for an unknown title stays display-only.
- Stable bilingual release notes begin at v0.7.89. The feature channel retains its test notes. The English interface displays only English entries from the start of localization. The Hungarian interface displays the full Hungarian history.
- The user approved the tested i18n implementation. The release changelog was verified in routed Chromium fixtures for both languages and all six desktop themes.

## UI decisions and regression-sensitive areas
- Wide-list hide action should be a discreet 14–16px eye-off icon inline beside the uploader where stable, with the original Hungarian action as title/aria-label. No extra row or table column, extra wrapping or increased row height.
- Historical reports: blacklist fallback broke the browser header; eye icons disappeared for some wrapped release names. These are regression targets, not confirmed current failures. Inspect current DOM before assuming a cause or claiming a fix.
- Blacklist dropdown is an overlay constrained to viewport; retain storage, matching, filtering and restore behavior.
- Grouping relies on available media identifiers. A missing IMDb link/identifier can prevent grouping; never group unrelated items solely by shared artwork. The historical Deep Water Secrets report was not conclusively diagnosed.
- Main README hero remains images/fokep.png. Main README introduction was supplied by the user; security/privacy prose and the ongoing-development screenshot disclaimer were removed. Test README is deliberately short. Extension README has no installation button.

## Independent tracks (do not synchronize automatically)
### Mobile: theme/mobile
Mobile userscript, not the browser extension and not a desktop theme cleanup target. User wants optional Poster Grid and Compact List plus an interactive mobile detail screen: compact navigation/search/filter controls, hero/media summary, real IMDb metadata when available, collapsible release groups and compact bookmark actions. Original concept uses a dark Catppuccin-style palette and touch-friendly spacing. Current implementation previously differed visibly from the concept (oversized controls/posters, missing metadata, poster crop used as hero). These remain visual acceptance concerns; inspect the branch and actual UI before further implementation. Rich metadata/backdrops require real data sources. An unintended desktop changelog sync was reverted; keep this track independent.

### Extension: extension
Separate browser-extension project; tree includes extension/, src/, package.json and its own documentation. The user explicitly chose to retain it. Do not remove its code or propagate desktop userscript work into it without a request. README is an extension-specific brief development notice and stable-userscript link, without installation CTA. Its completion/packaging/store status was not verified in this handoff.

## Important files/components
- makeup.user.js: userscript metadata; early theme guard; injected CSS; MAKEUP/settings/footer; createUpdateNotice parser/render; refreshTorrentList/addGroup/addEntry; release filters; blacklist actions/read/save/filter/restore; alignDetailPanels and theme-specific forum/utility layout.
- GM storage includes torrentBrowserView, blocklist, blocklistEnabled, releaseFiltersEnabled, hideCoverless, hideSportsEvents, watchDiscoveryEnabled, hideAdBanners, directLinksEnabled, updateNoticesEnabled, makeupSettingsTab and makeupLastSeenVersion. Preserve compatibility.
- CHANGELOG.md and CHANGELOG.en.md: Hungarian release history and matching English entries starting with i18n. The embedded copies are generated.
- scripts/sync-changelog.mjs and scripts/sync-i18n.mjs: generate and check embedded release notes and UI dictionaries.
- README.md: branch-specific documentation and install link.
- images/: screenshots and hero; fonts/creepster/: Spookye font assets.

## Public documentation
- The approved Hungarian and English READMEs share a layout with localized settings screenshots and links to the stable desktop userscript.
- Development branches maintain their own README and installation channel.

## Next steps
Do not release experimental Mousy support incidentally. Continue using one shared desktop test branch; mobile and extension require explicit separate requests.
