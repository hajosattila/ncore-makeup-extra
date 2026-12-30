# Project state

## Workflow 1.2.1 continuation checkpoint

- Repository: `hajosattila/ncore-makeup-extra`; state branch: `experiment/mafab-synopsis`; remote ref: `refs/heads/experiment/mafab-synopsis`.
- Verified pre-state-update checkpoint: `1f71710cd33b9047fdd500ce21db724a94e3003c`. The subsequent state-only commit extends this checkpoint; verify the live remote ref and ancestry on ENTRY. Do not treat the latest tip alone as proof of a prior EXIT checkpoint.
- This is a documentation migration, not a new implementation task or acceptance decision. Existing branch-specific status and pending work below remain authoritative. Resume an explicit EXIT handoff on its recorded branch; defaults apply only to fresh tasks.


The browser extension project is permanently **DISCONTINUED**. The project remains userscript-only.

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. This branch continues the Mafab synopsis recovery on `experiment/mafab-synopsis`; `feature/cinema-view` is an independent baseline track.
Phase 01 synchronized desktop testing 0.7.96.3 onto Cinema View (`026a663`). Verify remote refs before continuing.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop 0.7.96 (`8ce8643`) |
| testing | Desktop testing 0.7.96.3 (`78ef836`) with CQ-001 accepted after five live regression checks |
| feature/cinema-view | Independent desktop feature build 0.7.96.7, application commit `964d926` |
| theme/mobile | Separate mobile userscript |

The former desktop theme branches remain consolidated. `theme/brutecore`, `theme/default`, `theme/spooky`, `theme/mousy` were removed; their full histories are ancestors of testing through `e353918`. Earlier `test`, `experimental`, and `feature/mobile-layout` are obsolete. Do not recreate them. Main was not changed by consolidation.

## Released desktop state
- Main 0.7.96 includes the Security & Reliability Audit fixes. The Cinema View branch also picks up the testing-only `supercars` keyword and the accepted CQ-001 IMDb cache-read fallback.
- Main supports nDefault, nCold, nSpring, BruteCore, Spookye and Xmas.
- Grouped cover view and native wide list; dynamic release filters, blacklist/manual rules, coverless filtering, local keyword-based sports filtering and optional streaming discovery buttons.
- Menu identity: compact uppercase MAKEUP trigger; compact project footer with logo, full nCore Makeup Extra name, version and Archttila author. Changelog/GitHub controls have matching compact hover areas. Support section remains.
- Settings tabs: Szűrés and Felület. Preserve the existing arrangement and behavior unless asked.
- Streaming buttons use compact single-line uppercase labels. Sports hiding uses local title keywords, not native inverse-tag search.
- Unsupported themes show no Makeup UI.

## Deferred desktop work
- Experimental Mousy support was removed from active desktop scripts. Earlier work remains in Git history if needed for a future implementation.

## Cinema View feature branch
- Independent userscript identity and update URLs. The current feature build is 0.7.96.7. Use the existing feature installation via its README and disable other desktop Makeup scripts during the trial.
- Native pagination preserves Cinema activation. Infinite scroll reuses validated pager links and search parameters. Cards and modal share metadata by IMDb title ID, otherwise by torrent ID. Later releases and duplicate pages can fill missing fields. Captions prefer localized/catalog titles, original or structured names, parsed release names, then raw names. Catalog years take precedence over bounded release years. Ratings remain modal-only.
- Phase 1 metadata reads the IMDb-matched native `.inforbar_txt` block, adjacent release-specific uploader description, and validated detail poster. Verified detail fields take precedence over list catalog values. Release years remain separate. Updating details refreshes the existing card. Uploader descriptions and non-film runtimes stay scoped to the selected torrent response. Native description recognition is conservative and does not infer a language from the page locale.
- Phase 2 fills missing captions from visible, IMDb-identified cards using the native detail endpoint. The viewport queue starts up to four concurrent background requests without a fixed delay. Each IMDb title occupies its slot until the request settles, including on cancellation. It stops while the view is closed, the tab is hidden, or a modal takes priority. HTTP/network failures and timeouts suspend background work until the page is reloaded. The 96-title session cache retains verified years for 30 minutes and incomplete results for five. Verified native years also persist across reloads in userscript storage for 30 days, up to 2,000 IMDb IDs. A fresh verified native year takes precedence over a stored year, which takes precedence over list and release years. The existing torrent-context request cache is shared with the modal; related releases and the IMDb fallback remain modal-only.
- Modal filters and badges use global release tags. The global SDR fallback also covers unknowns, so Cinema requires explicit SDR or supporting 8-bit/AVC evidence without high-bit-depth hints. This is a filename inference, not stream inspection. Each season has one collapsible block containing packs and an episode selector. Multi-season packs and unclassified releases remain available separately.
- Films use initially closed, counted resolution cards with one active category and compact expandable release rows. HDR/DV/SDR filters apply to the category counts. For other resolutions, the detail list still offers exact resolution filters. Series retain their season and episode controls. Backdrop sourcing and any separate series redesign are deferred. When the source is missing, release headings use explicit range tags or recognized audio.
- The modal refinement aligns the header poster and title at the top and adds a shared details panel for film and series releases. Collapsed rows expose icon links. Expanded rows show labeled detail and download actions, using the existing validated native download URL when available. Magnet is a disabled placeholder. Authenticated nCore verification is pending.
- The download fix reads the native signed link from the existing Cinema detail response and attaches it only to the same torrent ID. It also accepts a validated link already present in native inline details. Signed links stay in the current request context. User activation of a collapsed row with no existing link shows a loading status and reuses the bounded detail request cache to fetch only that torrent. The collapsed action group includes a disabled Magnet icon and a download button. Activating that button resolves a missing link before starting the native download, with loading and error feedback. Reopening the row reuses the result. Unclassified release headings read “Egyéb kiadás”.
- Native DOM evidence came from anonymized nCore HTML/JavaScript exports supplied in chat. Their scripts were not executed. Those attachments and scratch browser tests are not repository fixtures; request fresh evidence if a live DOM problem cannot be reproduced from repository code.

## Phase 00 — Mafab synopsis recovery

- Recovery checkpoint for `experiment/mafab-synopsis`, version 0.7.96.7.8. The archive export has SHA-256 `9828a7d86aae4385f2b8c221b2aeeae7a7cf97e6736a56d2a884cddb9a3d506f`. The original local commit `a999446` was unavailable. The recovery uses the verified `feature/cinema-view` checkpoint `8b33270c4e5f02ef447f9b0be97532c38c10f9ec`, whose application bytes match the 0.7.96.7 baseline `964d9263228c330532cfacd0ff5a63d0171409e3`. The recovery commit does not recover the original Git history.
- The userscript is preserved byte for byte. The HU/EN dictionaries were synchronized from its embedded translations. The B+ modal was visually accepted at 0.7.96.7.7. The final export shows the complete synopsis without its preview controls, uses the localized Other category, and displays the Mafab.hu source link inside the Hungarian-language synopsis paragraph.
- Syntax, locale and changelog consistency checks passed. Chromium fixtures passed 24 cases across six themes, HU/EN and 640/1280 px for Cinema entry, the Movie Modal, complete synopsis, localized resolution, and return to the grid. Seven parser and adapter checks passed for synthetic lookup, year and ID mismatch, series rejection, ambiguity, timeout and foreign-host rejection. No Mafab requests were observed. Live nCore acceptance and importing real local files were outside this verification.
- The checkpoint contains synthetic examples only. Keep real Mafab fixtures and synopsis content outside Git. Live integration, release and automated Mafab access remain out of scope. The recovered Movie Modal baseline is available for Phase 03 entry review. Series Modal implementation has not started.

## Cinema View — Phase 01 baseline synchronization
- Preserved the feature stylesheet, cards, pagination, modal, metadata and caption caches, film/series release controls, and user-initiated download flows. Shared controls and notices now use the existing HU/EN dictionaries. Cinema-specific text retains its earlier language. Full Cinema localization is deferred.
- Adopted desktop preference and blocklist validation and recovery, trusted input checks, related-release retry and timeout, URL validation, release filter optimizations, and CQ-001. Kept Cinema eligibility separate from collapsed list row limits. Desktop expansion and Cinema share related-release response parsing, and incomplete results remain retryable and are excluded from the shared cache. The live empty-response format remains unverified.
- Phase 01 validation passed in routed Chromium fixtures across six themes, two views and two languages for Cinema entry, the grid, modal, list restoration, and CQ-001. Focused fixtures also verified automatic pagination, malformed pager links, and partial related-release retries without duplicates. These tests use mock nCore and storage responses. Authenticated downloads and visual acceptance remain open.
- CQ-002 and CQ-003 remain deferred for broader integration into testing. CQ-004 is deferred to future view work and CQ-005 to relevant settings-table changes. The feature freeze remains in effect outside the authorized synchronization. No stable release is recommended.

## Cinema View — Phase 02.2 movie modal refinement
- Feature build 0.7.96.5 is based on 0.7.96.4 (`026a663`). The shared modal header draws a clipped, blurred backdrop from its already decoded, validated poster. The current native parser exposes posters only. No additional image or metadata request is made for the backdrop. Failed or missing posters retain the existing themed gradient.
- Movie resolution cards preserve their unfiltered positions and update their filtered counts. Zero-match cards are disabled, and an empty category closes. The modal uses a single themed keyboard focus outline on the close button, resolution cards, and release actions. Expanded movie rows share one rounded surface with a subdued accent. Compact rows and series grouping are unchanged. Metadata separators appear only between actual values.
- Routed Chromium fixtures passed all six desktop themes at 1280 and 360 px, covering poster success and fallback, long titles, missing metadata, stable resolution cards, expanded/compact rows, keyboard focus, a series header, and intercepted direct and on-demand downloads. Authenticated nCore and its native theme styles still require live visual acceptance.

## Cinema View — Phase 02.2.2 metadata reliability
- Phase 02.2 passed live acceptance per the user's report. Phase 02.2.2 uses the same nCore responses to fill missing native fields from validated structured data. It considers the structured fallback for missing, unusable, and ambiguous native panels and requires an unambiguous exact match when the title has a known IMDb ID.
- Native, structured, and catalogue values retain distinct priorities in the modal and caption cache. Episode and season metadata stay scoped to the current release. Film headers withhold release descriptions pending a reliable synopsis source, while release-specific descriptions are still parsed and verified series or episode contexts may display them. Missing scores and separators remain absent. Poster fallback, endpoints, permissions, request scheduling and deduplication are unchanged.
- Version 0.7.96.6 passed 30 isolated parser, cache and metadata rendering assertions. Routed Chromium fixtures passed all six themes in HU at 1280 px and EN at 360 px, including filters, film/series headers, poster fallback, and intercepted direct and on-demand downloads. Focused pagination and partial-response retry checks also passed. Authenticated nCore metadata and downloads still require live checks.
- The 0.7.96.7 hotfix recovers IMDb title IDs from the existing none.st redirect format before applying the same destination and title ID checks. The same routed Chromium fixture produced one card and a full movie header on 0.7.96.5, three cards and a title/year-only header on 0.7.96.6, and one card with all seven tested metadata fields on the hotfix across all six themes. The user approved feature publication based on this fixture comparison. The affected live response format remains unverified.
- Published application commits: modal refinement `792b6b8`, metadata fallback and reuse `1310966`, and redirect hotfix `964d926`. The 0.7.96.7 publication passed syntax, i18n, changelog, and diff checks. The published feature userscript matched the commit byte for byte. Cinema View has no approval for testing or stable integration.

## Cinema View — Phase 02.2.3 synopsis research
- Research complete. **NO-GO for automatic film synopses.** No evaluated source combined dependable Hungarian and English synopses, documented anonymous access without credentials or infrastructure, and confirmed reuse rights. Keep the movie synopsis field empty. Uploader descriptions remain release-specific.
- [Wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access) can resolve exact IMDb title IDs (P345) to HU/EN Wikipedia sitelinks using [CC0 structured data](https://www.wikidata.org/wiki/Wikidata:Licensing). Eight public film probes mapped correctly, including both Dune adaptations. All eight had articles in both languages. Readable plot sections existed for seven in Hungarian and eight in English. Leads are general introductions, and plot sections can be empty, lengthy, or contain spoilers.
- **CONDITIONAL GO for a separately approved Wikipedia link.** If approved, resolve on demand from the film modal, validate the ID and film type, prefer the interface language, and label fallback language. Cache and deduplicate by IMDb ID and language as appropriate. Use anonymous, bounded requests without referrers or nCore data, and no grid requests. Any embedded plot would require spoiler labeling, attribution and [licence compliance](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). Anonymous CORS was observed. Live nCore CSP and Violentmonkey compatibility remain unverified.
- IMDb public data dumps lack synopses. Automated reuse rights and documented synopsis access were not verified for the evaluated Hungarian catalogs. OMDb requires a key, TVmaze covers series, and DBpedia did not provide a usable plot in the sampled result. TMDB with a user-supplied key remains optional backlog work subject to a separate decision and licence review. No source integration has been implemented.

## UI decisions and regression-sensitive areas
- Wide-list hide action should be a discreet 14–16px eye-off icon inline beside the uploader where stable, with the original Hungarian action as title/aria-label. No extra row or table column, extra wrapping or increased row height.
- Historical reports: blacklist fallback broke the browser header; eye icons disappeared for some wrapped release names. These are regression targets, not confirmed current failures. Inspect current DOM before assuming a cause or claiming a fix.
- Blacklist dropdown is an overlay constrained to viewport; retain storage, matching, filtering and restore behavior.
- Grouping relies on available media identifiers. A missing IMDb link/identifier can prevent grouping; never group unrelated items solely by shared artwork. The historical Deep Water Secrets report was not conclusively diagnosed.
- Main README hero remains images/fokep.png. Main README introduction was supplied by the user; security/privacy prose and the ongoing-development screenshot disclaimer were removed. Test README is deliberately short.

## Independent tracks (do not synchronize automatically)
### Mobile: theme/mobile
The mobile userscript is an independent development track. User wants optional Poster Grid and Compact List plus an interactive mobile detail screen: compact navigation/search/filter controls, hero/media summary, real IMDb metadata when available, collapsible release groups and compact bookmark actions. Original concept uses a dark Catppuccin-style palette and touch-friendly spacing. Current implementation previously differed visibly from the concept (oversized controls/posters, missing metadata, poster crop used as hero). These remain visual acceptance concerns; inspect the branch and actual UI before further implementation. Rich metadata/backdrops require real data sources. An unintended desktop changelog sync was reverted; keep this track independent.

## Important files/components
- makeup.user.js: userscript metadata; early theme guard; injected CSS; MAKEUP/settings/footer; createUpdateNotice parser/render; refreshTorrentList/addGroup/addEntry; release filters; blacklist actions/read/save/filter/restore; alignDetailPanels and theme-specific forum/utility layout.
- GM storage includes torrentBrowserView, blocklist, blocklistEnabled, releaseFiltersEnabled, hideCoverless, hideSportsEvents, watchDiscoveryEnabled, hideAdBanners, updateNoticesEnabled, makeupSettingsTab and makeupLastSeenVersion. Preserve compatibility.
- CHANGELOG.md: official released history. Embedded copy is generated, not manually edited.
- scripts/sync-changelog.mjs: generates/checks the embedded changelog.
- README.md: branch-specific documentation and install link.
- images/: screenshots and hero; fonts/creepster/: Spookye font assets.

## Next steps
- Live nCore acceptance of 0.7.96.7 is pending. Reopen the affected Cliff Booth movie in Cinema View and verify that matching releases share a card and that the previously available header metadata returns. Check streaming discovery and pagination, both list modes, poster and modal layout across desktop themes, series grouping, and authenticated download behavior in collapsed and expanded rows. Check correct torrent IDs and missing-link feedback.
- Phase 00 recovery is complete; next is Phase 03 Series Modal entry review on `experiment/mafab-synopsis` (version 0.7.96.7.8). Series Modal implementation has not started. Preserve the separate Cinema View track and obtain required product approval before implementation. The feature freeze and explicit approval requirement for testing or main integration remain in effect.
- Native backdrop sourcing, Magnet functionality and further series UI redesign remain deferred. Magnet is disabled with the “Hamarosan” tooltip.
- A download link unavailable in all existing responses is fetched only on actual user activation. Opening a row resolves its link without downloading; clicking its download control resolves the link and starts the native download. Do not introduce bulk download-link prefetching.
- Any future Mousy implementation is a separate task. Mobile work requires an explicit request.
