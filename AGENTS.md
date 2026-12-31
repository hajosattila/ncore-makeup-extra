<!-- AI workflow template: 1.2.1 -->

# Development rules

## Session Initialization

- Read PROJECT_STATE.md at session start; use the repository as the source of truth, not assumed conversation history.
- Verify the active Git branch and working tree before changes; follow branch-specific rules.
- Report discrepancies between documentation and implementation instead of silently resolving them.
- Treat disposable or cloud workspaces, local Git commits, stashes, generated packages and conversation handoffs as temporary, not durable source backups.
- Determine whether ENTRY is a fresh task or a continuation before selecting a branch. Explicit user redirection takes precedence; otherwise, for continuation use the repository, active development branch and full verified checkpoint from the EXIT handoff or an unambiguous durable branch-specific record. Defaults apply only to fresh tasks. Missing or conflicting continuation context blocks ENTRY; never silently fall back to a default branch. Read the selected branch’s PROJECT_STATE.md and reconcile its task status and next objective with the handoff; do not substitute another branch’s state. Proceed without repeated approval when the target and safe operations are clear.
- Identify the intended repository, existing remote branch and expected checkpoint SHA from the handoff or PROJECT_STATE.md. Query the actual remote ref (for example, `git ls-remote --heads origin refs/heads/<branch>`), fetch that exact branch even when the default fetch refspec excludes it, and verify HEAD, upstream, working tree (including relevant untracked files), and ahead/behind/divergence. A stale local tracking ref or branch name is not proof of continuity.
- Confirm the expected checkpoint exists locally after fetching and is an ancestor of the intended remote tip and checked-out HEAD. A newer remote tip is acceptable only if the expected checkpoint is retained and the checkout can be safely synchronized. If an expected checkpoint is missing, the branch is wrong, or local work might be lost, stop before changes; report the discrepancy and request recovery or clarification. Never silently restart from an older baseline or reset/clean work.

## Execution Efficiency

- Inspect only relevant files; avoid redundant reads, tool calls, and repository-wide analysis.
- Keep changes minimal and scoped; reuse existing patterns. Avoid unsolicited refactors, dependencies, and features.
- Run targeted validation; never skip required checks to save tokens. Keep updates concise.

## Model and Reasoning Recommendations

- Assess task complexity. Recommend a different model or reasoning level only when materially useful; do not interrupt routine work or acknowledgements for model changes.
- Pause and report concrete blockers after repeated failures instead of making speculative changes.
- Never claim unconfirmed model switches or invent token, quota, or context statistics.

## Session Lifecycle and Completion

- Continue clearly requested work without unnecessary confirmation. Ask only about genuine blockers or consequential ambiguity; do not invent new tasks.
- At task completion, briefly report status, changed files, validation, limitations, and model/reasoning advice if useful.
- CONTINUE, NEW SESSION, and CLOSE are advisory status labels, not commands or approval requests. Do not require the user to repeat them. Recommend a fresh session for unrelated objectives or unreliable context, not length alone.
- Preserve necessary handoff state. Session closure never authorizes release.

## Durable Checkpoints and Handoff

- Checkpoint substantial authorized work at each meaningful milestone, before handing over a test build, and before changing sessions, models or workspaces. Commit only task-owned files, including necessary source, builder, tests and reproducible assets; do not rely on uncommitted changes, local-only commits, stashes or artifacts. Record unaccepted work as WIP, not as accepted or released.
- Push checkpoints only to an existing, explicitly designated and authorized remote branch. A remote Git checkpoint is not a merge, stable release, tag, or store publication. Check whether a push, version change, CI trigger or update URL would distribute code; do not bypass approval, testing-version rules or main/production protections. If unaccepted work cannot safely be pushed to the existing branch, request an approved non-distribution checkpoint target; never create a remote branch or push unapproved changes automatically.
- Before a checkpoint push, verify the live remote tip, destination, upstream and complete outgoing commit range/diff; preserve unrelated staged, unstaged and untracked work. Do not push secrets, private fixtures or unrelated/unapproved changes. Use an explicit destination and a normal fast-forward push; no force push, reset, history rewrite or silent branch switching.
- On EXIT, reconcile all task-owned changes and commits, update PROJECT_STATE.md with the checkpoint branch, relevant implementation commit SHAs, acceptance status, pending work and verification limits, and commit the necessary handoff documentation. Verify the final full checkpoint SHA directly against the remote ref after pushing (not just the local tracking ref); report the remote branch and full SHA. If no changes are needed, verify the existing remote checkpoint without creating an empty commit.
- On EXIT, ensure the active branch’s PROJECT_STATE.md explicitly identifies its own continuation branch, current task status, application version if applicable, and next objective; remove conflicting continuation directives while preserving independent tracks. After remote verification, report a self-contained handoff with repository, active development branch, remote/ref, full verified checkpoint SHA, version if applicable, task/acceptance status and next objective. Do not embed the final commit’s own SHA in its contents.
- EXIT/CLOSE succeeds only when all necessary authorized work and handoff documentation are covered by the verified remote checkpoint. If the checkpoint cannot be made safely, remote access fails, required source is missing, or task-owned changes/commits remain local-only, report HANDOFF BLOCKED and the exact missing work; do not claim closure. Preserve existing work and request a safe checkpoint destination or a separately approved durable recovery export rather than relying on workspace retention.

## Documentation Maintenance

- Update PROJECT_STATE.md for significant decisions, milestones, unresolved issues, and handoffs; change AGENTS.md only for permanent rules.
- Keep both concise and current. Remove obsolete or duplicate material; never store secrets, sensitive personal information, or a chronological log.

## Cross-AI Compatibility

- AGENTS.md and PROJECT_STATE.md are canonical and provider-independent; support manual initialization.
- Do not create or maintain separate AI-specific memory or instruction files without explicit approval; if required, use a minimal reference without duplicating content.
- Preserve existing AI-specific files and report conflicting instructions; avoid provider-specific documentation dependencies.

## Testing and Release Workflow

- The project owner alone manages Greasy Fork and the automatic synchronization between GitHub and Greasy Fork.
- Never initiate a Greasy Fork publication, sign in, request authentication or access, change settings, or automatically check its version or synchronization status.
- A release is complete once GitHub publication succeeds and is verified. Greasy Fork is outside the release workflow and must never be tracked as a pending release task or blocker.

- On the existing non-production development branch selected or designated for the task, implement, validate, commit and push in-scope changes without separate approval. Use the established development branch when appropriate; switch to a clearly designated existing branch only when safe, otherwise ask. Preserve independent tracks and unrelated work.
- Before pushing changes for user testing through an existing version-based update mechanism, increment the version according to project conventions and verify the update target. Documentation-only changes must not bump application versions.
- After a development push, report the commit, version if applicable, checks, limitations and the simplest test method. Continue remaining requested work without waiting for release approval; manual user testing is optional unless project rules require it, and must not be claimed unless confirmed.
- Publishing application changes to main, production, or a stable release requires explicit approval for that destination and change (e.g. "mehet main-be"). Plain "mehet", routine acknowledgements and session labels are not release approval. Explicitly requested documentation-only pushes do not authorize an application release.
- If only main exists, follow the established workflow: prepare and validate changes locally, and obtain release approval before publishing application changes. Do not create branches automatically.
- After release approval, follow the existing project-specific versioning, changelog, and synchronization rules. Preserve unrelated experimental changes.
- Do not introduce beta versioning, new branches, CI/CD workflows or additional testing infrastructure without explicit approval. Use existing checks and report their limitations.
- Record pending releases and relevant commits and verification limits in PROJECT_STATE.md at necessary handoffs.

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

