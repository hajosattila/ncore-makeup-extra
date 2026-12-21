# Project state

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. Cinema View development branch: `feature/cinema-view`, based on testing `ed938c3`.
Handoff baseline: feature build 0.7.88.17 at `f7253af`. The working tree was clean before this documentation update. Main and testing refs were verified read-only. Verify remote refs again before continuing.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop v0.7.88, verified tip `c4495ba` |
| testing | Main v0.7.88 code baseline, testing 0.7.88.3, verified tip `9e91dd1` |
| feature/cinema-view | Distributed feature 0.7.88.17, application tip `f7253af` |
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
- Independent userscript identity and update URL; feature build 0.7.88.17. Use the existing feature installation via its README and disable other desktop Makeup scripts during the trial.
- Native pagination preserves Cinema activation. Infinite scroll reuses validated pager links and search parameters. Cards and modal share metadata by IMDb title ID, otherwise by torrent ID. Later releases and duplicate pages can fill missing fields. Captions prefer localized/catalog titles, original or structured names, parsed release names, then raw names. Catalog years take precedence over bounded release years. Ratings remain modal-only.
- Phase 1 metadata reads the IMDb-matched native `.inforbar_txt` block, adjacent uploader synopsis, and validated detail poster. Verified detail fields take precedence over list catalog values. Release years remain separate. Updating details refreshes the existing card. Synopsis and non-film runtimes stay scoped to the selected torrent response. Native synopsis recognition is conservative and does not infer a language from the page locale.
- Phase 2 fills missing captions from visible, IMDb-identified cards using the native detail endpoint. The viewport queue starts up to four concurrent background requests without a fixed delay. Each IMDb title occupies its slot until the request settles, including on cancellation. It stops while the view is closed, the tab is hidden, or a modal takes priority. HTTP/network failures and timeouts suspend background work until the page is reloaded. The 96-title session cache retains verified years for 30 minutes and incomplete results for five. Verified native years also persist across reloads in userscript storage for 30 days, up to 2,000 IMDb IDs. A fresh verified native year takes precedence over a stored year, which takes precedence over list and release years. The existing torrent-context request cache is shared with the modal; related releases and the IMDb fallback remain modal-only.
- Modal filters and badges use global release tags. The global SDR fallback also covers unknowns, so Cinema requires explicit SDR or supporting 8-bit/AVC evidence without high-bit-depth hints. This is a filename inference, not stream inspection. Each season has one collapsible block containing packs and an episode selector. Multi-season packs and unclassified releases remain available separately.
- Modal UI phase 1 is distributed in feature build 0.7.88.17 for authenticated nCore acceptance testing. The theme-aware header uses a gradient until a verified backdrop can be supplied. Films use initially closed, counted resolution cards with one active category and compact expandable release rows. HDR/DV/SDR filters apply to the category counts. For other resolutions, the detail list still offers exact resolution filters. Series retain their season and episode controls. Backdrop sourcing and any separate series redesign are deferred. When the source is missing, release headings use explicit range tags or recognized audio.
- The modal refinement aligns the header poster and title at the top and adds a shared details panel for film and series releases. Collapsed rows expose icon links. Expanded rows show labeled detail and download actions, using the existing validated native download URL when available. Magnet is a disabled placeholder. Authenticated nCore verification is pending.
- The download fix reads the native signed link from the existing Cinema detail response and attaches it only to the same torrent ID. It also accepts a validated link already present in native inline details. Signed links stay in the current request context. User activation of a collapsed row with no existing link shows a loading status and reuses the bounded detail request cache to fetch only that torrent. The collapsed action group includes a disabled Magnet icon and a download button. Activating that button resolves a missing link before starting the native download, with loading and error feedback. Reopening the row reuses the result. Unclassified release headings read “Egyéb kiadás”.
- Validation: earlier routed Chromium fixtures covered six theme IDs, grid/list restoration, pagination, retries, deduplication, modal filters, keyboard focus, touch and request abort. The latest icon/download change was tested in default desktop and narrow Xmas fixtures, including an intercepted download, missing links and HTTP errors. These tests are simulated; authenticated nCore acceptance of 0.7.88.17 remains pending.
- Relevant application milestones: `a53d2a7` modal UI phase 1; `050868a` header and expanded actions; `359a0df` user-triggered download lookup; `f7253af` three compact action icons, loading/error feedback and final heading fallback. All are pushed to this feature branch. There are no unpublished application changes at handoff.
- Native DOM evidence came from anonymized nCore HTML/JavaScript exports supplied in chat. Their scripts were not executed. Those attachments and scratch browser tests are not repository fixtures; request fresh evidence if a live DOM problem cannot be reproduced from repository code.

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
- Await the user's live nCore test of feature 0.7.88.17, especially download behavior in collapsed/expanded rows, correct torrent IDs, missing-link feedback, and series releases. No remaining reported defect is confirmed fixed in the authenticated site until that acceptance test.
- Continue Cinema work on `feature/cinema-view`. Integration into testing or main requires explicit destination approval. Session closure authorizes documentation handoff only. The user explicitly requested no main changes.
- Backdrop sourcing, Magnet functionality and further series UI redesign remain deferred. Magnet is disabled with the “Hamarosan” tooltip.
- A download link unavailable in all existing responses is fetched only on actual user activation. Opening a row resolves its link without downloading; clicking its download control resolves the link and starts the native download. Do not introduce bulk download-link prefetching.
- Any future Mousy implementation is a separate task. Mobile and extension require explicit separate requests.
