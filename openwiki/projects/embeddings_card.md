---
type: concept
title: Embeddings Card Project
description: The EMBEDDINGS_CARD five-file project behind the Embeddings Home and CLI, with its documents and status as recorded in its tracker.
tags: [embeddings, project, tracker]
---

# Embeddings Card Project

The project lives in [docs/projects/in-progress/EMBEDDINGS_CARD/](../../docs/projects/in-progress/EMBEDDINGS_CARD/) with five files: [AUDIT](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_AUDIT.md), [PRD](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PRD.md), [ARCHITECTURE](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_ARCHITECTURE.md), [DEVELOPMENT_PLAN](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_DEVELOPMENT_PLAN.md) and [PROJECT_TRACKER](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md). Its Kanban state is In Progress.

The outcome in code is the native Home panel `tr-embeddings-home` ([concept](../concepts/embeddings_card.md)) and the CLI described in [operations](../workflows/embeddings_card_operations.md). The earlier `<tr-embeddings-card>` iframe design and its coverage JSON shape (`percentage`, `totalNodes`, `locality: 'on-device'`) are not in the code; the real fields are listed in the operations page.

## Recorded history since the last wiki generation

Taken from the tracker's log and `git log`:

- `065c154`: provider status aligned by removing the `disabled` state; the quick start [docs/QUICKSTART.md](../../docs/QUICKSTART.md) and its capture were added. Its recorded baseline: 15/18 tests on the owner checkout, 18/18 in an isolated replay with SSSS linked.
- `9f2037b`, `0c81f00`: Home kept inside a 360px viewport; release 0.2.4 with SSSS 0.14.6.
- `b50506c`: repository quality gates recorded in `.agent/skills/code-quality/config.json`.
- `5b92cf8`, `f00ae0c`: SSSS engine pinned to 0.14.8; release `0.2.5`.
- `7a9a07d`, `3023663`: development dependency `total-recall-brain` 3.52.20; shipped skill aligned at `0.2.5`. The tracker records a full Code Quality run passing 33 tests, and `0.2.5` verified on npm and on the Mac mini, cloud and MacBook nodes.
