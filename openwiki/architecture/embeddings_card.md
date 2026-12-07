---
title: Embeddings Home Architecture
description: How the native Embeddings Home reads plugin results and how the CLI selects a provider and measures index coverage.
type: architecture
tags: [embeddings, total-recall, architecture]
---

# Embeddings Home Architecture

## Home and host

The native Home replaces the retired `tr-embeddings-card`. The manifest sets `ui.home` to `home` and registers that panel as `tr-embeddings-home` in `ui/home.js`. The manifest delegates session verification to the Auth plugin with `passkey` and `google-oauth2`. Its separate status declaration sets `command: status` and `refresh_seconds: 60`. Home loads its data on open and when the operator selects **Refresh**. [Plugin manifest](../../plugin.json), [Home data loading](../../ui/home.js#L58)

Home uses `host.run` to read `status --json` and `models --json` concurrently. It accepts a parsed object, JSON object text, or a wrapper with that text in `stdout`. Status supplies provider details, the hosted fallback field, and coverage under `brain`. The model response supplies the roster. Home displays the error when a read or JSON parse throws. Benchmark and pull run from their controls, and a successful pull reloads status and models. [Home result handling](../../ui/home.js#L33)

The manifest points to the root `DESIGN.md` for tokens. The Home grid uses `repeat(auto-fit, minmax(min(300px, 100%), 1fr))` so columns fit narrow containers. Fact labels and values have `min-width: 0`, and values use `overflow-wrap: anywhere` for long endpoints and model names. Buttons and inputs have a 44 px minimum height, and the stylesheet honors `prefers-reduced-motion`. [Design tokens](../../DESIGN.md), [Home stylesheet](../../ui/home.js#L279)

The package has one `ui-chunk:chunk` document per operation. Each names `home` as its panel and lists operation result paths using JSON pointers. The [status](../../ui/chunks/status.md), [models](../../ui/chunks/models.md), [coverage](../../ui/chunks/coverage.md), [benchmark](../../ui/chunks/benchmark.md), and [pull](../../ui/chunks/pull.md) chunks contain scriptless HTML. [Chunk contract tests](../../test/ui-home-chunks.test.mjs)

## Provider selection

1. Normalize valid origins from `TR_OLLAMA_URL`, `OLLAMA_HOST`, and the default `http://127.0.0.1:11434` in that order, removing duplicates. A scheme-less value uses HTTP, and HTTP with no explicit port defaults to `11434`. Origins with credentials, a query, a fragment, or a non-root path are rejected.
2. Probe `/api/tags` until an endpoint returns a successful response with a `models` array. That endpoint wins even if its list is empty or no model qualifies. The probe timeout is 2,500 ms per endpoint.
3. Inspect each listed model with a `name` or `model` field using `POST /api/show` and a 5,000 ms timeout per model. Eligibility requires the declared `embedding` capability and a numeric `model_info["<family>.embedding_length"]` of 768, using the family from `details.family`.
4. Choose an eligible `TR_OLLAMA_EMBED_MODEL` by exact name or by the name before its tag. Otherwise choose the smallest eligible model by reported size, treating an unreported size as `Number.MAX_SAFE_INTEGER`.

The handler mirrors provider rules in its own code and leaves hosted fallback to Total Recall and credential ownership to Auth. It reports the selected model as remote if the origin is non-loopback or if either the inventory or model description advertises `remote_host` or `remote_model`. The eligibility check uses capability and width, so a remote model can still be selected. Loopback checks recognize `localhost`, `::1`, and `127.*`. The shared HTTP helper rejects redirects. [Endpoint discovery](../../cli.mjs#L54), [Model selection and provider report](../../cli.mjs#L132)

## Index coverage

The handler reads Markdown under the chosen brain's `memory-vault/`. It parses YAML front matter with the strict SSSS parser and parses front matter marked `json` with `JSON.parse`. It skips dot directories and `proposals/`, counts parse failures, and uses only `memory` and `plugin_record` nodes. It opens `memory-derived/embeddings.db` read-only through `node:sqlite` and reads `vault_embeddings`. [Vault loader](../../cli.mjs#L190), [SQLite coverage query](../../cli.mjs#L260)

| Field | Meaning |
| --- | --- |
| `orphaned` | The stored slug has no active vault node. |
| `mismatched` | The slug is active, but the row has invalid JSON or lacks an array of exactly 768 finite numbers. |
| `stale` | The slug and vector are valid, but `content_sha256` is absent or differs from the current embedding text's SHA-256. |
| `embedded` | The row has an active slug, a valid vector, and a current hash. |
| `missing` | The active node lacks a row. |
| `percent` | `embedded / vault_nodes` rounded to a whole percent, or `null` when the vault is empty or coverage is unavailable. |

The embedding text combines the title or slug with any category, tags, description, commands, and up to 2,000 characters of body text. Coverage groups current rows by stored model regardless of the selected provider model. The coverage field `model` is the first model after sorting those groups by descending count. Total Recall owns index rebuilds. [Embedding text and coverage](../../cli.mjs#L238)
