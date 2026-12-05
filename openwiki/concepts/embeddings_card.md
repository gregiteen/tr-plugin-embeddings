---
type: concept
title: Embeddings Card
description: The native Embeddings Home panel, tr-embeddings-home, what each section reports and the invariants it keeps.
tags: [embeddings, ui, home, web-component]
---

# Embeddings Card

The plugin's page is the custom element `tr-embeddings-home`, defined in [ui/home.js](../../ui/home.js) and declared in [plugin.json](../../plugin.json) as the `home` panel (`ui.home: "home"`, design tokens in [DESIGN.md](../../DESIGN.md)). Earlier documentation called it `<tr-embeddings-card>`; no element by that name exists in the code. The project that built it is still named EMBEDDINGS_CARD ([project page](../projects/embeddings_card.md)).

## Sections

Provider, Vault coverage, Models on the endpoint, Credentials, Benchmark and Pull a model ([ui/home.js:263-300](../../ui/home.js)).

- **Provider**: a locality chip (`Local`, `Remote` or `Unknown`), provider, endpoint, selected model, vector width, the reason text and every endpoint attempt.
- **Vault coverage**: the usable percentage and counts for Usable, Stale, Wrong width, Missing and Orphaned rows, plus indexing model, row count, index size, unparseable files and brain path. Non-`ok` index states are shown with their reason. See [Coverage classification](coverage_classification.md).
- **Models**: each row shows width, `embeds`/`no embedding`, `vault-compatible`/`not usable` and an `upstream` tag; the selected model is marked.
- **Credentials**: shows `hosted_fallback` and states that the Auth owner holds provider keys.
- **Benchmark**: a Samples input (1 to 20, default 10) and a Run button.
- **Pull**: a model-name input and a Pull button. It reloads status and models after success.

## Invariants

- `status` and `models` are read on open and on Refresh; benchmark and pull run only on a click ([ui/home.js:72-121](../../ui/home.js)).
- Values the operations do not report render as `—`; failures and `ok: false` bodies are shown as failures, not as zero.
- The locality chip has three states. The `disabled` state was removed from the code and from [ui/chunks/status.md](../../ui/chunks/status.md) in commit `065c154`. [DESIGN.md](../../DESIGN.md) still lists "unknown or disabled" under `locality-chip`.
- Inputs and buttons have a 44px minimum height; `prefers-reduced-motion` shortens transitions; the grid uses `minmax(min(300px, 100%), 1fr)` so the page fits a 360px viewport (commit `9f2037b`).
- The panel uses the `host.run` bridge and tolerates parsed JSON, a raw string or a `{stdout}` envelope ([ui/home.js:33-39](../../ui/home.js)).

Agent-facing descriptions of each operation live in [ui/chunks/](../../ui/chunks/) (`status`, `coverage`, `models`, `benchmark`, `pull`). Related: [architecture](../architecture/embeddings_card.md), [operations](../workflows/embeddings_card_operations.md).
