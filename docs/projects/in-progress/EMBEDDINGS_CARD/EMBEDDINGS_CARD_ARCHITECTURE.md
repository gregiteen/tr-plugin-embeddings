# EMBEDDINGS_CARD — Architecture

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: `EMBEDDINGS_CARD_AUDIT.md` (Complete, `b638cb2ff51e0e7598f3bbda8e24fde1fde54bf8`)

---

## 1. System Overview
The Embeddings Card (`<tr-embeddings-card>`) runs inside an isolated iframe sandbox managed by Total Recall. It communicates with the host system via `host.run()`, loading structured vector coverage, local model inventory, and benchmark figures directly from CLI operations.

```
┌─────────────────────────────────────────────────────────────┐
│ Total Recall Host (PluginPanel iframe sandbox)              │
│                                                             │
│  <tr-embeddings-card> Custom Element                        │
│  ┌─────────────────────────┐  ┌──────────────────────────┐  │
│  │ Semantic Coverage Gauge │  │ Local Model Roster       │  │
│  │ (Circular SVG Arc Meter)│  │ (Dimensions, On-Device)  │  │
│  └────────────┬────────────┘  └─────────────┬────────────┘  │
│               │                             │               │
│  ┌────────────┴────────────┐  ┌─────────────┴────────────┐  │
│  │ Benchmark Latency Meter │  │ Invariant Shield Badge   │  │
│  │ (Per-Embedding Timing)  │  │ (Strict On-Device Rules) │  │
│  └────────────┬────────────┘  └─────────────┬────────────┘  │
└───────────────┼─────────────────────────────┼───────────────┘
                │ host.run('coverage', ['--json'])
                ▼
┌─────────────────────────────────────────────────────────────┐
│ Total Recall Vector Engine                                  │
│  - SQLite vector tables (embeddings.db)                     │
│  - Local on-device runner (nomic-embed-text)                │
└─────────────────────────────────────────────────────────────┘
```

## 2. Component Structure
The Web Component uses open Shadow DOM:
1. **Brand Header:** Bespoke typographic badge (`[VECTOR//SPACE]`), strict locality badge, and active model tag.
2. **Coverage Arc Gauge:** Responsive SVG gauge rendering percentage of memory vault nodes indexed in vector space.
3. **Model Weight Deck:** Grid of available local models displaying name, context length, vector dimension, and download status.
4. **Latency & Benchmark Meter:** Live milliseconds counter measuring on-device vector projection speed.

## 3. Data Flow & Contract Parsing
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

## 4. Design System Tokens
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

## Native Home and portable blocks (2026-11-08)

Supersedes §3's `VectorCoverage` interface (audit H-006). The real shapes are listed in the audit's "Verified operation output paths".

| Piece | Path | Contract |
| --- | --- | --- |
| Home panel | `ui/home.js`, element `tr-embeddings-home`, `ui.elements[].id = "home"`, `kind: "panel"` | `ui.home: "home"`. Reads `status`/`models` with `['--json']` on connect. Refresh, benchmark (`--count n`) and pull (`<model>`) run only on a click. Results are parsed from an object or a JSON string. A throw or unparseable result becomes an explicit unavailable or failed state carrying the message. |
| Legacy card | `ui/card.js`, `tr-embeddings-card` | Unchanged registration. It reads `status` (locality, model, width, coverage) and the benchmark's `ms_per_embedding`. It renders a dash for anything not reported. |
| Blocks | `ui/chunks/{status,models,coverage,benchmark,pull}.md` | Frontmatter: `type: ui-chunk:chunk`, `plugin: embeddings`, `id` = stem, `title`, `description`, `timestamp: '2026-11-08T08:12:00Z'`, `intents[]`, `surfaces: [page]`, `operations: [<manifest name>]`, `data: ['<op>:/<json pointer>']` (≤24), `panel: home`. The body is raw HTML: explanatory and structural only, with no script, form, input or binding attributes. |
| Tokens | `DESIGN.md` (root) | YAML frontmatter in google/design.md shape: `colors`, `typography`, `rounded`, `spacing`, `components`. CSS reads `var(--<group>-<name>, <literal>)`, for example `--colors-primary`. The literal is the token value, so a host that injects no variables still renders on-brand. Recipes are marked `data-design-component="<components key>"`. |
| Auth | `plugin.json` `auth` | `{"plugin":"auth","methods":["passkey","google-oauth2"],"session_verification":true}`. The plugin holds no credentials. |

Assumption to verify (no web or CLI access this session): the host injects token variables as `--<group>-<name>`. If its naming differs, only the variable names change; the literal fallbacks already render correctly.

## CLI and index boundary

The provider adapter reports endpoint identity, locality, authenticated availability, capabilities and measured vector dimensions. The Total Recall index owner reports compatible nodes and stale or unreadable rows for the selected brain. The plugin combines those responses for CLI and card, while the vault remains the source of record. The pull operation owns its resource scope and timeout. Keep benchmark inputs separate from vault data.

### Decision 2026-11-05: mirror core rules, do not import core at runtime

Core's `ollama-embeddings.mjs` and `vault.mjs` import `logger.mjs`, which imports `config.mjs` and loads the auth owner. The plugin child must not unlock credentials to answer a read-only status, so the plugin mirrors these core rules, citing `total-recall-brain@3.42.1`:

- **Endpoint** (`ollama-embeddings.mjs` `resolveOllamaEndpoint`): `TR_OLLAMA_URL`, then `OLLAMA_HOST`, then loopback. The first endpoint whose `/api/tags` returns a `models` array wins.
- **Model** (`selectEmbeddingModel`): only a declared `embedding` capability counts, with no name hint. The family-scoped `<family>.embedding_length` must equal 768. `TR_OLLAMA_EMBED_MODEL` is preferred when viable; otherwise the smallest viable model wins.
- **Locality**: a loopback endpoint is `local`. Any other host is `remote`, meaning text leaves this host. With no viable model, core falls through to hosted providers whose keys come from the auth owner (`config.mjs:131-143`). The plugin reports that as `hosted_fallback: "unknown"` and never infers it from ambient variable names. Status always probes the normal configured and loopback candidates.
- **Coverage** (`vault.mjs` `loadNodes`, `embeddings.mjs` `nodeToEmbedText`/`buildEmbeddingsIndex`): the denominator is `type: memory|plugin_record` nodes, parsed with the same SSSS frontmatter parser and skipping dot directories and `proposals/`. A row is compatible only when its slug is active, its vector is 768 finite numbers, and its `content_sha256` equals sha256 of the core embed text. Every other row is counted as stale, mismatched or orphaned, and active nodes without a row are missing. The database is opened read-only through `node:sqlite`.
- **Benchmark/pull**: the documented `/api/embed` and `/api/pull` run against the resolved endpoint and are reported by name. Pull requires an explicit model and declares `timeout_ms` so the host runner (30 s default) does not kill it. The benchmark validates each vector's width. Core's own build still posts to the legacy `/api/embeddings`, a core gap recorded in the tracker.

## EMB-RETIRE · Legacy card retirement

The existing native Home owns the UI and loads the root design. Auth verifies the dashboard session. Remove both legacy card registrations and their unused files.

## DOCS-QS-01 — Workflow evidence boundary

The owner README links to authored documentation under `docs/`. The quick start describes local execution separately from configured runtime behavior. The owner fixture supplies a disposable index and a loopback Ollama protocol endpoint. Live model performance and installed endpoint readiness were outside this check. The capture is stored once and linked from the [Quick start and screenshot](../../../QUICKSTART.md#local-verification).
