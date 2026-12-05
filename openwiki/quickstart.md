---
type: guide
title: Embeddings Plugin Quickstart
description: Entry point for the tr-plugin-embeddings OpenWiki, with the commands to inspect the embedding provider, models and vault vector coverage, and links to every page.
tags: [embeddings, quickstart, total-recall, ollama]
---

# Embeddings Plugin Quickstart

`tr-plugin-embeddings` (plugin id `embeddings`, version `0.2.5`) is a Total Recall plugin that reports which provider and model serve embeddings, whether that endpoint is on this machine, and how much of a brain's vault has a usable vector ([plugin.json](../plugin.json), [cli.mjs](../cli.mjs)). It never builds the index: `total-recall compile` owns `embeddings.db`, and the plugin opens it read-only ([cli.mjs:6-10](../cli.mjs)).

## First commands

```sh
total-recall embeddings --help
total-recall embeddings coverage --json
total-recall embeddings status --json
total-recall embeddings benchmark --count 1 --json
```

Running `total-recall embeddings` with no subcommand runs `status` ([cli.mjs:506](../cli.mjs)). Run `coverage` from the brain you intend to measure: the brain is `./.agent/skills/total-recall` when it contains `memory-vault`, otherwise `~/.agent/skills/total-recall` ([cli.mjs:40-49](../cli.mjs)). The repository's own walkthrough is [docs/QUICKSTART.md](../docs/QUICKSTART.md).

## Pages

| Page | Type | Subject |
| --- | --- | --- |
| [Embeddings Home architecture](architecture/embeddings_card.md) | architecture | CLI, provider selection, native Home panel and how they connect |
| [Embeddings Home](concepts/embeddings_card.md) | concept | What the Home panel shows and its invariants |
| [Coverage classification](concepts/coverage_classification.md) | concept | How index rows become usable, stale, wrong width, missing or orphaned |
| [Embeddings operations](workflows/embeddings_card_operations.md) | reference | Subcommands, flags, environment, timeouts and failure behavior |
| [Embeddings skill](skills/embeddings_skill.md) | reference | The shipped `skills/embeddings/SKILL.md` |
| [EMBEDDINGS_CARD project](projects/embeddings_card.md) | concept | The five-file project and its current status |

Section indexes: [architecture](architecture/index.md), [concepts](concepts/index.md), [workflows](workflows/index.md), [skills](skills/index.md), [projects](projects/index.md). The top-level [index](index.md) lists them all.

## Tests

`npm test` runs `node --test test/*.test.mjs` ([package.json](../package.json)). The suites are `cli.test.mjs`, `manifest.test.mjs`, `provider-coverage.test.mjs` and `ui-home-chunks.test.mjs` under [test/](../test/).
