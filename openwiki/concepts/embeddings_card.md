---
title: Embeddings Home
description: Read provider locality, the model roster, and vault coverage in the native Embeddings panel.
type: concept
tags: [embeddings, coverage, locality, operator-console]
---

# Embeddings Home

The Provider section shows the endpoint attempts, selected model, and vector width. **Models on the endpoint** marks the selected model and shows each model's reported width, declared embedding capability, vault compatibility, and any upstream flag. [Home component](../../ui/home.js), [Status chunk](../../ui/chunks/status.md), [Models chunk](../../ui/chunks/models.md)

| Provider | Locality | Meaning |
| --- | --- | --- |
| `ollama` | `local` | The selected model has no upstream markers and the endpoint is loopback. |
| `ollama` | `remote` | The endpoint is non-loopback or the selected model advertises upstream inference. |
| `hosted-fallback` | `unknown` | No endpoint answered as Ollama or the first responding endpoint had no eligible model. Total Recall may try hosted inference. |

For Ollama, status reports `hosted_fallback: "not-used"`. On the hosted fallback path, it reports `hosted_fallback: "unknown"` with `null` for `selected_model` and `embedding_dims`. The Credentials section names Auth as the credential owner and displays the fallback field. The plugin removed the former `disabled` state. It now probes the normal candidates even with `TR_EMBEDDINGS_DISABLED=1`, and the Home has local, remote, and unknown verdicts. [CLI provider report](../../cli.mjs#L165), [CLI status output](../../cli.mjs#L331), [Home locality verdicts](../../ui/home.js#L41)

Vault coverage counts current, correct-width vectors for active vault nodes. The Home shows stale, mismatched (labeled **Wrong width**), missing, and orphaned counts for a readable index. It shows an explicit state and reason for an absent or unreadable index and uses a dash for unavailable figures. [Home component](../../ui/home.js), [Coverage chunk](../../ui/chunks/coverage.md)

- [Embeddings Home architecture](../architecture/embeddings_card.md)
- [Embeddings operations](../workflows/embeddings_card_operations.md)
