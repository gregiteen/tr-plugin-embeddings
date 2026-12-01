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

## Native Home and SSSS UI chunks (2026-11-08, audit H-001–H-006)

- **FR-H1 Native Home.** A non-card panel element is the manifest's `ui.home` (a string id). On open it reads `status --json` and `models --json` through `this.host.run` and renders the parsed result. With no host, or when a read fails, it shows an explicit unavailable state with the error and never substitutes values.
- **FR-H2 Provider vs credentials.** Provider state (provider, endpoint, locality, selected model, width, attempts, reason) appears in its own section. Credential handling is shown separately: hosted fallback keys are held by the Auth owner, and this plugin neither reads nor displays them. The section shows the reported `hosted_fallback` value as-is.
- **FR-H3 Coverage.** Usable vectors as a percentage and as `embedded / vault_nodes`. Stale, wrong-width, missing and orphaned counts plus parse errors are shown with the index state and reason. A non-`ok` state is shown by name, never as 0%.
- **FR-H4 Models.** Every model on the endpoint, with width, embedding capability, vault compatibility, upstream flag and the selected marker.
- **FR-H5 Operator actions.** Only the operator triggers these: refresh, benchmark (sample count 1–20) and pull (an explicitly typed model name). Each shows its real JSON result or failure reason. Nothing runs a mutation on load.
- **FR-H6 Portable blocks.** One `ui/chunks/<operation>.md` per declared operation, in the exact `ui-chunk:chunk` format. The `data` paths are verified CLI output paths (at most 24). The raw HTML body is scriptless and formless, contains no fake bindings, and names `home` as its panel.
- **FR-H7 Design and package.** A root `DESIGN.md` with YAML frontmatter tokens is the manifest's `ui.design_tokens`. CSS is bound to those token names, and recipes are marked with `data-design-component`. The package ships `DESIGN.md` and `ui/`.
- **FR-H8 Auth declaration.** `auth: {"plugin":"auth","methods":["passkey","google-oauth2"],"session_verification":true}`.
- **FR-H9 Legacy card.** The card stays registered. It stops fabricating values (H-005): model, locality and width come from `status`, and the benchmark from `ms_per_embedding`.

## Runtime acceptance before card sign-off

- **EMB-B1:** Report the selected provider and verified locality from the same authority core uses. A configured remote endpoint, unusable auth or an unknown fallback must remain distinguishable.
- **EMB-B2:** Coverage reconciles the active vault and only compatible, current vectors. Test stale, dimension-mismatched, missing and unreadable index cases. Rebuild through the owning Total Recall command and preserve the existing database.
- **EMB-B3:** Pulls target an explicitly selected local or approved endpoint and fail with a useful exit. Benchmark reports real valid-vector results for a bounded input and sample count, and identifies the measured backend.

## EMB-RETIRE · Legacy card retirement

Ship the existing authenticated Embeddings Home, root design, and five operation blocks as the package interface.

## DOCS-QS-01 — Quick-start acceptance

Link the owner explanation to a repeatable first workflow and a useful next workflow. Describe prerequisites, output, and the boundary between local reads, writes, and provider use. The evidence must say which behavior was actually exercised. See [Quick start and screenshot](../../../QUICKSTART.md#local-verification).
