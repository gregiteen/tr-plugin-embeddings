# EMBEDDINGS_CARD — PRD

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: `EMBEDDINGS_CARD_AUDIT.md` (Complete, `b638cb2ff51e0e7598f3bbda8e24fde1fde54bf8`)

---

## 1. Product Objective
Rebuild `tr-embeddings-card` into a purpose-built Vector Engine console. Eliminate template artifacts including `.telemetry-row` 3-metric strips, terminal readout boxes (`#card-out`), missing design documentation, and unreferenced dashboard tokens identified in Audit findings A-001 through A-004.

## 2. Target Operator Experience
The developer or autonomous agent operator needs an interactive console for on-device vector health:
- What percentage of the Total Recall memory vault has computed embeddings?
- Which embedding model is active and running locally on-device?
- What are the vector dimensions and per-chunk latency metrics?
- Are vectors strictly preserved on-device without outbound leakage?

## 3. Functional Requirements
### FR-1: Visual Semantic Coverage Arc Gauge
- Replace generic metric boxes with an SVG circular progress meter displaying vault coverage percentage.
- Render embedded chunk counts vs total memory vault facts.

### FR-2: Model Roster & Weight Status
- Query local models via `host.run('models', ['--json'])`.
- Display on-device status, vector dimensions (e.g. 768d), and model architecture (`nomic-embed-text`, `bge-small`, etc.).

### FR-3: Benchmark Latency Dial
- Query live latency via `host.run('benchmark', ['--json'])`.
- Display per-vector calculation time in milliseconds and throughput rating.

### FR-4: Structured Vector Inspector
- Replace raw `<pre id="card-out">` terminal dumps with a structured Vector Inspector.
- Display database path (`embeddings.db`), vector engine status, and strict on-device invariant badge.

## 4. Design & Compliance Constraints
- **Zero Templates:** Every control is custom-crafted specifically for vector pipeline monitoring.
- **Tokens Only:** Author `ui/DESIGN.md` declaring the `--face-*` custom property block, binding `--text-primary` and `--border`.
- **Ergonomics & Motion:** Minimum 44px touch targets on interactive buttons and complete `prefers-reduced-motion` compliance.
- **Copy Integrity:** Ensure zero sentences end with prepositions across all copy.

## Runtime acceptance before card sign-off

- **EMB-B1:** Report the selected provider and verified locality from the same authority core uses. A configured remote endpoint, unusable auth or an unknown fallback must remain distinguishable.
- **EMB-B2:** Coverage reconciles the active vault and only compatible, current vectors. Test stale, dimension-mismatched, missing and unreadable index cases. Rebuild through the owning Total Recall command and preserve the existing database.
- **EMB-B3:** Pulls target an explicitly selected local or approved endpoint and fail with a useful exit. Benchmark reports real valid-vector results for a bounded input and sample count, and identifies the measured backend.
