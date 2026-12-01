---
type: architecture
title: Embeddings Card Architecture
description: The Embeddings Card is a Total Recall interface for managing local embedding models, vector coverage, and benchmark data. It integrates with the Total Recall host system to provide real-time insights into vector indexing and model performance.
tags: [embeddings, total-recall, architecture]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-15T12:21:37.679Z
sources:
  - id: openwiki-source-ca9eabc24825e6ff0edc2967
    resource: repo://DESIGN.md
  - id: openwiki-source-18253ad4a8236cc6651d86dd
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md
generated: { by: "openwiki/0.7.3", at: "2026-11-12T20:58:57.103Z" }
---

# Embeddings Card Architecture

## Overview

The Embeddings Card (`<tr-embeddings-card>`) is a Web Component that operates within an isolated iframe sandbox managed by Total Recall. It provides operators with real-time insights into local embedding models, vector coverage, and benchmark performance. The card communicates with the host system via `host.run()`, loading structured data directly from CLI operations.

## System Components

```mermaid
flowchart TD
    A[Total Recall Host] -->|host.run| B(Embeddings Card)
    B --> C[Coverage Arc Gauge]
    B --> D[Model Roster]
    B --> E[Benchmark Meter]
    B --> F[Invariant Badge]
    A -->|SQLite| G[Vector Engine]
    G --> H[embeddings.db]
    G --> I[nomic-embed-text]
```

### Key Components

1. **Brand Header**: Includes a typographic badge (`[VECTOR//SPACE]`), locality badge, and active model tag.
2. **Coverage Arc Gauge**: An SVG gauge displaying the percentage of memory vault nodes indexed in vector space.
3. **Model Weight Deck**: A grid of available local models showing name, context length, vector dimension, and download status.
4. **Latency & Benchmark Meter**: A live counter measuring on-device vector projection speed.

## Data Flow & Contract Parsing

The card queries coverage via:

```javascript
const coverage = await this.host.run('coverage', ['--json']);
```

The incoming JSON structure follows:

```typescript
interface VectorCoverage {
  percentage: number;
  totalNodes: number;
  embeddedNodes: number;
  model: string;
  dimensions: number;
  locality: 'on-device' | 'remote';
}
```

If operations fail, the interface renders fail-closed dashes (`—`) without fabricating mock figures.

## Design System Tokens

All styling binds directly to standard theme properties:
- Background: `var(--bg-secondary, #07171d)`
- Text Primary: `var(--text-primary, #ecfeff)`
- Text Secondary: `var(--text-secondary, #67e8f9)`
- Border Line: `var(--border, #164e63)`
- Accent Brand: `var(--card-accent, #06b6d4)`
- Success Tone: `var(--tone-ok, #10b981)`
- Warning Tone: `var(--tone-warn, #f59e0b)`
- Danger Tone: `var(--tone-danger, #ef4444)`

All interactive elements maintain 44px minimum touch targets and respond to `prefers-reduced-motion` media queries.

## CLI and Index Boundary

The provider adapter reports endpoint identity, locality, authenticated availability, capabilities, and measured vector dimensions. The Total Recall index owner reports compatible nodes and stale or unreadable rows for the selected brain. The plugin combines these responses for CLI and card, while the vault remains the source of record.

### Decision 2026-11-05: Mirror Core Rules, Do Not Import Core at Runtime

Core's `ollama-embeddings.mjs` and `vault.mjs` import `logger.mjs`, which imports `config.mjs` and loads the auth owner. The plugin child must not unlock credentials to answer a read-only status, so the plugin mirrors these core rules, citing `total-recall-brain@3.42.1`.

---

This page provides a comprehensive overview of the Embeddings Card architecture, ensuring operators and developers have a clear understanding of its components, data flow, and design considerations.
