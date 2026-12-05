---
type: reference
title: Embeddings Card Operations
description: Reference for the five total-recall embeddings subcommands, their flags, environment variables, timeouts, exit codes and failure behavior.
tags: [embeddings, cli, operations, ollama]
---

# Embeddings Card Operations

Entry point: `total-recall embeddings <subcommand> [options]`, handled by [cli.mjs](../../cli.mjs) and declared in [plugin.json](../../plugin.json). The first argument defaults to `status`; `--help`, `-h` or `help` prints usage ([cli.mjs:504-533](../../cli.mjs)). An unknown subcommand prints an error and sets exit code 2.

| Subcommand | Effect | Manifest timeout | Purpose |
| --- | --- | --- | --- |
| `status` | read | none (refreshed every 60 s per `status.refresh_seconds`) | Provider, model, locality and vault coverage |
| `models` | read | none | Models on the endpoint and which can embed |
| `pull <model>` | write | 600000 ms | Pull a named local model |
| `benchmark [--count <n>]` | read | 300000 ms | Latency per embedding and projected full-vault time |
| `coverage` | read | none | Current, correct-width vector counts |

Every subcommand accepts `--json`.

## Endpoint resolution

Candidates are `TR_OLLAMA_URL`, then `OLLAMA_HOST`, then `http://127.0.0.1:11434`; duplicates are dropped ([cli.mjs:68-71](../../cli.mjs)). Values may be `host`, `host:port` or a URL; credentials, query, fragment or a path make a value invalid, and `http` without a port gets `11434` ([cli.mjs:54-65](../../cli.mjs)). The first candidate whose `/api/tags` answers with a `models` array within 2500 ms wins, and every attempt is recorded in `attempts`. Redirects are errors.

Locality is `local` only for `localhost`, `::1` or `127.*`; other hosts are `remote`. A selected model that reports `remote_host` or `remote_model` makes locality `remote` even on loopback ([cli.mjs:74-80](../../cli.mjs), [cli.mjs:142](../../cli.mjs), [cli.mjs:179](../../cli.mjs)).

## Model selection

Each model is described through `/api/show` (5 s timeout). It is **embedding-capable** only if `capabilities` includes `embedding`, never by name. Its width is the `<family>.embedding_length` entry. A model is **compatible** when it embeds at exactly 768 dimensions, the vault width. `TR_OLLAMA_EMBED_MODEL` selects a viable model by full name or by the part before `:`; otherwise the smallest viable model by size is chosen ([cli.mjs:120-158](../../cli.mjs)).

## status

Reports `plugin`, `configured_urls`, `provider`, `endpoint`, `locality`, `local` (true only when locality is `local`), `selected_model`, `embedding_dims`, `hosted_fallback`, `reason`, `attempts` and `brain` (directory plus the [coverage](../concepts/coverage_classification.md) report, or `null` when no brain is found) ([cli.mjs:331-357](../../cli.mjs)).

- `provider: ollama` with `hosted_fallback: not-used` when a compatible model is selected.
- `provider: hosted-fallback`, `locality: unknown`, `hosted_fallback: unknown` when no endpoint answers or no model embeds at 768 dims. Keys for hosted providers belong to the Auth owner and are not inspected ([cli.mjs:160-183](../../cli.mjs)).
- **There is no `disabled` provider or locality.** The earlier `TR_EMBEDDINGS_DISABLED=1` short circuit was removed in commit `065c154`; the variable is no longer read.

## models

Prints `url`, `reachable`, `locality`, `vault_dims`, `selected` and per-model rows (`name`, `size`, `described`, `embedding_capable`, `dims`, `compatible`, `upstream`). With no reachable endpoint it prints `reachable: false` with `attempts` and exits 1 ([cli.mjs:367-385](../../cli.mjs)).

## pull

`total-recall embeddings pull <model> [--json]`.

- No model: exit 2, reason `model required`.
- The endpoint is `TR_OLLAMA_URL`, else `OLLAMA_HOST`, else loopback, and must be a loopback origin; otherwise exit 2 (`pull requires a configured loopback Ollama origin`). Unlike status, pull does not fall back across candidates.
- Endpoint unreachable: exit 1.
- Models already reported as upstream, or names ending in `:cloud` or `-cloud`, are refused with exit 2 (`pull requires a local model`).
- It POSTs `/api/pull` with `stream: false` and a 590000 ms deadline, and succeeds only when the body's `status` is `success`. Success JSON is `{ok, model, url, locality: "local"}` ([cli.mjs:387-423](../../cli.mjs)).

## benchmark

`total-recall embeddings benchmark [--count <n>] [--json]`. `--count` must be an integer from 1 to 20 (default 10), otherwise exit 2. It fails with exit 1 when no 768-dim embedding model exists, when locality is not `local`, on any non-OK response, on a non-numeric vector, on a vector whose width is not 768, or after a 280000 ms total deadline (each request is capped at 30 s). Input is a fixed neutral sentence, never vault text. Output: `url`, `locality`, `model`, `dims`, `samples`, `ms_per_embedding`, `min_ms`, `max_ms`, `vault_nodes` and `projected_minutes` ([cli.mjs:425-483](../../cli.mjs)).

## coverage

Reports the [coverage classification](../concepts/coverage_classification.md) for the resolved brain. With no brain it prints `ok: false` and exits 1. State `unreadable` exits 1; `ok` and `no-index` exit 0. When stale, missing or wrong-width vectors exist it advises `total-recall compile` ([cli.mjs:485-502](../../cli.mjs)).

## Using the operations from the Home panel

The [Home panel](../concepts/embeddings_card.md) calls `host.run('status', ['--json'])` and `host.run('models', ['--json'])` on open and refresh, `benchmark --count <n> --json` and `pull <model> --json` only when the operator clicks.
