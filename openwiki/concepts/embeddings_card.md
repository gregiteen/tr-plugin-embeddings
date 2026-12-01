---
type: "Reference"
title: "Embeddings Card Concept and Ownership Boundaries"
openwiki_generated: true
verified:
  - by: openwiki/0.7.3
    at: 2026-11-15T12:21:37.679Z
sources:
  - id: openwiki-source-6e6e0516c7e2cc93dd718b69
    resource: repo://cli.mjs
  - id: openwiki-source-ca9eabc24825e6ff0edc2967
    resource: repo://DESIGN.md
  - id: openwiki-source-18253ad4a8236cc6651d86dd
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md
  - id: openwiki-source-ae8bd5bd3e46f7178b5af6d1
    resource: repo://docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md
  - id: openwiki-source-4fac6d67bc4ae44403aedb90
    resource: repo://plugin.json
generated: { by: "openwiki/0.7.3", at: "2026-11-15T12:21:37.679Z" }
---


# Embeddings Card Concept and Ownership Boundaries

The Embeddings plugin (`embeddings`) answers four questions about the vectors behind Total Recall search: which provider serves vectors and whether text stays on this host, how much of the vault has a vector core can still use, which models the endpoint offers, and how fast the selected model embeds. The vocabulary below is the plugin's domain model — the named states, widths and ownership boundaries that every surface (`cli.mjs` and `ui/home.js`) must agree on. These concepts, not the source tree, organize the wiki because they are the contracts that survive refactors: a reader who knows what "usable", "wrong width" or "unknown locality" mean can operate or change the plugin without first reading its files.

## The 768-dimension vault width

`VAULT_DIMS = 768` in [cli.mjs](../../cli.mjs) is the width of core's `vss0` storage table (core's `EMBEDDING_DIMS`), not a tunable preference of this plugin. It is the single most load-bearing constant in the domain:

- A model is **compatible** only if it declares the `embedding` capability *and* its family-scoped embedding length equals 768. `embeddingWidth()` deliberately reads only `${family}.embedding_length` from `model_info`, because generative models publish other towers' widths too; `canEmbed()` reads `capabilities` rather than guessing from the model name.
- A stored row is **valid** only if `embedding_json` parses to an array of finite numbers with `length === VAULT_DIMS` (`validVector()`).
- The benchmark validates every returned vector against the same width and fails the run if it differs.
- A model at any other width is reported as incompatible and is never selected, pulled as a usable target, or benchmarked.

Because the width is a storage constraint, changing it is a cross-repository change (core index rebuild plus a new plugin constant), never a local edit.

## Coverage: usable versus the three named unusable classes

`coverage(brainDir)` classifies every row of `memory-derived/embeddings.db` against the currently active vault. The vault read uses the same rules as core's `vault.mjs`: `walkMd()` descends every directory except dot-directories and `proposals/`, and only nodes with frontmatter `type: memory` or `type: plugin_record` count. The row is current only when `content_sha256` matches the SHA-256 of `nodeToEmbedText(node)` — the title, category, tags, description, commands and the first 2000 characters of body, in that order.

| Classification | Count key | Condition |
| --- | --- | --- |
| Usable | `embedded` | Row's slug exists in the vault, vector width is valid, and `content_sha256` matches the current content hash |
| Stale | `stale` | Slug exists and width is valid, but the content hash no longer matches |
| Wrong width | `mismatched` | Slug exists but `embedding_json` is unparseable or not 768 finite numbers |
| Missing | `missing` | Vault node with no index row (`vault_nodes - indexed`) |
| Orphaned | `orphaned` | Index row whose slug is not a node in the active vault |

`percent` is `Math.round(embedded / vault_nodes * 100)`, or `null` when the vault has no nodes. Only usable rows feed core search; the other classes are named so an operator knows whether to rebuild (stale, wrong width, missing) or whether the row belongs to a vault that has moved (orphaned). The rebuild itself is owned by `total-recall compile`; this plugin opens `embeddings.db` read-only and never mutates it.

## Non-`ok` index states are named, never 0%

Coverage has a state, and a non-`ok` state is reported by name with a reason — it must never be flattened into a 0% gauge:

```mermaid
stateDiagram-v2
    [*] --> ok: rows classified
    [*] --> no-index: embeddings.db absent
    [*] --> unreadable: vault or db cannot be read
    no-index --> ok: run total-recall compile
    unreadable --> ok: fix permissions or repair the file
```

- `no-index` — no `memory-derived/embeddings.db`; the report sets `missing = vault_nodes` and the reason names `total-recall compile`.
- `unreadable` — the vault walk or the SQLite read threw; the reason carries the error message.
- `unknown` — the initial value before classification runs.
- `ok` — every row was classified.

`printCoverage()` renders `coverage: <state> — <reason>` for non-`ok` states and only prints the usable percentage when `state === 'ok'`. The CLI exits non-zero for `unreadable`, but treats `no-index` as a success-like answer because "the index has not been built yet" is a legitimate operational state, not an error.

## Provider and locality states

The provider report answers "would core use Ollama here, and would vault text leave this host?". `endpointLocality(url)` maps the *hostname* to a verdict: `localhost`, `::1`, or anything matching `^127\.` is `local`; any other parseable host is `remote`; a URL that will not parse is `unknown`. `providerReport()` returns exactly one of these locality values:

| Locality | Meaning |
| --- | --- |
| `local` | A reachable Ollama endpoint is on loopback and the selected model is not advertised as upstream |
| `remote` | The endpoint is non-loopback, **or** the loopback service reports `remote_host`/`remote_model` for the selected model |
| `unknown` | No endpoint answered, or no compatible model exists, so core would attempt the hosted fallback whose keys the Auth owner resolves |
| `disabled` | `TR_EMBEDDINGS_DISABLED=1`; provider `disabled`, hosted fallback `not-used` |

`status` exposes a boolean `local` that is true **only** when `locality === 'local'`. The privacy invariant follows directly: text is guaranteed to stay on this machine only for `local`; `remote` sends it over the network, and `unknown` means vault text may leave the host because the fallback path is out of this plugin's hands. The "on-device" badge in the UI may therefore be shown only for `local`, and the benchmark refuses to run unless provider is `ollama` and locality is `local`.

Endpoint resolution is also stateful: `candidateUrls()` tries `TR_OLLAMA_URL` and `OLLAMA_HOST` (normalized by `normalizeBaseUrl()`), then loopback `http://127.0.0.1:11434`, and `resolveEndpoint()` records every attempt with its reachability. An explicit `TR_OLLAMA_EMBED_MODEL` pin wins when it is compatible; otherwise `chooseModel()` picks the smallest compatible model by size. `pull` is deliberately narrower: it targets only the first *configured* loopback origin and reports an unreachable target rather than silently trying another.

## Hosted fallback and the Auth boundary

When no Ollama endpoint answers or no model declares embedding at 768 dims, the report names `provider: 'hosted-fallback'` and `hosted_fallback: 'unknown'`. The plugin does **not** probe for API keys or infer availability from environment variable names, because hosted fallback credentials belong to the `auth` plugin (declared in [plugin.json](../../plugin.json) and the reuse of `total-recall auth secret`). Provider state is therefore always kept separate from credentials; the card can say "the fallback is unresolved by the auth owner" but never displays or handles a key.

## Mirror core's rules, do not import core

`cli.mjs` mirrors the selection and coverage rules of core (`src/core/ollama-embeddings.mjs`, `vault.mjs`, `embeddings.mjs`) instead of importing them. This is a deliberate design constraint: core's modules import `logger.mjs`, which imports `config.mjs`, which loads the auth owner — so importing core to answer a read-only status would unlock credentials. A future change must not "simplify" the plugin by importing core, and any core rule change (width, content hash input, walk rules, model choice) must be mirrored here as well as in `src/core`. Discussion of that decision lives in [Embeddings Card Architecture](../architecture/embeddings_card.md).

## Why these concepts organize the wiki

The page set follows ownership, not directories: the card's UI structure is an architecture concern ([Embeddings Card Architecture](../architecture/embeddings_card.md)), the operator sequences are workflows ([Embeddings Card Operations](../workflows/embeddings_card_operations.md)), and the vocabulary above — width, coverage classes, states, locality, credential ownership — is the shared contract both depend on. When a rule changes in `cli.mjs`, it is this page that tells a reader which other surfaces must change with it.

## Related Pages

- [Embeddings Card Architecture](../architecture/embeddings_card.md)
- [Embeddings Card Operations](../workflows/embeddings_card_operations.md)
- [Embeddings Card Project](../projects/embeddings_card.md)
- [OpenWiki Quickstart](../quickstart.md)
