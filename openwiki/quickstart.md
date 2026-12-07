---
title: OpenWiki Quickstart
description: Inspect coverage and see which embedding provider and model the plugin selects.
type: guide
tags: [openwiki, embeddings, coverage]
---

# OpenWiki Quickstart

From the intended Total Recall project root, inspect the existing index and the configured provider.

```sh
total-recall embeddings --help
total-recall embeddings coverage --json
total-recall embeddings status --json
```

Coverage reads the vault and index on disk. The handler checks for `.agent/skills/total-recall/memory-vault` under the working directory first and then under `$HOME`. Check `brain` in the coverage result to confirm which vault it measured. A `no-index` state means the database is absent and the coverage percent is `null`. Total Recall owns index creation and rebuild through `total-recall compile`. [Brain lookup](../cli.mjs#L39), [Coverage handler](../cli.mjs#L485)

Status probes the configured and loopback Ollama candidates for the selected model and its locality. When it reports `"local": true`, measure one sample with `total-recall embeddings benchmark --count 1 --json`. This sends a fixed neutral sentence to the selected model. A pull changes the local endpoint's model store and requires an explicit model name. [Provider report](../cli.mjs#L165), [CLI operations](../cli.mjs#L387)

- [Embeddings Home](concepts/embeddings_card.md) explains provider status and coverage as shown in the dashboard.
- [Embeddings operations](workflows/embeddings_card_operations.md) covers model listing, benchmarking, and pulls.
- [Owner quick start and fixture evidence](../docs/QUICKSTART.md#local-verification) records a loopback test with a disposable index.
- [Wiki index](index.md) links to the architecture, skill, verification guide, and project records.
