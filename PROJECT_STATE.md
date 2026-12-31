# Project state

## Workflow 1.2.3 — checkpoint reference

- Repository: `hajosattila/ncore-makeup-extra`; state branch: `theme/mobile`; remote ref: `refs/heads/theme/mobile`.
- Verified pre-1.2.2 migration remote tip: `77012dc2a561df098b407514cf6a59478ae3208b`. The 1.2.2 documentation migration extended that tip. Explicit EXIT checkpoints remain authoritative for RESUME; verify the live ref and ancestry.
- Earlier recorded checkpoint: `f854e2ae01f70a3c38c35fa5106550a82ae6f9a0`.
- Implementation, versions, acceptance and pending work are unchanged. Only documentation and remote metadata are verified by this migration.

## Current track

- Repository: `hajosattila/ncore-makeup-extra`; intended branch: `theme/mobile`.
- Independent experimental mobile userscript, version 0.8.10 at reference commit `9600fa36640bbdc3a1df2439627ed7c6fc45e00a`. Verify the live remote ref at ENTRY; this reference is not a permanent branch head.
- `makeup.user.js` contains the mobile test script and uses branch-specific download and update URLs. `README.md` provides the mobile installation link; `CHANGELOG.md` and existing assets remain branch-specific.
- The mobile README identifies touch-oriented poster-grid and compact-list views as development goals. Live behavior and acceptance were not verified in this documentation-only update.

## Continuation

- No mobile implementation or release is authorized by this workflow update. Keep this track separate from desktop development and inspect current source before resuming.
- Follow the durable checkpoint and ENTRY/EXIT rules in `AGENTS.md`. A successful handoff requires a verified remote checkpoint; record pending implementation and acceptance status here when mobile work resumes.
