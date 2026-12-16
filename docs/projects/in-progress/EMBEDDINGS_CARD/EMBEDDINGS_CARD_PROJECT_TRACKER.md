# EMBEDDINGS_CARD — Project Tracker

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: [December reassessment](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05)

---

## ✅ Phase 0: Audit & Baseline Verification (October baseline)
Goal: Establish verified baseline and complete comprehensive repository audit.

- [x] Complete comprehensive audit covering sections 1–14 in [EMBEDDINGS_CARD_AUDIT.md](EMBEDDINGS_CARD_AUDIT.md)
- [x] Run baseline test suite (11/11 tests pass)
- [x] Run record validator (16 pass, 0 fail, 5 warnings logged as A-001 through A-004)

## ⏳ Phase 1: Documentation and bundle acceptance

- [x] Record the isolated Mac mini baseline and source findings in [the audit](EMBEDDINGS_CARD_AUDIT.md#backend-and-cli-reassessment-2026-11-05).
- [x] Verify EMB-B1/B2 CLI behavior. Installed Mini CLI reported local inference and 13 current, correct-width vectors out of 13. Fixture tests cover remote models and stale, mismatched, missing and orphaned rows.
- [x] Verify EMB-B3 benchmark and pull guards. Installed local benchmark returned a valid 768-dimensional vector. Fixtures cover explicit target selection, redirect rejection and timeout declarations.
- [x] Historical REFRESH-02: Advance the matching owner manifest, npm package and lockfile to 0.1.2 from bundled 0.1.1. The isolated 30-test suite and offline package gate passed after the bump.
- [ ] Verify the refreshed core bundle in a staged install.
- [ ] Confirm core has refreshed the bundled skill, lockfile and scaffold pin against the intended owner release (D-005). The core manifest intentionally omits the development dependency.
- [ ] Verify the harness landed the reviewed documentation through Total Recall git before starting staged verification or other source work.

## ✅ Native Home and SSSS UI chunks (implementation history)

- [x] Audit, PRD, Architecture and Plan sections recorded (2026-11-08)
- [x] Root `DESIGN.md` with frontmatter tokens. `ui.design_tokens` points to it and `package.json` includes it. EMB-RETIRE removed the old `ui/DESIGN.md` pointer.
- [x] `ui/home.js` native Home (`tr-embeddings-home`) set as `ui.home: "home"`
- [x] `ui/chunks/` blocks for `status`, `models`, `coverage`, `benchmark`, `pull`
- [x] `auth` declared in `plugin.json`
- [x] EMB-RETIRE removed the legacy card and its registration. The manifest and tests confirm the native Home is the only registered UI element.
- [x] `test/ui-home-chunks.test.mjs` added

## ✅ Historical card: Design Documentation & Tokenization (A-003, A-004)
Goal: Author DESIGN.md, tokenize styling, and implement accessibility rules.

- [x] Author `ui/DESIGN.md` establishing color tokens and interface structure
- [x] Replace 14 raw hex color literals with `--face-*` CSS token block
- [x] Bind dashboard `--text-primary` and `--border` custom properties
- [x] Implement `prefers-reduced-motion` media queries and 44px minimum touch targets

## ✅ Historical card: Coverage Arc Gauge (A-001)
Goal: Replace copied 3-metric strip with bespoke SVG coverage gauge.

- [x] Strip `.telemetry-row` 3-box metric strip and copied container styling
- [x] Implement interactive circular SVG arc gauge rendering live vault coverage percentage
- [x] Bind fail-closed state rendering em dashes (`—`) when coverage is uncomputed

## ✅ Historical card: Model Weight Deck & Benchmark Meter (A-002)
Goal: Replace terminal readout with structured model deck and benchmark meter.

- [x] Eradicate `<pre id="card-out">` and terminal output text sinks
- [x] Implement structured Model Weight Deck displaying dimensions and on-device state
- [x] Add interactive benchmark trigger measuring per-embedding latency
- [x] Add unit test suite verifying card rendering and parsing

## ✅ Historical card: Testing & Validation
Goal: Verify all unit tests pass, record validator passes with zero warnings, and clean build.

- [x] Run `npm test` verifying all unit tests pass (12/12 pass)
- [x] Run `record.mjs` verifying zero errors and zero card warnings (18 pass, 0 fail, 1 scaffold warning)
- [x] Update Action Log with final verification evidence

---

## Verification Log

- 2026-10-25: `npm test` — 11 passed, 0 failed.
- 2026-10-25: `record.mjs` — 16 passed, 0 failed, 5 warnings (`A-001` through `A-004`).
- 2026-10-25: `record.mjs` (post-rebuild) — 18 passed, 0 failed, 1 scaffold warning (zero card warnings, zero errors).
- 2026-10-25: `npm test` (with `card-logic.test.mjs`) — 12 passed, 0 failed.

---

## ✅ Quick-start walkthrough (historical evidence)

Goal: document the local workflow and capture evidence for the supported path.

- [x] DOCS-QS-01. Add an owner guide with command syntax, safe first run, expected result, and effect boundaries. [Quick start and screenshot](../../../QUICKSTART.md#local-verification).
- [x] Capture actual CLI or owner-fixture output and link it from the guide. [captured output](../../../evidence/quickstart-cli.png).
- [x] Re-run the fixture in temporary storage with the existing pinned SSSS dependency linked. All 18 tests pass in that environment.

### Verification log

- 2026-11-21 — `node --test test/provider-coverage.test.mjs`. Owner checkout baseline passed 15/18 (exit 1), with coverage unable to load the absent local SSSS dependency. An isolated replay of the same CLI and fixture source with its pinned SSSS 0.14.5 dependency linked from the Mac installation passed 18/18 (exit 0).

## ⏳ Final verification and release

- [ ] Run full Code Quality on the Mac mini for the final owner source, verify the package contents and record both gate results.
- [ ] Recheck mirrored rules against the 3.52.x core artifact (D-007).
- [ ] Verify host token variable names and authenticated Home rendering at 360, 768 and 1280 px against a live endpoint (D-009).
- [ ] Verify a fresh bundled consumer through the released core installer.
- [ ] Run a permitted real model pull and record the named model, endpoint and observed result.
- [ ] Confirm operator authorization for git push and npm publication. Verify any required version bump, publish, propagation and installed release.

## Action Log

| Timestamp (UTC) | Agent | Action / files or commands | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-10-25T19:01Z | Antigravity | Audited `tr-plugin-embeddings` codebase, ran test baseline and validator | 11 tests pass, 5 warnings logged | `EMBEDDINGS_CARD_AUDIT.md` |
| 2026-10-25T19:01Z | Antigravity | Authored PRD derived from audit findings | Objective and requirements defined | `EMBEDDINGS_CARD_PRD.md` |
| 2026-10-25T19:02Z | Antigravity | Authored Architecture specification | Component schema and tokens specified | `EMBEDDINGS_CARD_ARCHITECTURE.md` |
| 2026-10-25T19:02Z | Antigravity | Authored phased Development Plan | Four phases scheduled | `EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md` |
| 2026-10-25T19:02Z | Antigravity | Initialized Project Tracker with Phase 0 complete | Tracking active | `EMBEDDINGS_CARD_PROJECT_TRACKER.md` |
| 2026-10-25T19:02Z | Antigravity | Authored `ui/DESIGN.md` and rebuilt `ui/card.js` with bespoke Circular SVG Coverage Gauge, Model Deck, and `--face-*` token block | 18 passed, 0 failed, 0 card warnings | `record.mjs` log |
| 2026-10-25T19:03Z | Antigravity | Added unit test `test/card-logic.test.mjs` and verified full test suite | 12/12 tests pass | `npm test` output |
| 2026-11-05T13:06Z | Antigravity | Audited live CLI integration: status/coverage/models, aligned `ui/card.js` property lookups (`percent`, `vault_nodes`) so gauge reflects real 98% coverage (1,084/1,105 nodes), removed fantasy `[VECTOR//SPACE]` branding and aligned to canonical `Embeddings`, 12/12 tests pass | Live card displays authentic 98% arc gauge and nomic-embed-text model state | `npm test` (12/12 passed) |
| 2026-11-05T22:26Z | Codex | Reconcile locality, coverage and benchmark requirements with the runtime source | 12 isolated tests passed against a closed loopback endpoint. The earlier ratio was a raw row-to-file ratio. Compatible index coverage and a successful local embedding remain open. | [EMB-B1–B3](EMBEDDINGS_CARD_AUDIT.md#backend-and-cli-reassessment-2026-11-05) |
| 2026-11-05T22:36Z | Codex | Validate audit structure, manifest and offline package | Audit checker passes. Package contains CLI and manifest. | [Audit](EMBEDDINGS_CARD_AUDIT.md) |
| 2026-11-05T23:10Z | Claude Code | FLEET-01 repair, EMB-B1–B3: recorded the core-parity decision in [Architecture](EMBEDDINGS_CARD_ARCHITECTURE.md#decision-2026-11-05-mirror-core-rules-do-not-import-core-at-runtime) before editing `cli.mjs` and `plugin.json` | Plan updated. Not run in this session (approval-gated): `total-recall` CLI, owner preflight, recall, csearch, and WebFetch of the Ollama docs. Docs evidence is the 2026-11-05 audit review. | this row |
| 2026-11-05T23:40Z | Claude Code | EMB-B1–B3 source on Mini (`Gregorys-Mac-mini.local`): `cli.mjs` rewritten to mirror core endpoint order, strict-capability 768-dim model selection, pin and smallest-viable choice. Locality is now local/remote/unknown/disabled; hosted fallback is `unknown`, not inferred from env names. Coverage is read-only via `node:sqlite` and classifies compatible/stale/mismatched/orphaned/missing against core `loadNodes` and `nodeToEmbedText`. Benchmark uses `/api/embed` with width checks, neutral text and a 1–20 sample bound under a deadline. Pull requires an explicit model and uses `/api/pull` on the resolved endpoint. `plugin.json` declares `timeout_ms` for pull and benchmark. `ui/card.js` renders null counts as a dash. Added `test/provider-coverage.test.mjs` (loopback Ollama-protocol fixture, disposable brain, isolated HOME); updated `test/cli.test.mjs`. | **Tests NOT run**: `npm test` and `node --test` were approval-gated in this session, so nothing here is verified. EMB-B1–B3 stay open. Remaining: run the suite on the Mini (the core 3.42.1 schema declares subcommand `timeout_ms` at `metadata.plugin.schema.json:116`; checked statically only); run one live local embedding plus bounded benchmark; recheck card gauge numbers against the corrected coverage; core still embeds via legacy `/api/embeddings` (core gap, out of this repo's scope); bundled-install acceptance. | `cli.mjs`, `plugin.json`, `ui/card.js`, `test/provider-coverage.test.mjs`, `test/cli.test.mjs` |
| 2026-11-05T23:15Z | Codex | Verify the isolated owner suite and installed Mini CLI. Reject upstream models, redirects and pull fallback. | 30 tests pass. Local benchmark returned one valid 768-dimensional vector. Coverage 13/13. Manifest 6 pass, 0 fail, 1 scaffold warning. Real pull, fresh bundle and dashboard remain open. | `test/provider-coverage.test.mjs`, installed `status --json`, `benchmark --count 1 --json` |
| 2026-11-08T08:12Z | Claude Code | Native Home and SSSS UI chunks (H-001–H-006). Docs: audit, PRD, architecture, plan and tracker sections. Code: root `DESIGN.md` (frontmatter tokens), `ui/DESIGN.md` (pointer), `ui/home.js` (new), `ui/chunks/{status,models,coverage,benchmark,pull}.md` (new), `plugin.json` (`ui.home`, `ui.design_tokens`, home element, `auth`), `package.json` (`files` + `DESIGN.md`), `ui/card.js` (H-005 fabrications removed), `test/ui-home-chunks.test.mjs` (new). | **Not run**: file tools only, no shell. `tr-preflight`, `context`, `recall`, `npm test`, the record validator, `npm pack` and web documentation checks did not run. Token variable naming (`--<group>-<name>`) is an unverified assumption. The parent must run the open gates above. | files listed |

### EMB-RETIRE · Legacy card retirement

- [x] Remove the retired interface and verify the existing Home and package.

2026-11-08 · Codex · EMB-RETIRE. All 34 owner tests and 13 candidate manifest and Home checks passed. The offline package includes the native Home, the root design, and five operation blocks. The existing benchmark source assertion now checks the Home.

2026-11-08T23:22Z · Codex · Authenticated models found the local selected model, coverage reported 1,617 embedded of 1,640 vault nodes at read time, and a one-sample neutral-input benchmark succeeded. No model pull was started. Five page blocks cover 5/5 operations and 61 bindings.

| Timestamp (UTC) | Agent | Action / files or commands | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-21T07:54:30Z | Codex | DOCS-QS-01 owner README, guide, local command, and linked capture | Owner fixture baseline 15/18 passed; three availability and coverage assertions failed again on a focused rerun (exit 1). | [Quick start and screenshot](../../../QUICKSTART.md#local-verification) · [captured output](../../../evidence/quickstart-cli.png) |
| 2026-11-21T07:56:50Z | Codex | Isolate missing SSSS dependency and replay owner fixture | Existing pinned package linked only in temporary storage. 18/18 passed. Owner checkout dependency files and installed runtime were untouched. | [Quick start and capture](../../../QUICKSTART.md#local-verification) |
| 2026-12-01T08:24Z | Codex | Preserved provider status alignment, updated dependency pin and quick-start evidence | Both full gates passed. The generated wiki still documents the removed disabled state and is preserved on the review branch. | `total-recall code-quality run --tier full --json` |

- 2026-12-01T21:02:10Z — Codex verified the owner dependency update to SSSS 0.14.8. The configured gate commands passed on the Mac mini. Project scaffold repair separately reported a current 0.14.8 receipt.

- 2026-12-04T01:01Z — Codex audited release `0.2.5` from `7a9a07d`. Full run `7f2a61a9-511c-4208-940b-a1b1108cee7a` passed 33 tests. The compliance gate failed because the shipped skill still declared `0.2.0`. Align the skill with `plugin.json` at the existing release version and rerun both gates. The package dry run contains that skill and the native Home. The generated wiki draft remains separate on origin at `929c2ca` because it still describes the retired disabled state.

- 2026-12-04T01:01Z — Codex aligned the skill metadata at `0.2.5` and reran full Code Quality. Both gates passed in run `1cdfcab9-67a5-4e33-b002-7e9a408fdee3`, with 33 tests passed and no failures or skips. Neither the runtime nor the plugin version changed.

- 2026-12-04T01:03Z — Codex verified `3023663` on GitHub `main` and npm serving the 13-file `tr-plugin-embeddings@0.2.5` tarball with SHA-1 `b3b5e5e8c8c7acbc56cc9a8a0a4dbba5be8848bf`. The Mac mini, cloud and MacBook all reported valid `0.2.5` installs with matching skill hashes. The Mac mini command reported `0.2.5` and showed the five available subcommands.

### December reassessment

- 2026-12-05T11:21Z — Codex ran `total-recall tr-preflight --ack` and reviewed the five project documents, owner sources and read-only core references on `Gregorys-Mac-mini.local`. Owner `HEAD` and remote `main` both resolved to `fbb9e28702373d4a5efb616cdbb8ff6471d34178`. Four pre-existing edits were present in the two compiled rule files and package manifests. The project audit checker passed. See the [audit findings](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05).
- 2026-12-05T11:21Z — Codex checked prior Mini receipts using `total-recall code-quality report --runs` and confirmed two configured gates with a stale result using `total-recall code-quality gate-status`. The read-only core bundle check at `38299f4419e2554cffb7f460f9b4b845b8120f22` exited 1 with two file changes and a stale pin. The staged task stays open.
- 2026-12-05T11:22Z — Codex reconciled the PRD, Architecture, Development Plan and Tracker with the Home and bundled installer. The harness owns documentation landing. Phase 3 requires evidence of that landing. Existing operator release approvals remain open.
- 2026-12-05T11:24Z — Codex updated the wiki pages in this checkout and reviewed the documentation diff. `total-recall openwiki lint --json` passed with 11 hubs, 27 links, zero broken links and zero orphans. The project audit checker and `total-recall git diff --check` passed. The automated generation receipt still identifies the previous run.
- 2026-12-05T11:25Z — Codex ran `total-recall openwiki ingest ./openwiki --dry-run --project --json` (11 planned, exit 0) and `total-recall openwiki ingest ./openwiki --project --json` (11 imported, zero errors, exit 0). Project-local recall returned the revised `openwiki-projects-embeddings-card` and `openwiki-architecture-embeddings-card` nodes. Older repo-sync copies also appeared and are separate from this ingestion.
- 2026-12-05T11:25Z — `total-recall git ls-remote origin refs/heads/main` still reported `fbb9e28702373d4a5efb616cdbb8ff6471d34178`. The documentation remains in the checkout for the harness. Staged verification, release and project completion remain pending.
- 2026-12-16T03:51:19.344Z — ChatGPT: Align owner release identity for Core SSSS 0.16.0 dependency cohort (33/33 passed; release pending; no standalone plugin publication or deployment.)
- 2026-12-16T04:47:57.732Z — ChatGPT: Verify SSSS 0.17.0 owner release candidate (Isolated HOME/TMPDIR, no external requests or live state. Commit and release pending.)
