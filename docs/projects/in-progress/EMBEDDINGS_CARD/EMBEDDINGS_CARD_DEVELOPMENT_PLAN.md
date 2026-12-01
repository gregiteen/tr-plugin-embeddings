# EMBEDDINGS_CARD — Development Plan

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: `EMBEDDINGS_CARD_AUDIT.md` (Complete, `b638cb2ff51e0e7598f3bbda8e24fde1fde54bf8`)

---

## 1. Plan Overview
This plan implements the complete architectural overhaul of `tr-embeddings-card`, resolving findings A-001 through A-004 across four phases.

## 2. Phased Execution

### CLI and index prerequisites (EMB-B1–B3)

1. Align status with actual provider selection, locality and shared auth. Verify missing and remote cases with disposable configuration.
2. Compare compatible coverage with the core index on a disposable brain containing missing, mismatched and stale vectors. Verify recovery through the supported index command.
3. Exercise one actual local embedding and benchmark, explicit pull target and configured timeouts. Verify JSON exits and package/install behavior before accepting the gauge and controls.

For EMB-B1 and EMB-B3, verify a loopback server advertising an upstream model, a redirect from loopback and an unreachable configured pull target. The CLI must report upstream inference as remote and fail before sending benchmark input or downloading to another target. Use the existing local provider for one non-mutating benchmark. A real pull remains a separate write acceptance step.

### Native Home and SSSS UI chunks (H-001–H-006)

1. Author root `DESIGN.md` with frontmatter tokens and replace `ui/DESIGN.md` with a pointer to it. Set `ui.design_tokens: "DESIGN.md"` and add `DESIGN.md` to package `files`.
2. Write `ui/home.js` (`tr-embeddings-home`) by hand. Register it as `ui.elements` `home` (`kind: panel`) and set `ui.home: "home"`.
3. Write `ui/chunks/{status,models,coverage,benchmark,pull}.md` by hand, one file at a time, using only verified output paths.
4. Declare `auth` in `plugin.json`.
5. Remove the card's fabricated values (H-005), keeping its registration and test-asserted structure.
6. Add `test/ui-home-chunks.test.mjs`, covering the chunk format, operation and data-path validity, scriptless bodies, and the Home and manifest wiring.
7. Gates for the parent on the Mac mini: `npm test`, the record validator with `--manifest --scaffold`, `npm pack --dry-run --ignore-scripts`, and a host render of the Home at 360, 768 and 1280 px.

### Phase 1: Design Documentation & Tokenization (Audit Fixes A-003, A-004)
- Author `ui/DESIGN.md` establishing domain tokens, brand palette, and layout principles.
- Declare the `--face-*` custom property block in `ui/card.js`, eliminating 14 raw hex literals.
- Bind dashboard custom properties (`--text-primary`, `--border`, `--card-accent`, `--tone-ok`, `--tone-danger`, `--tone-warn`).
- Implement `prefers-reduced-motion` media queries and 44px minimum touch targets.

### Phase 2: Bespoke Coverage Arc Gauge (Audit Fix A-001)
- Strip `.telemetry-row` 3-metric strip completely.
- Build the bespoke circular SVG arc gauge rendering live vault embedding coverage.
- Render fail-closed `—` characters when coverage figures are uncomputed.

### Phase 3: Model Weight Deck & Benchmark Meter (Audit Fix A-002)
- Eradicate `<pre id="card-out">` and terminal output text sinks.
- Build the structured Model Weight Deck displaying on-device models and vector dimensions.
- Implement live benchmark latency meter measuring calculation duration.

### Phase 4: Final Testing & Validation
- Add unit test suite verifying custom element definition, template elimination, and gauge rendering.
- Run `npm test` verifying all 11+ unit tests pass.
- Run `record.mjs` verifying zero errors and zero card warnings.
- Update Project Tracker Action Log with verification evidence.

## EMB-RETIRE · Legacy card retirement

Remove the legacy registrations, unused card and pointer, and card-specific tests. Run the owner test suite, candidate manifest and Home recorder, and offline package listing.

## DOCS-QS-01 — Quick-start verification plan

1. Read the manifest, command help, and owner implementation.
2. Run the selected local CLI or isolated fixture and record its output and exit status.
3. Link the quick start and one shared capture, then verify all added relative links and whitespace. The [Quick start and screenshot](../../../QUICKSTART.md#local-verification) carries the outcome.
