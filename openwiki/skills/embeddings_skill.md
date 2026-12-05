---
type: reference
title: Embeddings Skill
description: The skill shipped with the plugin at skills/embeddings/SKILL.md and how plugin.json and the npm package expose it.
tags: [embeddings, skill, packaging]
---

# Embeddings Skill

The plugin ships one skill, `embeddings`, at [skills/embeddings/SKILL.md](../../skills/embeddings/SKILL.md). Its front matter declares `version: 0.2.5` (matching [plugin.json](../../plugin.json)) and `repo_scoped: false`. It tells agents to use `total-recall embeddings` instead of ad-hoc scripts and lists the five subcommands: `status`, `models`, `pull`, `benchmark`, `coverage`.

- [plugin.json](../../plugin.json) registers it under `skills` with id `embeddings` and path `./skills/embeddings/SKILL.md`.
- `skills/` is part of the npm `files` list, together with `cli.mjs`, `plugin.json`, `README.md`, `LICENSE`, `DESIGN.md` and `ui/` ([package.json](../../package.json)).
- plugin.json also declares `reuse.commands` as `total-recall auth secret` and `total-recall ssss status`, and `reuse.owned` as local provider/model status, Ollama pulls, latency benchmarks and vault vector coverage.

See [Embeddings operations](../workflows/embeddings_card_operations.md) for the commands themselves.
