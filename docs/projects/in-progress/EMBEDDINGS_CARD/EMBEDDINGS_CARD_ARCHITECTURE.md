# EMBEDDINGS_CARD — Architecture

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: [December reassessment](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05)

---

## Native Home and portable blocks

| Piece | Owner | Contract |
| --- | --- | --- |
| Home panel | `ui/home.js`, `plugin.json` | `ui.home: "home"` names the native `tr-embeddings-home` panel. Home reads `status --json` and `models --json` through `host.run` on open. Refresh reads them again, as does a successful pull. |
| Operation results | `ui/home.js` | Home accepts objects, JSON text and objects containing stdout. Coverage comes from `status.brain`. It shows `percent`, `embedded / vault_nodes`, index state and detailed counts. The model list comes from `models` and distinguishes the selected and upstream models. Benchmark and pull run through user controls and show actual results or failures. |
| Portable blocks | `ui/chunks/{status,models,coverage,benchmark,pull}.md` | One scriptless SSSS block per operation. Each names the Home panel and binds declared fields through JSON pointers. |
| Design | `DESIGN.md`, `ui/home.js` | The manifest points to root `DESIGN.md`. Home uses variables such as `--colors-primary` and literal fallbacks. Source declares reduced motion and 44px control heights. Actual host token injection and viewport behavior remain open (D-009). |
| Auth | `plugin.json` | The Auth plugin verifies dashboard sessions. The Embeddings handler exposes no credentials and does not unlock hosted keys. |

The old card and its registration were removed under EMB-RETIRE. The CLI contracts below and the tracked chunks define the current integration.

## CLI and index boundary

| Command | Main JSON fields | Behavior |
| --- | --- | --- |
| `status` | `provider`, `endpoint`, `locality`, `local`, `selected_model`, `embedding_dims`, `hosted_fallback`, `reason`, `attempts`, `configured_urls`, `brain` | Use `brain` for coverage when a brain is found. Locality can be `local`, `remote` or `unknown`. |
| `models` | `url`, `reachable`, `locality`, `vault_dims`, `selected`, `models`, or failure `attempts` | Each model describes its reported width, embedding capability, compatibility and upstream flag. No reachable endpoint exits 1. |
| `coverage` | `ok`, `brain`, `state`, `reason`, `vault_nodes`, `embedded`, `percent`, `stale`, `mismatched`, `missing`, `orphaned`, `parse_errors`, `rows`, `model`, `models`, `db_bytes` | Read-only. A missing index reports `no-index` and a null percentage. An unreadable index or missing brain exits 1. |
| `benchmark` | `ok`, `url`, `locality`, `model`, `dims`, `samples`, `ms_per_embedding`, `min_ms`, `max_ms`, `vault_nodes`, `projected_minutes` | Runs `/api/embed` with neutral text for a verified local model. Manifest timeout 300,000 ms. |
| `pull` | `ok`, `model`, `url`, `locality` or failure fields such as `reason` | Runs `/api/pull` for an explicit local model against the first configured loopback origin. Manifest timeout 600,000 ms. |

### Decision 2026-11-05: mirror core rules, do not import core at runtime

The decision references core 3.42.1. Loading core embedding and vault modules can load core configuration and Auth through the logger. The child follows the rules in its own handler to preserve credential isolation. The 3.52.x parity check remains open (D-007).

- **Endpoint and model selection.** Probe `TR_OLLAMA_URL`, then `OLLAMA_HOST`, then loopback until an endpoint returns an Ollama inventory. Choose a viable pin if set, or the smallest declared embedding model with a family width of 768. A remote origin or advertised upstream makes inference remote. If no model qualifies, hosted fallback remains unknown because core owns hosted auth and execution.
- **Coverage.** Select the working-directory brain before the home brain. Parse `memory` and `plugin_record` Markdown with the pinned SSSS frontmatter parser, excluding dot directories and `proposals/`. Compare active slugs and content hashes against `vault_embeddings` in read-only SQLite. Current rows must contain 768 finite numbers. Multiple stored models can contribute to the reported count. Core owns rebuild via `total-recall compile`.
- **Operator actions.** Both HTTP flows reject redirects. Pull does not retry another endpoint. Benchmark validates vector width and measures neutral input in a bounded number of samples. These are plugin operation contracts. Core's index builder has its own request path.

## Core packaging and installation

The owner npm package ships the handler, manifest, design, Home, chunks and skill, with SSSS as the runtime dependency. Core keeps a pinned scaffold copy. Its `scripts/sync-scaffold-plugins.mjs` derives the bundle from the owner package files and lockfile, removes development dependencies from the copied manifest and updates `scripts/scaffold-plugins.json`. The related staging script, `scripts/verify-harness-install.mjs`, stages a core tarball and initializes a disposable home. Embeddings acceptance additionally exercises the bundled plugin through that CLI and records which artifact provided the install. See the [Development Plan](EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md#staged-bundle-verification).

## Quick-start evidence

The [Quick start and screenshot](../../../QUICKSTART.md#local-verification) records a disposable index and Ollama-protocol fixture run. Live performance and fresh bundled installation require separate evidence.
