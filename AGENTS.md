<!-- AI workflow template: 1.2.3 -->

# Development rules

## Session Initialization
- Read AGENTS.md and the selected branch's PROJECT_STATE.md. The verified repository is the source of truth for implementation; explicit user instructions govern scope.
- An explicit user-selected branch or EXIT handoff takes precedence. For a bare ENTRY, discover the latest published EXIT across eligible remote branches using the branch-bound UTC marker in PROJECT_STATE.md; never infer RESUME from the default branch, newest ordinary commit, or an arbitrary branch-specific record. Read markers from actual remote tips, without checking out other branches. Locate the marker-introducing commit in first-parent history and verify ancestry. Missing, tied, invalid or unverified continuation context blocks RESUME; defaults apply only to an explicit FRESH task.
- Query the live remote ref, fetch the exact branch even if excluded by the fetch refspec, and verify HEAD, upstream, working tree (including relevant untracked files), and ahead/behind/divergence. Verify that the expected checkpoint is an ancestor of both remote tip and checked-out HEAD. A newer tip is acceptable if continuity is proven and synchronization is safe. Missing/conflicting context, unsafe divergence or threatened local work blocks continuation; never silently fall back, reset or clean.

## Scope and Efficiency
- Execute clearly authorized work without repeated approval. Ask only for material ambiguity or blockers. Inspect relevant files, minimize changes and run proportional required checks. Avoid unsolicited features, refactors, dependencies and infrastructure.
- Communicate in Hungarian; use English for developer documentation, code comments and developer-facing text. Preserve existing localization. Recommend model/reasoning changes only when materially useful; never invent usage statistics. CONTINUE, NEW SESSION and CLOSE are advisory, not approval requests.

## Documentation and Authority
- AGENTS.md contains durable user-approved rules; PROJECT_STATE.md contains current branch-specific facts, accepted decisions, unresolved issues and next authorized objectives. Neither is a chronological log. Keep both concise and provider-independent.
- Do not turn one-off tasks, historical actions, links, inferred preferences or external service mentions into permanent rules, recurring tasks or release dependencies. Never revive explicitly superseded or removed rules from stale context; current explicit user directions take precedence. Preserve historical facts as facts. Remove obsolete or demonstrably unauthorized obligations; flag genuinely ambiguous rules without inventing replacements. New permanent project-specific rules require explicit user approval.
- Update state at meaningful milestones and handoffs; change permanent rules only when authorized. Preserve independent tracks. Do not duplicate README/changelog content or create AI-specific files without approval. Never store secrets or sensitive personal data.

## Development and Release
- On the designated existing non-production branch, implement, validate, commit and push authorized work without separate approval. Before distributing a test build through version-based updates, increment the test version per project conventions and verify its update target. Documentation-only changes do not bump application versions.
- Application publication to main/production/stable requires explicit approval for that destination and change; a generic acknowledgement or EXIT is not release approval. If only main exists, prepare and validate locally until release is approved. Do not create remote branches, new versioning schemes or CI/test infrastructure without approval.
- Follow approved project versioning and changelog conventions. Release completion requires successful GitHub publication and verification. External publication, synchronization or verification is a separate task only when explicitly requested; it is not a release dependency.
- Report checks and limitations; never claim manual acceptance or live testing without evidence. Use actual running-project screenshots for visual verification, not synthetic previews.

## Checkpoints and Handoff
- Save substantial authorized work at meaningful milestones, before test delivery and before session/model/workspace changes. Local commits, stashes, generated artifacts and chat summaries are not durable source backups. Unaccepted work remains WIP.
- Use only an existing authorized remote destination. Verify live ref, upstream, staged scope, full outgoing commit range and diff; preserve unrelated staged/unstaged/untracked work. No secrets, force push, history rewrite or unsafe branch switching. Check whether push, CI or version changes distribute code; do not bypass release approval. If unsafe, request an approved non-distribution checkpoint target.
- On EXIT, reconcile authorized work and update branch-specific state with version (if applicable), implementation commits, acceptance, checks/limits and next objective. Replace the single branch-bound marker in PROJECT_STATE.md with `<!-- workflow-exit: <UTC RFC3339 timestamp> | <exact branch name> -->` before the final handoff commit; a marker is published only when its commit reaches the authorized remote branch. Never copy another branch's marker, invent historical markers or create markers during INIT, ENTRY, migrations or releases. A marker-only state change is necessary when recording an EXIT; no empty commits. Commit only authorized work and necessary documentation; no empty commits. Verify the final full SHA directly against the remote ref after push, or verify the existing checkpoint if unchanged. Do not embed a commit's own SHA in its contents; the marker-introducing commit is the EXIT checkpoint.
- CLOSE requires all necessary authorized work and handoff documentation in the verified remote checkpoint. Otherwise report HANDOFF BLOCKED, exact missing work and safe recovery options; do not claim closure or rely on workspace retention.

## Scope and language
- Communicate with the user in Hungarian. Write source comments, developer documentation and commit messages in English; retain Hungarian product labels.
- Preserve unrelated working-tree changes.
- Keep changes targeted. Avoid unrelated refactors, dependencies and speculative features. Use existing theme tokens/currentColor for new UI rather than fixed theme colors.
- Treat the desktop and mobile userscripts as separate development tracks. Work on mobile only when explicitly requested, including documentation and changelog synchronization.

## Git workflow
- Repository: https://github.com/hajosattila/ncore-makeup-extra.
- `main`: stable desktop userscript and official release documentation.
- `testing`: the single shared desktop development/test branch for all desktop themes. Theme-specific fixes belong here and must be scoped by theme in code.
- `theme/mobile`: independent mobile work.
- Do not recreate permanent per-theme test branches. Temporary feature branches are appropriate only for a separately agreed larger task.
- Implement and validate desktop changes on `testing` or the explicitly designated feature branch. Release to `main` after the user's approval. Do not interpret approval to test as approval to release.
- Before pushing a desktop userscript change for user testing, increment `makeup.user.js` `@version` above the last distributed testing version using the existing testing version convention. Verify the testing update/download URLs and report the new version. This is not a stable release; documentation-only changes leave the version untouched.
- Publish the official CHANGELOG.md and regenerate the embedded changelog at main release time. Keep unreleased test notes in commits/handoff documentation, not the official release log. Then bring the published baseline back to `testing`, preserving its test identity and unreleased work.
- Keep branch-specific README, @name, @downloadURL and @updateURL correct. Never blindly merge the testing README/metadata into main. Do not publish experimental Mousy support accidentally with an unrelated fix.
- Preserve unique work/history before branch deletion. The old desktop theme branches have already been consolidated and removed.
- Do not change versions just for documentation. For releases, inspect the current versions and agree/choose the appropriate next version; never infer it from this file.

## Implementation and UI constraints
- `makeup.user.js` contains desktop theme detection, injected CSS, menu, changelog notice, grouping, filters and blacklist logic. Unsupported themes must exit without adding Makeup controls, including the legacy original-view button.
- Preserve existing GM storage keys, matching/filtering/restoration behavior and native site interactions unless the requested task requires changing them.
- Maintain native torrent-list geometry: no added rows/columns, unnecessary name wrapping, row-height growth or layout shifts from new actions. Use compact inline controls, accessible labels/titles and visible keyboard focus.
- Dropdowns must overlay content, fit the viewport and inherit the theme. Avoid theme-specific positioning hacks unless native DOM evidence requires a scoped solution.
- Preserve mouse versus keyboard focus behavior: no persistent/double selection outline after mouse-triggered view reload; retain :focus-visible accessibility.
- Do not fabricate IMDb IDs, ratings, backdrops or other metadata. Gracefully handle missing site data.
- Main README remains the full user documentation. Testing README stays brief with a green installation badge and main documentation link. Main hero image is images/fokep.png; replace that file when requested, not unrelated screenshots. Do not reintroduce the removed security/privacy section or screenshot-development disclaimer into README.

## Legal, privacy, and licensing

- Preserve native access controls. Do not bypass them, automate torrent downloads, or operate independent content distribution infrastructure.
- Review privacy, permissions, service terms, and licensing before adding external data sources or dependencies. Preserve applicable copyright and permission notices in distributed copies.
- Review screenshots for personal information and third-party rights before publishing. Update the scoped desktop documentation when data processing or distribution changes.

## Localization
- Use stable semantic keys and `t()` for new desktop userscript UI text, including accessibility labels and asynchronous messages. Provide Hungarian and English entries in `locales/`. Keep existing keys unless their meaning changes.
- Keep stored values, filter identifiers, sorting and native nCore parsing independent of the selected NME language. Insert translations and interpolated values as text or DOM attributes.
- Run `node scripts/sync-i18n.mjs` after editing dictionaries and commit the regenerated userscript. Run `node scripts/sync-i18n.mjs --check` before completion.
- Write new user-facing changelog entries in both `CHANGELOG.md` and `CHANGELOG.en.md` at the applicable release step. Match versions and release order, then regenerate the embedded changelogs. Show only English entries in the English interface and retain the full history in Hungarian.

## Validation and reporting
- Run checks proportional to the change; documentation-only edits need diff/scope checks, not application tests.
- For userscript changes: `node --check makeup.user.js`, `node scripts/sync-changelog.mjs --check`, `node scripts/sync-i18n.mjs --check`, and `git diff --check`.
- On a release, run `node scripts/sync-changelog.mjs` after editing CHANGELOG.md, then check it.
- For layout changes, test affected themes and views, long names, anonymous uploaders, keyboard focus and enabled/disabled states. Verify hide/restore/manual rules if blacklist UI changes. Distinguish mocked/structural checks from actual browser verification.
- Report what changed, checks performed and material limitations. Do not claim browser/theme validation without having performed it.
