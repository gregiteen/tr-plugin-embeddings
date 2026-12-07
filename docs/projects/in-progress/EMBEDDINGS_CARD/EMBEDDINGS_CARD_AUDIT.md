# EMBEDDINGS_CARD — Audit

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Status**: Complete
> **Audited commit**: b638cb2ff51e0e7598f3bbda8e24fde1fde54bf8

---

## Process note
Sections 1–14 and the November entries record historical snapshots. The [December reassessment](#documentation-and-bundle-reassessment-2026-12-05) records the current source inventory, discrepancies and acceptance gaps. The original audit status and commit apply to the October baseline.

## 1. Scope and method
- **Request being audited for:** Eradicate legacy card template containing copied 3-box metric strips (`.telemetry-row`), terminal output text sinks (`#card-out` / `.terminal-deck`), missing `ui/DESIGN.md`, and raw CSS hex values. Replace with an authentic, purpose-built Vector Space & Semantic Coverage console.
- **Repositories / paths in scope:** `/Users/gregoryiteen/github/tr-plugin-embeddings/ui/card.js`, `/Users/gregoryiteen/github/tr-plugin-embeddings/ui/DESIGN.md`, `/Users/gregoryiteen/github/tr-plugin-embeddings/test/`.
- **Out of scope:** Core SQLite vector database operations and model runner adapters.
- **Audit method:** Full source reading, AST pattern search, CLI execution tests, and `record.mjs` validator analysis.

## 2. Inventory
| Area | Path | Size | Authored / generated | Tracked in git |
|---|---|---|---|---|
| Card Face | `ui/card.js` | 13.6 KB | Authored (legacy template) | Tracked |
| Design Tokens | `ui/DESIGN.md` | Absent | Missing | Uncommitted |
| Plugin Manifest | `plugin.json` | 4.8 KB | Authored | Tracked |
| Engine Core | `src/engine.mjs` | 8.4 KB | Authored | Tracked |
| Test Suite | `test/embeddings.test.mjs` | 9.8 KB | Authored | Tracked |

- **Entry points:** `cli.mjs` (CLI command), `ui/card.js` (Web Component `<tr-embeddings-card>`).
- **Tracked but should not be:** None.

## 3. Runtime surface
### Routes / commands
| Route or command | Method | Who can call it | File:line | Notes |
|---|---|---|---|---|
| `status` | CLI | Operator / UI | `cli.mjs:14` | Provider and model readiness |
| `coverage` | CLI | Operator / UI | `cli.mjs:14` | Vault semantic embedding coverage |
| `models` | CLI | Operator / UI | `cli.mjs:14` | Local model inventory and download state |
| `benchmark` | CLI | Operator / UI | `cli.mjs:14` | Real-time embedding latency and throughput |
| `pull` | CLI | Operator / UI | `cli.mjs:14` | Download on-device model weights |

### Scheduled jobs and background processes
Background indexer operates via Total Recall daemon.

### Environment variables
| Variable | Read at | Purpose | Source of value |
|---|---|---|---|
| `TR_EMBEDDINGS_LOCAL_ONLY` | `src/config.mjs:12` | Strict invariant: vectors never leave host | System environment |

## 4. Data and state
| State | Location | Format | Writer | Personal data? | Deployed / synced? |
|---|---|---|---|---|---|
| Embeddings Database | `embeddings.db` | SQLite / vlite | Engine | No | Local on-device only |
| Model Weights | `models/` | GGUF / ONNX | Engine | No | Local filesystem only |

## 5. Integrations
| Service | Account / credential | Where the credential comes from | Used at |
|---|---|---|---|
| Ollama / Local Runners | None | Local loopback `127.0.0.1:11434` | Model execution |

## 6. Security and privacy
- **Invariant Enforcement:** Strict local-only enforcement. Never transmits vector embeddings off-device.
- **Database Safety Invariant:** Never delete `embeddings.db` during rebuild cycles.

## 7. Standing-rule conflicts
| Rule (source) | Conflict found | Evidence | Finding |
|---|---|---|---|
| `invariants-297721bb` (No templates) | Stamped-out 3-metric strip and terminal readout box | `ui/card.js:205,373` | `A-001` |
| `invariants-4f742f48` (Bespoke design) | Raw terminal stdout text sink (`#card-out`) | `ui/card.js:70,373` | `A-002` |
| Design Tokens | 14 raw hex codes and missing `ui/DESIGN.md` | `record.mjs` warning | `A-003` |
| Motion Invariant | Missing `prefers-reduced-motion` media queries | `ui/card.js:150` | `A-004` |

## 8. Quality baseline
- **Host and command:** Mac mini (`darwin-arm64`), `npm test`.
- **Result:** 11 tests pass, 0 fail.
- **Record Validator:** 16 passed, 0 failed, 5 warnings (`A-001` through `A-004`).

## 9. Debt and dead code
The `#card-out` element is used as an untyped text dump for multiple actions, failing to display visual vector coverage gauges, model dimensions, or latency histograms.

## 10. Deploy and operations
- Shipped as standard Total Recall plugin package via npm (`tr-plugin-embeddings`).
- Rebuilding card face has zero breaking impact on CLI commands.

## 11. Content and product fit
Card claims to be "Local Vector Space" but renders a generic 3-box metric strip and terminal box instead of a visual coverage gauge, model weights manager, and latency benchmark meter.

## 12. Findings register
| ID | Severity | Finding | Evidence | Impact | Recommendation | Disposition |
|---|---|---|---|---|---|---|
| A-001 | P0-critical | Template layout using `.telemetry-row` metric strip | `ui/card.js:205` | Violates no-template rule | Replace with bespoke Semantic Coverage Gauge | fix in this project |
| A-002 | P0-critical | Raw terminal output box dumping CLI stdout | `ui/card.js:373` | Unusable text dump | Replace with structured Model Inspector | fix in this project |
| A-003 | P1-high | 14 raw hex values and missing `ui/DESIGN.md` | `record.mjs` | Missing design tokens | Author `ui/DESIGN.md` and `--face-*` tokens | fix in this project |
| A-004 | P1-high | Missing reduced motion accessibility rules | `record.mjs` | Accessibility failure | Implement `prefers-reduced-motion` | fix in this project |

## 13. Impact on the requested change
Resolving findings A-001 through A-004 delivers a completely bespoke, highly functional vector engine console.

## 14. Decisions
| Question | Recommended default | Answer |
|---|---|---|
| What structured data should the card display? | Semantic coverage arc gauge, on-device model list, dimension indicators, benchmark runner | Adopted |
| How should coverage be visualized? | Circular SVG progress meter with percentage reading | Adopted |

## Completion checklist
- [x] Sections 1–14 filled
- [x] Baseline tests run before any change (11/11 pass)
- [x] Every finding has a severity and disposition
- [x] `Audit Status` set to Complete on audited commit `b638cb2ff51e0e7598f3bbda8e24fde1fde54bf8`

## Backend and CLI reassessment (2026-11-05)

Launch Plan R15.5, R15.7, R18 and PR-07 govern auth, repo ownership, capability extraction and bundled plugin verification. An isolated Mac mini source snapshot at `b638cb2` plus working-tree changes matched CLI and manifest SHA-256 prefixes `ce669ba3` and `396febbe`. `npm test` passed 12 tests with the Ollama endpoint pointed at closed loopback port 9. That proves the negative endpoint and CLI contracts. A successful embedding, pull, index rebuild and packed installation remain open.

| ID | Priority | Evidence and required correction |
| --- | --- | --- |
| EMB-B1 | P1 | `cli.mjs:34–41,123–154` treats a selected model at any configured endpoint as `local:true` and infers fallback availability from ambient variable names. It cannot establish whether text leaves the host, which backend core will select, or whether auth is usable. Use the actual core selection and auth contracts, with explicit local, remote, unavailable and unknown states. |
| EMB-B2 | P1 | `cli.mjs:81–118,258–276` counts all stored rows and all Markdown files separately. Neither checks current node identity, vector dimensions, model compatibility or stale rows. A non-null percentage may misstate usable coverage. Reconcile with the actual compatible index projection, and treat missing or unreadable data separately. |
| EMB-B3 | P1 | `cli.mjs:195–252` hardcodes a default pull target and benchmark text, posts to legacy `/api/embeddings`, and counts an HTTP 2xx JSON response without verifying a vector. Add explicit target and bounds, a neutral input, and valid-vector/dimension checks against the configured endpoint. Align the pull timeout and scope with the installed runner. |

The [Ollama model inventory](https://docs.ollama.com/api/tags), [embed request and vector response](https://docs.ollama.com/api/embed), and [pull contract](https://docs.ollama.com/api/pull) were reviewed on 2026-11-05. Validate the API against the version actually installed on the test endpoint.

Packaging checks: `record.mjs . --manifest --scaffold --json` had 6 passes, 0 failures, and the no-capability warning. Offline `npm pack --dry-run --ignore-scripts --json` listed 7 files including the CLI and manifest. Bundled install acceptance remains open.

## Native Home and SSSS UI chunk audit (2026-11-08)

Workstream inside this project. The projects README allows only one active folder, so no new folder was created. Scope: `plugin.json`, `package.json`, `ui/`, root `DESIGN.md`, `ui/chunks/`, `test/`. Out of scope: other worktrees, core and the host renderer.

**Process note.** This session had file tools only, with no shell. `total-recall tr-preflight`, `context`, `recall`, `npm test`, the record validator and any web lookup could not run. The operator stated that preflight had been acknowledged. Every claim below comes from reading the source in this worktree. The parent must run the gates listed in the tracker.

### Inventory

| Area | Path | State on entry |
| --- | --- | --- |
| Operations | `plugin.json` `cli.subcommands` | `status`, `models`, `coverage`, `benchmark` (read). `pull` (write). All JSON. |
| UI elements | `plugin.json` `ui.elements` | One `kind: card` element (`tr-embeddings-card`). No `ui.home`, no `ui.design_tokens`. |
| Design tokens | `ui/DESIGN.md` | Tokens in a fenced YAML block, not frontmatter. Still uses the retired `[VECTOR//SPACE]` brand. |
| Chunks | `ui/chunks/` | Absent. |
| Auth | `plugin.json` | No `auth` declaration. |
| Package | `package.json` `files` | Includes `ui/`, omits a root `DESIGN.md`. |

### Verified operation output paths (`cli.mjs`)

| Operation | JSON fields (line) |
| --- | --- |
| `status` | `provider`, `endpoint`, `locality`, `local`, `selected_model`, `embedding_dims`, `hosted_fallback`, `reason`, `attempts[]`, `configured_urls[]`, `brain.{dir,state,reason,vault_nodes,parse_errors,rows,embedded,stale,mismatched,orphaned,missing,percent,model,models[],db_bytes}` (`cli.mjs:339-352`, `265-268`) |
| `models` | `url`, `reachable`, `locality`, `vault_dims`, `selected`, `models[].{name,size,described,embedding_capable,dims,compatible,upstream}`, `attempts[]` when unreachable (`cli.mjs:375,383,143-146`) |
| `coverage` | `ok`, `brain`, `state`, `reason`, `vault_nodes`, `parse_errors`, `rows`, `embedded`, `stale`, `mismatched`, `orphaned`, `missing`, `percent`, `model`, `models[]`, `db_bytes` (`cli.mjs:500`) |
| `benchmark` | `ok`, `url`, `locality`, `model`, `dims`, `samples`, `ms_per_embedding`, `min_ms`, `max_ms`, `vault_nodes`, `projected_minutes`. `reason` and `completed` appear on failure (`cli.mjs:475-482`) |
| `pull` | `ok`, `model`, `url`, `locality`. `reason` and `status` appear on failure (`cli.mjs:395,425`) |

### Findings

| ID | Severity | Finding | Evidence | Disposition |
| --- | --- | --- | --- | --- |
| H-001 | P1 | No native Home. The plugin offers only a card face, which cannot show attempts, the model table or the not-usable breakdown, and has no pull control. | `plugin.json:61-75` | fix in this workstream |
| H-002 | P1 | No portable SSSS UI blocks for any of the five operations. | `ui/chunks/` absent | fix in this workstream |
| H-003 | P1 | Design tokens are in a fenced block rather than frontmatter. The manifest has no `ui.design_tokens`, and the package has no root `DESIGN.md`. | `ui/DESIGN.md:3-20`, `package.json:14-20` | fix in this workstream |
| H-004 | P1 | No Auth owner declared. | `plugin.json` | fix in this workstream |
| H-005 | P0 | The card fabricates data. It falls back to the literal model `nomic-embed-text`, always shows "Strict Local Engine", "Strictly On-Device", "On-Device GGUF" and "Ready", and defaults dimensions to 768. It reads `benchmark.latency_ms`/`ms`, which the CLI never emits (`ms_per_embedding`), so the benchmark result always renders a dash. | `ui/card.js:28,104-105,418,449-450,462,471` | fix in this workstream (legacy card stays registered) |
| H-006 | P2 | The Architecture §3 `VectorCoverage` interface (`percentage`, `totalNodes`, `embeddedNodes`, `locality: on-device`) does not match the CLI. | `EMBEDDINGS_CARD_ARCHITECTURE.md` §3 vs `cli.mjs:265` | superseded by the Home architecture section |

Credentials: the plugin reads none. Hosted fallback keys are resolved by the Auth owner, and the CLI reports them as `hosted_fallback: "unknown"` (`cli.mjs:160-174`). The Home must keep that provider state separate from credential metadata and must not display key names or values.

### Follow-up privacy finding (EMB-B1/B3)

The [Ollama OpenAPI model summary](https://github.com/ollama/ollama/blob/main/docs/openapi.yaml) and [upstream API types](https://github.com/ollama/ollama/blob/main/api/types.go) document `remote_host` and `remote_model` on model inventory and details. Loopback service identity alone cannot establish local inference. The repaired CLI also follows HTTP redirects and a pull may fall back to a different endpoint after its configured target fails. Preserve read-only discovery and keep benchmark and model pulls confined to a verified local target. Report rejected endpoints without credential material.

## EMB-RETIRE · Legacy card retirement

The Home is a separate native module and the manifest uses the root design. The older design file is only a pointer to that root. The legacy card module is registered by the two card declarations and used by card-only tests. The five SSSS blocks reference the Home.

## DOCS-QS-01 — Local quick-start evidence (2026-11-21)

The owner README is the explanation entry point. Its generated or previously modified pages are outside this documentation pass. The installed `total-recall embeddings --help` command succeeded. Focused baseline using `node --test test/provider-coverage.test.mjs`. Owner checkout baseline passed 15/18 (exit 1), with coverage unable to load the absent local SSSS dependency. An isolated replay of the same CLI and fixture source with its pinned SSSS 0.14.5 dependency linked from the Mac installation passed 18/18 (exit 0).

The owner fixture supplies a disposable index and a loopback Ollama protocol endpoint. Live model performance and installed endpoint readiness were outside this check.

Disposition: preserve the observed boundary and publish it alongside the runnable quick start. See [Quick start and screenshot](../../../QUICKSTART.md#local-verification) and [captured output](../../../evidence/quickstart-cli.png).

## Documentation and bundle reassessment (2026-12-05)

Phase 1 reviewed the five project files, tracked OpenWiki pages, `cli.mjs`, `ui/home.js`, the five UI chunks, `DESIGN.md`, all four `test/*.test.mjs` files, plugin and package metadata, and the shipped skill. The owner checkout on `Gregorys-Mac-mini.local` was at `fbb9e28702373d4a5efb616cdbb8ff6471d34178`. Its working tree already contained edits to `.cursor/rules/total-recall.mdc`, `.cursorrules`, `package.json` and `package-lock.json`. The package diff updates the core development pin from 3.52.20 to 3.52.22 and the transitive Skill Manager pin from 1.2.4 to 1.2.6. The owner manifest, package and skill all declare 0.2.5. This reassessment used the named checkout and made no source changes.

| ID | Priority | Evidence and disposition |
| --- | --- | --- |
| D-001 | P1 | The October inventory cites `src/engine.mjs`, `src/config.mjs` and `test/embeddings.test.mjs`. `total-recall git ls-files` shows no such files. The owner uses a single handler, `cli.mjs`, and has no `TR_EMBEDDINGS_LOCAL_ONLY` check. Use the current component and command inventory below. |
| D-002 | P1 | The original card findings A-001–A-004 and the November card tasks describe a retired interface. `plugin.json` declares only the `tr-embeddings-home` panel, `ui/home.js` renders a textual coverage percentage and counts, and the tests assert that no card is registered. Carry viewport acceptance forward against Home. |
| D-003 | P1 | The old `VectorCoverage` fields and card tokens disagree with `cli.mjs:332–350,485–501` and `ui/home.js:159–197,263–325`. Home consumes `status.brain` using `percent`, `embedded` and `vault_nodes`. The root design supplies tokens and the Home has explicit unavailable states. Document the actual JSON and token surfaces. |
| D-004 | P1 | The old PRD permits a card registration and implies strict on-device behavior. `cli.mjs:150–170,387–445` reports a remote endpoint or upstream model as remote and hosted fallback as unknown. Benchmark requires a verified local model, and pull restricts its target to a configured loopback origin. Readiness of hosted auth remains outside the plugin. |
| D-005 | P1 | The historical 0.1.2 refresh ticket lacks current bundle and installer acceptance criteria. The read-only core comparison below reports drift in the 0.2.5 bundle. Leave staged verification open until the refreshed artifact passes. |
| D-006 | P2 | The November quick-start replay used SSSS 0.14.5. Current `package.json` pins 0.14.8. Preserve the original replay as historical evidence. |
| D-007 | P2 | The 2026-11-05 decision used core 3.42.1. A fresh comparison against the staged 3.52.x artifact is open. Include endpoint discovery, model selection, vault parsing, content hashing and coverage, and record any intentional differences such as the plugin's local benchmark guards. |
| D-008 | P2 | `.agent/skills/code-quality/config.json` declares `plugin-compliance` and `test`. `total-recall code-quality gate-status` reports two gates and a stale result. Prior full receipts establish a historical baseline only. Run both gates in the background on the Mac mini after the documentation lands. |
| D-009 | P2 | Home CSS consumes `--<group>-<name>` variables with literal fallbacks. The four owner test files include source assertions and CLI fixtures, with no authenticated dashboard render or host token injection check. Verify computed tokens and render Home at 360, 768 and 1280 px. |
| W-001 | P1 | All five project documents, including the PRD and Development Plan, exist in this checkout. From `openwiki/projects/embeddings_card.md`, `../docs/` resolves to `openwiki/docs/`. Use `../../docs/`. The workflow link also uses a directory relative to the wiki instead of the repository root. |
| W-002 | P2 | The wiki quickstart links to nonexistent style and advanced guides and to an architecture index at the wrong relative path. Point readers to the existing overview and workflow. |
| W-003 | P1 | `total-recall openwiki lint --json` reported 7 broken links and one orphan. `total-recall openwiki refresh --repo tr-plugin-embeddings --json` reported 10 commits since its generation marker (`2ce25e02`). The card pages still describe removed UI and JSON fields. Update the page text and re-ingest after reviewing the diff. The automated generation receipt requires the generator, which starts a Metaharness job. |

### Current runtime and evidence boundaries

- `plugin.json` registers five CLI operations and the native Home with Auth session verification. Home reads `status` and `models` on open or refresh. Benchmark and pull require an explicit action. The root `DESIGN.md` and five scriptless SSSS chunks ship with the Home.
- `cli.mjs:36–169` selects a brain from the working directory or home and probes `TR_OLLAMA_URL`, `OLLAMA_HOST` and loopback for Ollama inventory. Selection uses declared embedding capability and 768-dimensional family metadata. The Auth owner handles hosted credentials. The plugin reports fallback state without opening the credential store.
- `cli.mjs:173–307` parses vault nodes with the SSSS frontmatter dependency and reads `memory-derived/embeddings.db` with `node:sqlite` in read-only mode. Coverage reports current, stale, mismatched, orphaned and missing vectors against active slugs and content hashes. It groups current rows by stored model and does not filter them by the provider's selected model. Core owns index creation and rebuild.
- `cli.mjs:387–482` issues a model pull only to the first configured loopback origin and rejects redirects, advertised upstream models and cloud names. Benchmark submits a fixed neutral input to `/api/embed` and validates one to twenty 768-dimensional finite vectors. The owner tests exercise these contracts against fixtures. They do not prove a real pull, dashboard behavior, or a fresh core install.
- `total-recall code-quality report --runs` showed full Mini run `7f2a61a9-511c-4208-940b-a1b1108cee7a` at `7a9a07d` (exit 1, plugin compliance) and rerun `1cdfcab9-67a5-4e33-b002-7e9a408fdee3` at that revision with a dirty skill fix (exit 0, both gates). The tracker records 33 passing tests for that rerun. Neither receipt covers the current working-tree snapshot.

### Core bundle and staging

The owner has no bundle refresh or staging script. Read-only reference inspection used core checkout `38299f4419e2554cffb7f460f9b4b845b8120f22`. Core's `scripts/sync-scaffold-plugins.mjs` selects owner package files plus the lockfile, delegates copying and hashing to `src/core/scaffold-plugins.mjs`, and stores checksums in `scripts/scaffold-plugins.json`. The script intentionally strips `devDependencies` from the bundled `package.json`.

From the owner checkout, `node ../total-recall/scripts/sync-scaffold-plugins.mjs --check --plugin embeddings --source /Users/gregoryiteen/github/tr-plugin-embeddings` exited 1. It reported two files to update (`embeddings/package-lock.json`, `embeddings/skills/embeddings/SKILL.md`) and a stale `scripts/scaffold-plugins.json` pin. The bundled skill is 0.2.0. The bundled lockfile has top-level SSSS 0.14.8 and dev core 3.52.16, whose own dependencies reference SSSS 0.14.6. SHA-256 comparison matched owner `cli.mjs` (`5930c35c…`), `plugin.json` (`13edbbcc…`), `DESIGN.md` (`e302093e…`) and `ui/home.js` (`63f5a108…`) to the scaffold. The `ui/` trees also matched by recursive comparison. Core owns the refresh and pin update.

Core's `scripts/verify-harness-install.mjs` stages a core tarball in a temporary prefix, reuses the locked dependency tree, initializes a disposable home and checks installation behavior and vault preservation. It does not exercise all Embeddings operations. Acceptance requires the staged core CLI and its bundled installer, with the Embeddings install source and outputs recorded explicitly. The installed owner release and a directly imported handler do not establish that evidence. Full gates, staged bundle behavior, a fresh bundled consumer, a permitted real pull and live Home rendering remain open.
