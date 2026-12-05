---
type: concept
title: Coverage Classification
description: How the coverage operation reads embeddings.db read-only and classifies each row against the active vault as usable, stale, wrong width, orphaned or missing.
tags: [embeddings, coverage, vault, sqlite]
---

# Coverage Classification

`coverage(brainDir)` in [cli.mjs:256-320](../../cli.mjs) mirrors Total Recall core's vault loader and embedding-text rules without importing core, because core's logger loads the auth owner and a read-only status must not unlock credentials ([cli.mjs:12-16](../../cli.mjs)).

## Inputs

- **Vault nodes**: every `.md` file under `<brain>/memory-vault`, skipping dot directories and `proposals/`, whose front matter `type` is `memory` or `plugin_record`. Front matter is parsed with `@gregiteen/ssss-cli/frontmatter` (pinned `0.14.8`); files that fail to parse are counted in `parse_errors` ([cli.mjs:187-235](../../cli.mjs)).
- **Index**: table `vault_embeddings` (`slug`, `model`, `content_sha256`, `embedding_json`) in `<brain>/memory-derived/embeddings.db`, opened with `node:sqlite` in read-only mode.
- **Current hash**: SHA-256 of the node's embed text (title, category, tags, description, commands and the first 2000 body characters) ([cli.mjs:237-246](../../cli.mjs)).

## States

| `state` | Meaning |
| --- | --- |
| `ok` | Index read; counts below are populated |
| `no-index` | No `embeddings.db`; `missing` equals the node count and the reason is `run: total-recall compile` |
| `unreadable` | Vault or database could not be read; the reason carries the error |
| `unknown` | Initial value, not reported by a finished run |

## Row classes

For each index row, in order: no matching vault slug is **orphaned**; a vector that is not a finite-number array of exactly 768 values is **mismatched** (wrong width); a missing or different `content_sha256` is **stale**; the rest are **embedded** (usable). **Missing** is vault nodes with no index row. `percent` is `round(embedded / vault_nodes * 100)`, `null` for an empty vault. `models` lists usable-row counts per model, `model` is the most frequent, and `db_bytes` is the file size.

A non-`ok` state is shown by name in the UI, never as 0%. Rebuilding is the job of `total-recall compile`.
