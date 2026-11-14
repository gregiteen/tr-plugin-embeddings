---
type: workflow
title: Embeddings Card Operations
description: Workflows for monitoring and managing the Embeddings Card system, including benchmarks, model pulls, and coverage checks.
tags: [embeddings, operations, monitoring]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T20:58:57.103Z
sources:
  - id: openwiki-source-18253ad4a8236cc6651d86dd
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md
  - id: openwiki-source-4fac6d67bc4ae44403aedb90
    resource: repo://plugin.json
generated: { by: "openwiki/0.7.3", at: "2026-11-12T20:58:57.103Z" }
---

# Embeddings Card Operations

This page documents the operational workflows for managing the Embeddings Card system, including monitoring coverage, pulling models, and running benchmarks.

## System Overview

The Embeddings Card (`<tr-embeddings-card>`) operates within an isolated iframe sandbox managed by Total Recall. It communicates with the host system via `host.run()` to fetch structured vector coverage, local model inventory, and benchmark data.

### Key Components
1. **Semantic Coverage Gauge**: Displays the percentage of memory vault nodes indexed in vector space.
2. **Local Model Roster**: Lists available local models, including their dimensions and download status.
3. **Benchmark Latency Meter**: Measures on-device vector projection speed in milliseconds.
4. **Invariant Shield Badge**: Ensures strict on-device rules are enforced.

## Operational Workflows

### 1. Monitoring Coverage
To check the current vector coverage of your vault nodes:
```javascript
const coverage = await this.host.run('coverage', ['--json']);
```

The response includes:
- `percentage`: Coverage percentage.
- `totalNodes`: Total nodes in the vault.
- `embeddedNodes`: Nodes with valid vectors.
- `model`: Active model name.
- `dimensions`: Vector dimensions.
- `locality`: Whether the model is `on-device` or `remote`.

### 2. Listing Available Models
To list all available models and their embedding capabilities:
```javascript
const models = await this.host.run('models', ['--json']);
```

### 3. Pulling a Model
To download a specific model onto the local endpoint:
```javascript
const result = await this.host.run('pull', ['<model-name>']);
```
- **Timeout**: The operation has a default timeout of 10 minutes (`600000 ms`).

### 4. Running Benchmarks
To measure the latency of vector projections:
```javascript
const benchmark = await this.host.run('benchmark', ['--json']);
```
- **Timeout**: The operation has a default timeout of 5 minutes (`300000 ms`).

## Data Flow
The Embeddings Card queries the Total Recall Vector Engine, which manages:
- SQLite vector tables (`embeddings.db`).
- Local on-device runner (`nomic-embed-text`).

## Design Tokens
All styling adheres to the following design tokens:
- Background: `var(--bg-secondary, #07171d)`
- Text Primary: `var(--text-primary, #ecfeff)`
- Text Secondary: `var(--text-secondary, #67e8f9)`
- Border Line: `var(--border, #164e63)`
- Accent Brand: `var(--card-accent, #06b6d4)`

## Failures and Fallbacks
- If operations fail, the interface renders fail-closed dashes (`—`) without mock data.
- The system reports `hosted_fallback: "unknown"` if no viable model is found.

## CLI Commands
The plugin supports the following CLI subcommands:
- `status`: Provider, model, locality, and vault coverage.
- `models`: List models and their embedding capabilities.
- `pull`: Download a specific model.
- `benchmark`: Measure embedding latency.
- `coverage`: Check vault node vector coverage.

<!-- openwiki: broken internal link [../projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md] file "../projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md" does not exist. Fix the href or restore the target, then delete this comment. -->
For more details, refer to the [Embeddings Card Architecture](../projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md).
