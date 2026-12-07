---
title: Embeddings Skill and Package
description: The Embeddings manifest registers a shipped skill and declares the plugin's ownership and dependencies.
type: reference
tags: [embeddings, skills, packaging, dependencies]
---

# Embeddings Skill and Package

The manifest lists the skill ID `embeddings` at `./skills/embeddings/SKILL.md`. The skill has `repo_scoped: false` and directs agents to the `total-recall embeddings` commands for provider status, model listing, local pulls and benchmarks, and vault coverage. The package, manifest, and skill all declare version `0.2.5`. [Shipped skill](../../skills/embeddings/SKILL.md), [Plugin manifest](../../plugin.json), [Package manifest](../../package.json)

The package's `files` list includes `cli.mjs`, `plugin.json`, `README.md`, `LICENSE`, `DESIGN.md`, `ui/`, and `skills/`. At revision `fbb9e28`, the runtime dependency is pinned to `@gregiteen/ssss-cli@0.14.8`, the `@ssss/cli` override points to `npm:@gregiteen/ssss-cli@0.14.8`, and the development dependency is pinned to `total-recall-brain@3.52.20`. Vault parsing imports `@gregiteen/ssss-cli/frontmatter`. [Package manifest](../../package.json), [Vault loader](../../cli.mjs#L217)

The manifest's `reuse.commands` declares `total-recall auth secret` and `total-recall ssss status`. Embeddings owns provider and model inspection, local model pulls, latency benchmarks, and vault vector coverage. Index rebuilds belong to `total-recall compile`. See [Embeddings operations](../workflows/embeddings_card_operations.md) for the exact command syntax. [Plugin manifest](../../plugin.json), [CLI handler](../../cli.mjs)
