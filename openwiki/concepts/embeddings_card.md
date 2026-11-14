---
type: system-component
title: Embeddings Card
description: A console for monitoring and managing on-device vector embeddings in the Total Recall memory vault.
tags: [embeddings, vector-engine, monitoring, operator-console]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T20:58:57.103Z
sources:
  - id: openwiki-source-ca9eabc24825e6ff0edc2967
    resource: repo://DESIGN.md
  - id: openwiki-source-ae8bd5bd3e46f7178b5af6d1
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md
generated: { by: "openwiki/0.7.3", at: "2026-11-12T20:58:57.103Z" }
---

# Embeddings Card

The Embeddings Card is a specialized operator console designed for monitoring and managing the vector embeddings used by the Total Recall memory vault. It provides real-time insights into embedding coverage, model status, and performance metrics, ensuring operators can verify the health and locality of their vector data.

## Key Responsibilities

1. **Visual Semantic Coverage Gauge**:
   - Displays the percentage of the Total Recall vault that has computed embeddings via an SVG circular progress meter.
   - Shows embedded chunk counts versus total memory vault facts.

2. **Model Roster & Status**:
   - Lists available embedding models, their vector dimensions, and on-device status.
   - Queries local models using `host.run('models', ['--json'])` to fetch model details.

3. **Benchmark Latency Monitoring**:
   - Measures and displays per-vector calculation time in milliseconds and throughput metrics.
   - Executes benchmarks on demand via `host.run('benchmark', ['--json'])`.

4. **Structured Vector Inspector**:
   - Replaces raw terminal dumps with a structured interface for inspecting vector data.
   - Shows database paths (e.g., `embeddings.db`), engine status, and an on-device locality badge.


## Design & Compliance

- **Zero Templates**: Every UI element is custom-built for vector pipeline monitoring.
- **Single Source of Truth (SSOT)**: Data is fetched directly from the vector engine via JSON operations, ensuring accuracy.
- **Operator Actions**:
  - Actions like refresh, benchmark, and model pulls are explicitly triggered by the operator.
  - No mutations (e.g., benchmark runs) are performed on load.
- **Ergonomics & Accessibility**:
  - Touch targets are at least 44px for interactive elements.
  - Complies with `prefers-reduced-motion` settings.

## Data Contracts

- **Provider State**: Includes provider, endpoint, locality, selected model, and vector dimensions.
- **Coverage Metrics**: Reports usable vectors as a percentage, alongside stale, wrong-width, missing, and orphaned counts.
- **Model Details**: Displays model architecture (e.g., `nomic-embed-text`), dimensions, and compatibility with the vault.

## Constraints & Invariants

- **Credentials Handling**: Fallback keys are managed by the Auth owner; the Embeddings Card does not display or handle them.
- **Locality Badge**: The "on-device" badge is only shown if the locality is verified as `local`.
- **Error Handling**: Non-`ok` states (e.g., unreachable endpoints) are displayed explicitly, not as 0% coverage.


## Related Pages

- [Embeddings Card Architecture](../architecture/embeddings_card.md)
- [Embeddings Card Workflows](../workflows/embeddings_card_operations.md)
