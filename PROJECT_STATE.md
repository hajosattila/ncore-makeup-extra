# Project state

## Snapshot and continuation
Repository: hajosattila/ncore-makeup-extra. This snapshot describes stable desktop v0.7.97. Desktop development continues on `testing`.
Verify remote refs before continuing; commit IDs below are reference points, not permanent branch heads.

| Branch | Purpose / baseline |
| --- | --- |
| main | Stable desktop v0.7.97 |
| testing | Desktop testing 0.7.97.2, BUG-002 pending live acceptance |
| feature/i18n | Integrated localization feature, final feature build 0.7.88.7 |
| feature/cinema-view | Isolated Cinema View experiment; retains the prior testing history |
| theme/mobile | Separate mobile userscript, last inspected `83985f6` |
| extension | Separate browser extension, last inspected `dc33987` |

The former desktop theme branches remain consolidated. `theme/brutecore`, `theme/default`, `theme/spooky`, `theme/mousy` were removed; their full histories are ancestors of testing through `e353918`. Earlier `test`, `experimental`, and `feature/mobile-layout` are obsolete. Do not recreate them. Main was not changed by consolidation.

## Released desktop state
- Main v0.7.96 ships the eight accepted Security & Reliability Audit fixes.
- Main v0.7.95 ships the seven accepted localization and settings audit fixes. “Release group” is the filter label in both languages.
- Main v0.7.94 ships the accepted performance audit fixes and restores visual blocklist support for newly hidden releases without IMDb identifiers.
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
- The testing script tracks the stable application baseline. The previous testing tip (`ed938c3`) and experimental Mousy work remain in its history and on `feature/cinema-view`.
- Cinema View development is paused on `feature/cinema-view`. Migrate its interface to the shared localization API when it is ready for integration. Cinema View integration into `testing` requires explicit approval.

## Performance audit status
- The accepted implementation phase is complete in stable 0.7.94. The user confirmed live nCore testing of testing 0.7.93.5. The release includes local group eligibility updates (PERF-001), conditional technical tag processing (PERF-002), indexed IMDb group lookups and row-level search updates (PERF-003), unchanged settings write suppression (PERF-005), and removal of the extra detail title scan (PERF-006).
- BUG-001 is closed for new automatic title rules. Their display titles are stored under `blocklistAutomaticTitles` alongside the existing normalized release-name rules. Normalization is intentional. Historical unmarked rules are indistinguishable from manual keywords and stay editable there. Remove a legacy rule and hide the release again to give it a visual row.
- PERF-004 remains deferred: the IMDb year lookup queue can continue after the blocklist closes.
- PERF-007 (wide-list style reads), PERF-008 (detail-panel layout), PERF-009 (cover image loading), and PERF-010 (initialization timing and duplicate injection) remain open for runtime profiling.

## Desktop localization
- `locales/hu.json` and `locales/en.json` are the translation sources. `scripts/sync-i18n.mjs` validates and embeds them in the standalone userscript. The lookup supports named parameters, plural forms and per-key Hungarian fallback.
- `makeupLanguage` defaults to `auto`: use Hungarian for a Hungarian browser language, English for other valid browser languages and Hungarian if the browser language is absent or invalid. Explicit choices override detection.
- The HU / EN button at the right edge of the Layout heading shows the effective language. Activating it saves the other language and reloads through the existing menu restore path, which restores focus to the button. Existing automatic preferences still use browser detection.
- The feature build uses its own Violentmonkey identity and update URL. Its storage is isolated from other builds. All existing keys and formats are retained, and the language selector only adds `makeupLanguage`.
- Release filter values and blocklist search use underlying identifiers and data. A placeholder for an unknown title stays display-only.
- Stable bilingual release notes begin at v0.7.89. The feature channel retains its test notes. The English interface displays only English entries from the start of localization. The Hungarian interface displays the full Hungarian history.
- The user approved the tested i18n implementation. The release changelog was verified in routed Chromium fixtures for both languages and all six desktop themes.

## Localization and settings audit status
- The stable audit covered main 0.7.94 (`3195db0`) with testing 0.7.94.1 (`40a1b8d`) as the comparison baseline. Both dictionaries were complete and the language and view controls passed routed Chromium checks for all six desktop themes.
- SETTINGS-001 was implemented in testing 0.7.94.2 and accepted after live nCore testing. Automatic add and restore use fresh rule and title data. Manual saves check the editor snapshot and preserve the draft on conflict. Raw rule and automatic title storage formats are unchanged.
- The [Violentmonkey](https://violentmonkey.github.io/api/gm/#gm_setvalue) and [Tampermonkey](https://www.tampermonkey.net/documentation.php?locale=en&q=GM_values#api:GM_setValue) storage APIs document reads, writes, and change notifications. They do not promise an atomic conditional read-modify-write or a transaction across the two keys. Concurrent writes or delayed propagation can still lose an update or temporarily separate rules from their title metadata. Chromium fixtures passed sequential writes and editor conflicts in both views and languages across all six themes. A 75 ms stagger preserved both writes in the fixture, while same-time writes could still lose one. The fixture models shared storage rather than manager timing.
- Testing 0.7.94.3 validates blocklist rules, title metadata, and the seen-version marker (SETTINGS-002). Invalid blocklist storage is preserved and writes are blocked with a localized warning. All eight switches accept only boolean values and otherwise use their existing defaults (SETTINGS-003). Routed Chromium fixtures verified stored types, write protection, and valid preferences in both views and languages across all six themes. The SETTINGS-001 two-tab and BUG-001 display checks passed again. The user accepted SETTINGS-002 and SETTINGS-003 after live nCore testing.
- Testing 0.7.94.4 exposes all eight existing hints as checkbox descriptions while preserving native hover hints and the separate unavailable-state explanations (LOC-001). The direct links and streaming hints describe their actual scope in both languages (LOC-002). Routed Chromium fixtures verified accessible descriptions, keyboard focus, and unchanged menu screenshots across all six themes. The user accepted LOC-001 and LOC-002 after live nCore testing.
- Testing 0.7.94.5 standardizes Hungarian torrent release terminology (LOC-003), validates settings hint keys in both dictionaries (LOC-004), and adopts the final direct-links hint wording without changing link handling. Chromium fixtures verified both languages across all six themes at 320 and 1280 px. Isolated negative checks rejected typos in all eight indirect hint references and missing keys in either dictionary.
- The Localization & Settings Audit is complete. All seven confirmed fixes (SETTINGS-001 through SETTINGS-003 and LOC-001 through LOC-004) passed automated checks and live nCore testing. The user accepted testing 0.7.94.6 (`0c4b107`) for stable 0.7.95. The documented concurrent storage limit remains and does not block release.
- “Release group” is intentionally retained as an established torrent and Scene term in both languages and in the Hungarian stable README.
- Targeted live checks did not reproduce SETTINGS-004 (streaming menu restore after URL rewrites) or LOC-005 (native text matching for promotions and the thank-you heading). Both investigations are closed without code changes.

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
- Stable v0.7.96 preserves the four 984 × 1494 HU and EN Filters and Interface screenshots byte-for-byte from docs commit `768b32c`. Keep the 328 px README display width. The commit only changed those PNGs. No documentation sync to testing is needed.

## Security & Reliability Audit
- The Security & Reliability Audit is closed in stable 0.7.96. The user accepted all eight planned fixes (REL-001–006, REL-010, and SEC-001) in testing through 0.7.95.7 (`3b7102f`). The original audit baseline was stable 0.7.95 (`b985c24`).
- The user accepted Phase 1 (REL-001 and REL-002) in testing 0.7.95.2 after all four targeted live checks passed. Preference failures produce localized warnings, failed toggle writes restore the applied value, and blocklist read failures keep the list usable while blocking edits until storage is readable.
- A failed blocklist write rereads both existing keys. The UI reconciles to the returned state or keeps its last readable snapshot when recovery fails. Manual drafts survive and changed snapshots still require conflict review. No automatic rollback writes over another tab. GM storage operations remain non-atomic.
- Routed Chromium fault and shared-storage regressions for Phase 1 passed in both views and languages across all six themes.
- The user accepted Phase 2 (REL-003) in testing 0.7.95.3 after live verification. IMDb lookups skip malformed entries and resolve even when a cache write fails. The valid year still reaches the blocklist and its search index. Routed Chromium checks passed in both views and languages across all six themes, including subsequent requests after failures.
- The user accepted Phase 3 (SEC-001) in testing 0.7.95.4 after all six targeted live checks passed. Preference and blocklist writes from the UI require trusted activation of their controls. Manual rules save from the trusted Save button activation. Session state can restore a displayed tab without writing the tab preference. Automatic migration, the seen-version marker, and the IMDb cache remain independent.
- Routed Chromium checks passed in both languages and views across all six themes. Synthetic and programmatic actions left preferences and blocklist rules unchanged. Real pointer and keyboard input covered labels, checkboxes, settings tabs, hiding, restoring, saving manual rules, and menu focus after reload. The fixture checked keyboard operation and the update toggle's accessible description. Screen readers, other browser engines, and native userscript-manager interaction were outside this verification. Trusted event checks do not isolate the UI from page scripts or prevent page manipulation around a genuine user action.
- The user accepted Phase 4 (REL-004) in testing 0.7.95.5 after all three targeted live checks passed. Related-release requests time out after 10 seconds and can be retried by reopening the group. Complete, identifiable results are marked loaded even if every ID is already listed. Partial results retain valid rows and remain retryable without duplicating them. Empty bodies and mini-list containers without rows keep the existing feedback and remain retryable until live evidence confirms the empty-result contract. No verified live samples distinguish an empty result from an expired session. This is a documented, non-blocking release limitation.
- Routed Chromium checks passed in both languages and both views across all six themes. Wide view correctly did not request related releases. Focused SEC-001 and REL-001–003 regressions passed in both views and languages on nDefault.
- The user accepted Phase 5 (REL-005 and REL-006) in testing 0.7.95.6 after all four targeted live checks passed. Theme detection and the streaming pager skip individual malformed URLs. Direct links rewrite only parseable absolute HTTP(S) destinations, using the original captured destination and retaining existing rel tokens. Routed Chromium checks passed in both languages and views across all six themes, with direct links both enabled and disabled. A separate unsupported-theme check left the page unmodified.

- Phase 6 confirmed that list rebuilding can drop unmapped children (REL-007) and that full container replacement leaves the detail observers on the old nodes (REL-009). Neither trigger was verified on live nCore. Both findings are non-blocking. REL-008 and PERF-004 remain deferred.
- The user accepted Phase 7 (REL-010) in testing 0.7.95.7 after all three targeted live checks passed. Whitespace runs containing line separators collapse to one space in automatic IMDb labels. Ordinary single-line spacing, IDs, years, manual rules, non-IMDb rules, and storage formats are preserved. Previously malformed rules receive no automatic repair.
- Routed Chromium checks passed in both languages and views across all six themes. The fixture covered line separators, empty labels, exact stored rules, reload, visual restoration, manual and non-IMDb rules, and trusted activation.

## Code Quality & Technical Debt Audit — Phase 04
- The audit used testing 0.7.96.2 (`a04c8ab`), with stable 0.7.96 (`8ce8643`) as a reference. The maintainer accepted CQ-001 in testing 0.7.96.3 after all targeted live tests passed. A thrown IMDb year cache read previously escaped before the request was queued and could leave the blocklist trigger expanded while its panel stayed hidden. The optional key now falls back to the existing lookup queue. The REL-003 cache-write fallback, storage formats, and queue behavior are unchanged. Routed Chromium fixtures reproduced the original panel-state mismatch and passed the fix across all six themes, both list views, and both languages. Cache read/write failures and IMDb responses were simulated.
- CQ-002 is deferred to approved Cinema View integration. The experiment consumes `cinemaEntries` and `cinemaFilters`, while the desktop group couples filtering and row visibility. Keep shared release identity and filter results distinct from presentation. A collapsed group's row limit must not exclude releases from the Cinema View data.
- CQ-003 is deferred to approved Cinema View integration. The experiment's related-release parser drops malformed rows and can return valid rows without indicating that the response was partial. Preserve desktop REL-004 partial-response and retry semantics if sharing parsing. The live empty-response format remains unverified.
- CQ-004 is deferred to future view work. `currentView` only resolves to `covers` or `list`, so the `originalView` runtime branch is unreachable. Preserve migration of stored `original` values and current header appearance in any cleanup.
- CQ-005 is deferred until relevant settings-table changes. The i18n checker rejects a valid settings tuple wrapped onto multiple physical lines. Preserve both direct and indirect missing-key checks and keep the validator focused on the existing table.

## Legal, Privacy & Development Transparency — Phase 04
- Prepared a bilingual desktop package for review on `testing`. The audited remote baselines are stable 0.7.96 (`8ce8643`) and testing 0.7.96.3 (`78ef836`). No stable publication or feature work is approved. The prior extension privacy text is preserved verbatim as a separately scoped archive. The inherited MIT notice is added outside the userscript metadata as a comment.
- Source evidence in `78ef836:makeup.user.js`: permissions and updates at lines 11–34, preferences at 73–182, direct links at 252–264, session restoration at 1222–1243, support at 1463–1524, images at 3996–4026, year lookup at 4358–4467, and related releases and native handlers at 4984–5090. The draft distinguishes source findings from manager and browser runtime behavior.
- Open: applicable nCore terms and authorization, IMDb endpoint usage permissions, GDPR controller roles, artwork/screenshot/trademark provenance, Greasy Fork distribution, the Ko-fi support model and applicable obligations, manager-specific requests and storage, and mandatory liability and product liability rules. Confirm any additional copyright notices with the maintainer. These are review questions and carry no compliance or violation finding.

## Phase 05.1 review follow-up
- Updated the public drafts for legal purpose and contact, version-independent privacy scope and private contact requests, and development transparency. The Phase 04 audit baselines and open legal questions remain recorded above.
- Maintainer verification: confirm additional copyright notices without adding a new maintainer notice before explicit approval. Check asset authorship, rights and screenshot redaction. Verify the inherited notice in any future Greasy Fork publication and check notices across distribution channels. Verify manager-specific requests, integrity enforcement, storage and removal behavior.

## Phase 06 documentation publication
- The maintainer accepted Phase 05.1 and approved publication of the bilingual disclaimer, desktop privacy notice, security guidance, third-party notices, development transparency, README links and permanent guardrails, plus the full inherited Victoare MIT comment outside the userscript metadata. The previous extension policy is preserved verbatim in a scoped archive. Stable and testing retain their respective application versions and behavior. The feature freeze continues. No additional maintainer copyright notice was approved.
- GitHub reports that private vulnerability reporting is disabled. Public guidance directs users to request a private channel without disclosing sensitive details. No security setting was changed.
- Greasy Fork listing 610270 serves 0.7.96 with MIT metadata, the same script body as the pre-publication stable GitHub file, and Greasy Fork install and update URLs. Its description credits the upstream project and links to the stable MIT license. The served script lacks the full inherited notice. This publication updates GitHub only. Any Greasy Fork update requires separate approval.
- Open: nCore terms and authorization, IMDb endpoint permissions, GDPR controller roles, artwork/screenshots/trademarks, Ko-fi obligations, userscript-manager runtime behavior and mandatory liability rules. The Greasy Fork notice remains outstanding.

## Phase 06.1 distribution follow-up
- The GitHub API now reports private vulnerability reporting enabled. The bilingual policy points to the private form and retains the non-sensitive fallback. No repository security settings were changed.
- Greasy Fork listing 610270 still serves 0.7.96 with platform-specific update URLs. Its executable body matches stable GitHub after removal of the inherited MIT comment from the GitHub copy. A matching Greasy Fork payload with only that comment added was prepared. Publication requires an authenticated maintainer session and remains pending. The platform documents a warning for unchanged versions when code changes. Stop if submission requires a version or metadata change.
- The maintainer accepted the completed GitHub documentation and private security reporting work and closed this workstream. Greasy Fork synchronization is explicitly deferred to the next regular stable release. The Phase 06 legal and runtime questions remain unresolved, and the feature freeze continues.
- Pending tasks for that regular stable release: publish the complete inherited Victoare MIT notice with the Greasy Fork userscript and synchronize the Hungarian and English documentation links to the stable GitHub pages. Verify the served script and listing after synchronization.

## Stable desktop 0.7.97
- Released the accepted Supercars keyword and CQ-001 cache-read recovery. Live acceptance was recorded on testing before release. The user confirmed the sports matches and accepted that *Secrets of the Supercars* may also be filtered.
- The Code Quality & Technical Debt audit is closed for this release. CQ-002 through CQ-005 and the deferred PERF and REL findings remain deferred. The accepted Legal & Transparency documentation, inherited MIT notice and private reporting guidance remain in force. Outstanding legal and runtime questions remain open.
- Stable and testing share the same executable baseline with channel-specific version and links. The feature freeze and separate development tracks remain in effect.

## BUG-002 — IMDb bar spacing in grouped cover view
- Testing 0.7.97.2 lets the bar use the grid's automatic width so its margins are included in the allocated column. The earlier ellipsis and non-shrinking rating rules from `dc58ee6` remain in place. The grid alignment was introduced in `8747598` and revised in `4d01837`.
- A routed Chromium fixture modeled a page-supplied full-width IMDb bar and reproduced an 8 px overlap before the fix. The fix passed 36 combinations of six themes, HU/EN, and 640/1024/1440 px, with unchanged short-title geometry in the comparison. The referenced screenshot was unavailable in the workspace. Keep BUG-002 open until live nCore acceptance.

## Next steps
- Greasy Fork synchronization completed for 0.7.97. Listing 610270 reports MIT and serves the same userscript body as the GitHub stable release, including the complete inherited Victoare MIT notice. The public Hungarian and English descriptions link to the corresponding stable GitHub documentation. Independent legal and technical questions remain open.
- Record the empty related-release and expired-session response shapes if observed.

Do not release experimental Mousy support incidentally. Continue using one shared desktop test branch; mobile and extension require explicit separate requests.
