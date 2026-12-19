# Project state

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. Cinema View development branch: `feature/cinema-view`, based on testing `ed938c3`.
This snapshot follows the v0.7.88 release (`8c958d5`). Verify remote refs before continuing; commit IDs below are reference points, not permanent branch heads.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop v0.7.88, `8c958d5` |
| testing | Main v0.7.88 code baseline, distributed as testing 0.7.88.3 |
| feature/cinema-view | Isolated Cinema View development and update channel |
| theme/mobile | Separate mobile userscript, last inspected `83985f6` |
| extension | Separate browser extension, last inspected `dc33987` |

The former desktop theme branches remain consolidated. `theme/brutecore`, `theme/default`, `theme/spooky`, `theme/mousy` were removed; their full histories are ancestors of testing through `e353918`. Earlier `test`, `experimental`, and `feature/mobile-layout` are obsolete. Do not recreate them. Main was not changed by consolidation.

## Released desktop state
- Main v0.7.88 ships the embedded xMaS menu button artwork.
- Main v0.7.87 shows up to four releases in collapsed cover groups.
- Main v0.7.86 expands the local sports filter with Formula, cycling, cup and NASCAR series titles.
- Main v0.7.85 groups update notice and changelog items by category within each release, including older entries.
- Main supports nDefault, nCold, nSpring, BruteCore, Spookye and Xmas.
- Grouped cover view and native wide list; dynamic release filters, blacklist/manual rules, coverless filtering, local keyword-based sports filtering and optional streaming discovery buttons.
- Main v0.7.84: shared frame for the two view choices, selected background/bottom indicator, previews scaled to 92%, `Tartalom` renamed `Szűrés`, shorter setting labels. Settings icons and positions were retained.
- Menu identity: compact uppercase MAKEUP trigger; compact project footer with logo, full nCore Makeup Extra name, version and Archttila author. Changelog/GitHub controls have matching compact hover areas. Support section remains.
- Settings tabs: Szűrés and Felület. Preserve the existing arrangement and behavior unless asked.
- Streaming buttons use compact single-line uppercase labels. Sports hiding uses local title keywords, not native inverse-tag search.
- Unsupported themes show no Makeup UI.

## Deferred desktop work
- Experimental Mousy support was removed from active desktop scripts. Earlier work remains in Git history if needed for a future implementation.

## Cinema View feature branch
- Independent userscript identity and update URL; feature build 0.7.88.5. Use the existing feature installation via its README and disable other desktop Makeup scripts during the trial.
- Cinema captions show the nCore catalog title and known year. Native pagination preserves Cinema activation in the URL. Infinite scroll reuses validated pager links and search parameters; fetched releases are deduplicated by torrent ID and grouped by catalog ID when available.
- Modal v2 adds a compact header, structured release cards, resolution/range filters, and collapsible series packs and episodes. The existing related-release endpoint may return a partial list.
- Metadata provenance: result rows provide the catalog title, IMDb ID and explicitly shown rating when present. The year can also come from an identifiable release-name year. The modal can read a matching catalog rating or explicit Movie/TV structured data from the same-origin torrent detail page. Original title, Hungarian description, genre, duration, people and trailer are optional; consistently filling missing fields requires an additional verified source. No new external data provider.
- Chromium fixtures covered six theme IDs, 5/2-column layout, native pagination fallback, retries, deduplication, modal filters, keyboard focus, touch and request abort. In one fixture, processing four pages grew from 16 to 34 cards, roughly 278 more DOM nodes and 128 KiB more post-GC JS heap. Live authenticated nCore verification is still pending. Integration into testing requires explicit approval.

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
Any future Mousy implementation is a separate task. Continue using one shared desktop test branch; mobile and extension require explicit separate requests.
