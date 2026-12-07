---
title: Embeddings Home Project
description: Find the project audit, requirements, architecture, development plan, and recorded verification.
type: reference
tags: [embeddings, project, verification]
---

# Embeddings Home Project

`EMBEDDINGS_CARD` is the in-progress project for the Embeddings Home and CLI. The native Home has replaced the former card, and the five operation blocks reference the Home panel. [Plugin manifest](../../plugin.json), [Home and chunk tests](../../test/ui-home-chunks.test.mjs), [Project tracker](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md)

The tracker records a December 4, 2026 UTC verification of the standalone `0.2.5` release and matching skill on the Mac mini, cloud, and MacBook. Staged verification of the refreshed core bundle is a separate acceptance item. The [owner quick start and capture](../../docs/QUICKSTART.md#local-verification) document a disposable vault and loopback fixture run. [Project tracker](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md)

## OpenWiki refresh

Reviewed the changes from `2ce25e0` through `fbb9e28` and reconciled the wiki with the native Home, provider reporting, CLI operations, and shipped skill. Retained the former Agent Runtime page as a pointer to the current architecture. [Architecture](../architecture/embeddings_card.md), [Agent Runtime](../architecture/agent-runtime.md), [Operations](../workflows/embeddings_card_operations.md), [Skill and package](../skills/embeddings.md)

`total-recall code-quality plugin-check` passed, and `npm run test` passed all 33 tests. The installed CLI returned coverage and provider status, and a one-sample benchmark returned a 768-dimensional vector. `total-recall openwiki lint --json` reported zero broken links and zero orphaned pages, and the link graph confirmed that all 14 pages are reachable from the wiki index. [Repository verification](../workflows/verification.md)

## Project documents

- [Audit findings](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_AUDIT.md)
- [Product requirements](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md)
- [Architecture](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md)
- [Development plan](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md)
- [Project tracker](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md)
