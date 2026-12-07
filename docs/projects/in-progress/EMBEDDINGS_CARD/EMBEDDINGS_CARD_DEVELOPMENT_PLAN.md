# EMBEDDINGS_CARD — Development Plan

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: [December reassessment](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05)

---

## Documentation reconciliation

1. Record the source inventory, documentation disagreements and existing release evidence in the audit with no runtime changes.
2. Reconcile the PRD, Architecture, Development Plan and Tracker with the native Home. Update OpenWiki's page content and relative links. Review the documentation diff, lint the links, ingest into the project brain, then verify retrieval.
3. Have the harness land the reviewed documentation through the repository's Total Recall git path. Verify the documentation commit on the remote before starting the bundle work. Preserve the separate working-tree edits and existing operator approvals.

## Staged bundle verification

**First open task:** Verify the refreshed core bundle in a staged install (REL-1–REL-3).

1. On the Mac mini, record the owner revision, scoped dirty files, core source or tarball identity, Node version and SSSS resolution. Start `total-recall code-quality run --tier full --json` in the background and join it. Record the real exit, gate results and test count. Review the package with `npm pack --dry-run --ignore-scripts --json` and reconcile the manifest, skill, Home, root design, chunks and runtime dependency.
2. From the named owner checkout, run `node ../total-recall/scripts/sync-scaffold-plugins.mjs --check --plugin embeddings --source "$PWD"`. Require zero drift against the intended owner release source. If the copy or pin is stale, record the files and require the refreshed artifact from core. The refresh writes in the core repository and requires that repository's release path.
3. Use the core tarball staging procedure in `scripts/verify-harness-install.mjs` as the reference for an isolated prefix, clean home and shared locked dependencies. Starting with no linked owner, run the staged CLI's `init --yes` and verify that the default Embeddings install came from its scaffold. To exercise explicit install after init, use `plugin install embeddings --replace` only inside that disposable home. Confirm the reported bundled origin, installed metadata, file hashes and dependency resolution.
4. Through the staged CLI, verify `embeddings --help`, `status --json`, `models --json`, `coverage --json` and `benchmark --count 1 --json` against a disposable brain and controlled local endpoint. Check the expected fields, coverage counts, 768-dimensional benchmark and exit codes. Exercise unavailable endpoint and invalid pull paths without a real download. A successful fixture pull, if run, proves only the client contract. Record actual results and remove temporary fixtures.
5. Review any owner fix at its source, rerun affected checks and the full gates, and record work in the tracker. Mark the staged task complete only when the intended refreshed bundle and all acceptance checks pass. Land and, when authorized, version, publish, propagate and verify any release change using the repository's approved path.

## Final verification

1. Recheck the November mirroring decision against the target core 3.52.x version (D-007). Compare provider discovery and selection, vault parsing, text hashing and usable coverage. Preserve the runtime credential boundary.
2. Exercise Home through the authenticated host at 360, 768 and 1280 px. Verify computed token variables, controls, responsive overflow, keyboard focus, reduced motion and coverage against actual CLI output (D-009).
3. Verify a clean consumer of the released core bundle through the supported installer. Run a real model pull only with permission for the named model and target. Record fixture, live service and release evidence separately.
4. Keep the project in progress until the audit, requested work, full suite and final verification are complete and operator approvals are satisfied.

## Historical implementation

The legacy card redesign, its retirement, and the quick-start walkthrough are recorded in the [project tracker](EMBEDDINGS_CARD_PROJECT_TRACKER.md#action-log). The owner guide preserves its original [fixture evidence](../../../QUICKSTART.md#local-verification).
