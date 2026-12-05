---
type: architecture
title: Embeddings Card Architecture
description: How the Embeddings plugin's CLI, provider selection, read-only coverage reader and native Home panel fit together, and why core is mirrored rather than imported.
tags: [embeddings, architecture, total-recall, ollama]
---

# Embeddings Card Architecture

```mermaid
flowchart TD
    Host[Total Recall host] -->|host.run status/models/benchmark/pull| Home[tr-embeddings-home<br/>ui/home.js]
    Host -->|total-recall embeddings ...| CLI[cli.mjs]
    Home --> CLI
    CLI -->|/api/tags /api/show /api/embed /api/pull| Ollama[Ollama endpoint]
    CLI -->|read-only node:sqlite| DB[(memory-derived/embeddings.db)]
    CLI -->|front matter parse| Vault[memory-vault/*.md]
    Compile[total-recall compile] -->|writes| DB
```

## Parts

- **CLI** ([cli.mjs](../../cli.mjs)): a single ES module whose `run(argv)` dispatches `status`, `models`, `pull`, `benchmark` and `coverage`. Details: [operations](../workflows/embeddings_card_operations.md).
- **Provider adapter**: resolves the Ollama endpoint (`TR_OLLAMA_URL`, `OLLAMA_HOST`, then `http://127.0.0.1:11434`), inspects models and picks the one core would use. Hosted fallbacks are reported as `unknown`, never inferred from environment variable names.
- **Coverage reader**: opens `embeddings.db` read-only and classifies rows ([Coverage classification](../concepts/coverage_classification.md)).
- **Home panel** ([ui/home.js](../../ui/home.js)): a Shadow DOM element that renders only what the operations return ([concept](../concepts/embeddings_card.md)).
- **Manifest** ([plugin.json](../../plugin.json)): subcommand effects and timeouts, the `home` panel, the passkey and `google-oauth2` auth methods with session verification, the `status` command refreshed every 60 s, `reuse` and the shipped [skill](../skills/embeddings_skill.md).

## Boundaries

- The index lifecycle belongs to core (`total-recall compile`). This plugin never writes `embeddings.db`.
- The vault vector width is 768 (`VAULT_DIMS`); a model of any other width is unusable.
- Vault text is never sent by the plugin: the benchmark embeds a fixed sentence. Whether core's own embedding sends text off-machine depends on the endpoint locality the plugin reports.

## Decision: mirror core, do not import it

Core's embedding and vault modules import a logger that loads configuration and the auth owner, and a read-only status must not unlock credentials. The plugin therefore re-implements the endpoint order, model choice, front-matter loading, `walkMd`, `nodeToEmbedText` and the row classification, citing core `src/core/ollama-embeddings.mjs`, `vault.mjs` and `embeddings.mjs` ([cli.mjs:12-16](../../cli.mjs)). The only runtime dependency is `@gregiteen/ssss-cli` `0.14.8` for front-matter parsing; `total-recall-brain` `3.52.20` is a dev dependency ([package.json](../../package.json)).

## Removed

The `disabled` provider state (`TR_EMBEDDINGS_DISABLED=1`) no longer exists in the CLI or panel.
