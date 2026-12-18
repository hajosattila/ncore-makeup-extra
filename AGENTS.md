<!-- AI workflow template: 1.1.1 -->

# Development rules

## Session Initialization

- Read PROJECT_STATE.md at session start; use the repository as the source of truth, not assumed conversation history.
- Verify the active Git branch and working tree before changes; follow branch-specific rules.
- Report discrepancies between documentation and implementation instead of silently resolving them.

## Execution Efficiency

- Inspect only relevant files; avoid redundant reads, tool calls, and repository-wide analysis.
- Keep changes minimal and scoped; reuse existing patterns. Avoid unsolicited refactors, dependencies, and features.
- Run targeted validation; never skip required checks to save tokens. Keep updates concise.

## Model and Reasoning Recommendations

- Assess complexity before implementation. Recommend a lighter model or lower reasoning for routine tasks, or escalation for complex work; briefly justify recommendations when useful.
- Pause and report blockers after repeated failures instead of making speculative changes.
- Never claim unconfirmed model switches or invent token, quota, or context statistics.

## Session Lifecycle and Completion

- Continue related work; flag stale or conflicting context. Recommend a fresh session for unrelated objectives or unreliable context, not length alone.
- End each implementation task with a concise status, changed files, validation, limitations, and next-step model/reasoning recommendation if useful.
- Include one session recommendation: CONTINUE (related work remains), NEW SESSION (fresh context needed), or CLOSE (objective complete).
- Preserve necessary handoff state. Session closure never authorizes release.

## Documentation Maintenance

- Update PROJECT_STATE.md for significant decisions, milestones, unresolved issues, and handoffs; change AGENTS.md only for permanent rules.
- Keep both concise and current. Remove obsolete or duplicate material; never store secrets, sensitive personal information, or a chronological log.

## Cross-AI Compatibility

- AGENTS.md and PROJECT_STATE.md are canonical and provider-independent; support manual initialization.
- Do not create or maintain separate AI-specific memory or instruction files without explicit approval; if required, use a minimal reference without duplicating content.
- Preserve existing AI-specific files and report conflicting instructions; avoid provider-specific documentation dependencies.

## Testing and Release Workflow

- Before pushing a build for user testing through an existing version-based update mechanism, increment its version according to project conventions so installed copies detect the update. Documentation-only changes must not bump application versions; this does not authorize a stable release.
- Implement, validate, commit, and push development changes to `testing` first. If the active branch is not the designated development branch, report this and request permission before switching. Preserve explicitly designated independent development tracks.
- After pushing to `testing`, report the commit, validation results, any unverified behavior, and the simplest existing way for the owner to test the change. Stop and wait for release approval.
- Do not publish to `main`, deploy to production, or create a stable release without explicit approval for the completed change. A development request, approval to test, or session closure alone is not release approval.
- A clear approval such as "mehet" after the testing handoff is sufficient to release the pending change when its meaning is unambiguous. Manual owner testing is optional unless required by existing project-specific validation rules; never claim it occurred unless confirmed.
- After approval, follow the existing project-specific release, versioning, changelog, and branch synchronization rules. Preserve unrelated experimental changes on `testing` and independent branches.
- Do not introduce beta versioning, new branches, CI/CD workflows, or additional testing infrastructure without explicit approval. Use existing project-specific testing methods and report their limitations.
- Record pending release approval and relevant testing commits and verification limits in PROJECT_STATE.md at session handoff. Documentation-only rule synchronization across existing branches is allowed when explicitly authorized; it does not authorize an application release.

## Scope and language
- Communicate with the user in Hungarian. Write source comments, developer documentation and commit messages in English; retain Hungarian product labels.
- Preserve unrelated working-tree changes.
- Keep changes targeted. Avoid unrelated refactors, dependencies and speculative features. Use existing theme tokens/currentColor for new UI rather than fixed theme colors.
- Treat desktop userscript, mobile userscript and browser extension as separate development tracks. Work on mobile or extension only when explicitly requested, including documentation/changelog synchronization. Do not delete extension code.

## Git workflow
- Repository: https://github.com/hajosattila/ncore-makeup-extra.
- `main`: stable desktop userscript and official release documentation.
- `testing`: the single shared desktop development/test branch for all desktop themes. Theme-specific fixes belong here and must be scoped by theme in code.
- `theme/mobile`: independent mobile work. `extension`: independent browser-extension work.
- Do not recreate permanent per-theme test branches. Temporary feature branches are appropriate only for a separately agreed larger task.
- Implement and validate desktop changes on `testing`; release to `main` after the user's approval. Do not interpret approval to test as approval to release.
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

## Validation and reporting
- Run checks proportional to the change; documentation-only edits need diff/scope checks, not application tests.
- For userscript changes: `node --check makeup.user.js`, `node scripts/sync-changelog.mjs --check`, and `git diff --check`.
- On a release, run `node scripts/sync-changelog.mjs` after editing CHANGELOG.md, then check it.
- For layout changes, test affected themes and views, long names, anonymous uploaders, keyboard focus and enabled/disabled states. Verify hide/restore/manual rules if blacklist UI changes. Distinguish mocked/structural checks from actual browser verification.
- Report what changed, checks performed and material limitations. Do not claim browser/theme validation without having performed it.

