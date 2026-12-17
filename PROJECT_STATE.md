# Project state

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. Current development branch: `testing`.
This snapshot follows commit `234f304` (category-grouped update notices). Verify remote refs before continuing; commit IDs below are reference points, not permanent branch heads.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop v0.7.84, `e5aff11` |
| testing | Main v0.7.84 baseline + experimental Mousy support + grouped update notices |
| theme/mobile | Separate mobile userscript, last inspected `83985f6` |
| extension | Separate browser extension, last inspected `dc33987` |

Only these four remote branches remained after consolidation. `theme/brutecore`, `theme/default`, `theme/spooky`, `theme/mousy` were removed; their full histories are ancestors of testing through `e353918`. Earlier `test`, `experimental`, and `feature/mobile-layout` are obsolete. Do not recreate them. Main was not changed by consolidation.

## Released desktop state
- Main supports nDefault, nCold, nSpring, BruteCore, Spookye and Xmas; Mousy is experimental on testing only.
- Grouped cover view and native wide list; dynamic release filters, blacklist/manual rules, coverless filtering, local keyword-based sports filtering and optional streaming discovery buttons.
- Main v0.7.84: shared frame for the two view choices, selected background/bottom indicator, previews scaled to 92%, `Tartalom` renamed `Szűrés`, shorter setting labels. Settings icons and positions were retained.
- Menu identity: compact uppercase MAKEUP trigger; compact project footer with logo, full nCore Makeup Extra name, version and Archttila author. Changelog/GitHub controls have matching compact hover areas. Support section remains.
- Settings tabs: Szűrés and Felület. Preserve the existing arrangement and behavior unless asked.
- Streaming buttons use compact single-line uppercase labels. Sports hiding uses local title keywords, not native inverse-tag search.
- Unsupported themes show no Makeup UI.

## Unreleased work on testing
1. Existing Mousy work retained during consolidation (`b63dbc1`): theme recognition, menu alignment, scoped comment/avatar/header and forum layout corrections, hit-and-run alignment. This is preserved experimental work, not a new claim of complete theme compatibility.
2. `234f304`: update-notice items grouped by category **within each release**. Each category has one icon/heading and a semantic bullet list. Both latest-release and expanded-history views use this rendering. Previously each item repeated its category/icon.
   - Checks: JavaScript syntax, embedded changelog consistency, whitespace; mocked renderer verified repeated categories, order, release boundaries and both views.
   - Pending: user visual acceptance/live browser review and explicit approval to publish. No version bump or official changelog entry yet.
3. These handoff documents are documentation-only. No application changes are part of their creation.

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
- GM storage includes torrentBrowserView, blocklist, blocklistEnabled, releaseFiltersEnabled, hideCoverless, hideSportsEvents, watchDiscoveryEnabled, hideAdBanners, updateNoticesEnabled, makeupSettingsTab and makeupLastSeenVersion. Preserve compatibility.
- CHANGELOG.md: official released history. Embedded copy is generated, not manually edited.
- scripts/sync-changelog.mjs: generates/checks the embedded changelog.
- README.md: branch-specific documentation and install link.
- images/: screenshots and hero; fonts/creepster/: Spookye font assets.

## Next steps
Obtain visual feedback on category grouping, fix only what is needed on testing, then release the specifically approved changes to main with release metadata and changelog. Do not release experimental Mousy support incidentally. Continue using one shared desktop test branch; mobile and extension require explicit separate requests.
