---
type: project
title: Embeddings Card Project
description: Documentation of the architecture, development, and tracking for the Total Recall plugin's vector embeddings monitoring card.
tags: [vector, embeddings, monitoring, web-component]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-10T02:31:45.228Z
sources:
  - id: openwiki-source-18253ad4a8236cc6651d86dd
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md
  - id: openwiki-source-ae8bd5bd3e46f7178b5af6d1
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md
  - id: openwiki-source-9c2a54ed85a1060c95b6cccd
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md
generated: { by: "openwiki/0.7.3", at: "2026-11-04T21:00:46.217Z" }
---

# Embeddings Card Project

## Overview
The Embeddings Card (`<tr-embeddings-card>`) is a web component designed to monitor Total Recall's semantic indexing capabilities. It replaces legacy template-based metrics with a purpose-built vector analysis console, focusing on:
- Semantic coverage percentage visualization
- On-device model roster and status
- Vector dimension analysis
- Per-chunk latency metrics

## Architecture

### System Components
The card operates within an isolated iframe sandbox, communicating with the Total Recall host system via `host.run()`:

```mermaid
flowchart TD
    A[Total Recall Host] -->|host.run()| B[tr-embeddings-card]
    B -->|coverage --json| C[Vector Engine]
    B -->|models --json| D[Local Models]
    B -->|benchmark --json| E[Timing Stats]
    C --> F[SQLite Database]
    D --> G[Model Weights]
```

### Data Contracts
The card consumes JSON structured as:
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

### Design Principles
- **No templates**: All UI elements are custom-built for vector monitoring
- **Tokenized styling**: Uses CSS custom properties exclusively
- **Strict locality**: Never transmits embeddings off-device
- **Accessibility**: 44px minimum touch targets, reduced motion support

## Development Phases

### Phase 1: Design Documentation
- Created `ui/DESIGN.md` with design tokens
- Replaced raw hex codes with CSS variables
- Implemented accessibility requirements

### Phase 2: Coverage Gauge
- Implemented SVG circular progress meter
- Added fail-closed state rendering
- Removed legacy 3-metric strip

### Phase 3: Model Deck
- Built structured model inventory display
- Added latency benchmark meter
- Removed terminal output text sinks

### Phase 4: Validation
- Implemented unit test suite
- Verified record validator passes
- Updated project tracker

## Key Decisions

1. **Core rules mirroring**: The plugin mirrors core embedding rules without importing core at runtime to:
   - Maintain credential isolation
   - Preserve strict local-only enforcement
   - Match provider selection behavior

2. **Coverage validation**: The card reconciles compatible vectors with vault contents to:
   - Identify stale/mismatched rows
   - Track missing embeddings
   - Separate orphaned vectors

3. **Benchmark integrity**: All measurements:
   - Validate vector dimensions
   - Use neutral input text
   - Operate within time bounds

## Project Status
Current phase: **Live Visual Inspection & Release Gate**

### Verification Milestones
- ✔️ CLI behavior validated (EMB-B1-B3)
- ✔️ Design tokens implemented (A-003)
- ✔️ Accessibility requirements met (A-004)
- ✔️ Template artifacts removed (A-001)
- ✔️ Terminal elements replaced (A-002)

### Pending Tasks
- Final visual inspection across viewports
- Bundle verification in staged install
- Operator authorization for publication

## Related Resources
<!-- openwiki: broken internal link [../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_AUDIT.md] file "../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_AUDIT.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- [Audit Findings](../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_AUDIT.md)
<!-- openwiki: broken internal link [../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md] file "../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- [Architecture Details](../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md)
<!-- openwiki: broken internal link [../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md] file "../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- [Development Plan](../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md)
<!-- openwiki: broken internal link [../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md] file "../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- [Product Requirements](../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md)
<!-- openwiki: broken internal link [../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md] file "../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- [Project Tracker](../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md)
