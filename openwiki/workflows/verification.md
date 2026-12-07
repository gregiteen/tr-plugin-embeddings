---
title: Embeddings Repository Verification
description: Run the configured compliance and test gates and identify what the fixtures cover.
type: guide
tags: [embeddings, verification, testing, code-quality]
---

# Embeddings Repository Verification

The repository configures a JavaScript toolchain with a global gate lock and a 45-minute stale-lock threshold. The `fast` gate runs `total-recall code-quality plugin-check`. The `full` tier also runs `npm run test`, which invokes `node --test test/*.test.mjs`. [Code Quality configuration](../../.agent/skills/code-quality/config.json), [Package scripts](../../package.json)

```sh
total-recall code-quality run --tier full --json
```

- [CLI tests](../../test/cli.test.mjs) and [provider and coverage fixtures](../../test/provider-coverage.test.mjs) use loopback endpoints and disposable vaults to check discovery, upstream locality, stale and invalid vectors, benchmark validation, and pull behavior. The pull fixtures check that an unavailable configured target ends the operation and that redirects are refused.
- [Manifest tests](../../test/manifest.test.mjs) check the plugin's identity and referenced files. [Home and chunk tests](../../test/ui-home-chunks.test.mjs) check the panel declaration, token front matter, chunk data paths, and the Home's operation calls.
- The [owner quick-start capture](../../docs/QUICKSTART.md#local-verification) records an earlier focused run using a disposable index and an Ollama-protocol fixture with SSSS 0.14.5. The [project tracker](../../docs/projects/in-progress/EMBEDDINGS_CARD/EMBEDDINGS_CARD_PROJECT_TRACKER.md) records later standalone 0.2.5 release verification and tracks staged core installation separately.

The repository's `.openwikiignore` lists generated instruction files, copied skills, and lockfiles to exclude from wiki refresh input. Git ignores the local wiki refresh receipts and checkpoint under `openwiki/`. [OpenWiki exclusions](../../.openwikiignore), [Git ignore rules](../../.gitignore)
