---
title: Embeddings Operations
description: Inspect provider and index state, benchmark local inference, and pull a named model.
type: guide
tags: [embeddings, operations, coverage, ollama]
---

# Embeddings Operations

Use `total-recall embeddings --help` for command discovery. Run the inspection commands from the intended project root. With no subcommand, the handler defaults to `status`. Pass `--json` after the operation name for structured output. An unknown subcommand exits 2. [CLI entry point](../../cli.mjs#L504)

## Inspect provider, models, and coverage

```sh
total-recall embeddings status --json
total-recall embeddings models --json
total-recall embeddings coverage --json
```

- `status` reports the plugin ID in `plugin`, plus `configured_urls`, `attempts`, `provider`, `endpoint`, `locality`, `local`, `selected_model`, `embedding_dims`, `hosted_fallback`, and `reason`. The `local` boolean is true only when `locality` is `local`. Coverage is nested under `brain` with a `dir` field when a brain is found. With no brain, `brain` is `null`. An unavailable provider still yields a status report. [CLI status handler](../../cli.mjs#L331)
- `models` reports `url`, `reachable`, `locality`, `vault_dims`, `selected`, and `models` for a responding endpoint. Each model has `name`, `size`, `described`, `embedding_capable`, `dims`, `compatible`, and `upstream`. With no reachable endpoint it returns `url: null`, `reachable: false`, `attempts`, and an empty model list, then exits 1. A reachable endpoint with no eligible model yields `selected: null` and the endpoint's locality in `models`, and `hosted-fallback` with unknown locality in `status`. [CLI models handler](../../cli.mjs#L367), [Provider report](../../cli.mjs#L165)
- `coverage` reads the local vault and existing index without contacting Ollama. A missing database yields `ok: true`, `state: "no-index"`, `percent: null`, and a `missing` count equal to `vault_nodes`. An unreadable vault or index yields `ok: false` and `state: "unreadable"`. An absent brain yields `ok: false` and a reason. Both failures exit 1. Total Recall owns rebuilding through `total-recall compile`. [CLI coverage handler](../../cli.mjs#L485), [Coverage implementation](../../cli.mjs#L260)

## Benchmark a local model

```sh
total-recall embeddings benchmark --count 1 --json
```

`--count <n>` accepts integers from 1 to 20 and defaults to 10. Benchmarking requires the selected model to be local on a loopback endpoint. It posts the same fixed neutral sentence to `/api/embed` for each sample and checks that the first returned vector has 768 finite numbers. The benchmark loop has a 280,000 ms budget and each request is capped at 30,000 ms or the remaining budget, whichever is lower. The manifest sets `timeout_ms: 300000`. [Benchmark handler](../../cli.mjs#L425), [Plugin manifest](../../plugin.json)

On success the report gives `ok`, `url`, `locality`, `model`, `dims`, `samples`, `ms_per_embedding` (rounded mean), `min_ms`, `max_ms`, `vault_nodes`, and `projected_minutes`. The projection is the measured mean times a positive vault node count, rounded to minutes. It is `null` if the vault is empty or the count is unavailable. Invalid counts exit 2. Provider, locality, and measurement failures exit 1. A failure during sampling includes the number of completed samples. [Benchmark handler](../../cli.mjs#L425)

## Pull a named model

```sh
total-recall embeddings pull '<model>' --json
```

Replace `<model>` with the exact model name. Pull picks the first nonempty value of `TR_OLLAMA_URL`, `OLLAMA_HOST`, or `http://127.0.0.1:11434` before validating and probing that origin. It requires a loopback origin, and a failed probe ends the command at that origin. It rejects a name ending in `:cloud` or `-cloud` (case-insensitive). It also rejects upstream markers on the first inventory entry whose `name` or `model` matches, or whose `name` is the requested name with `:latest` appended. Checking the pulled model's declared capability and width is part of `models` or `status`. [Pull handler](../../cli.mjs#L387), [Model inspection](../../cli.mjs#L132)

Pull sends `POST /api/pull` with `stream: false` and a 590,000 ms request deadline. It requires a successful HTTP response with `status: "success"` and no error. Success returns `ok: true`, `model`, `url`, and `locality: "local"`. The manifest sets `timeout_ms: 600000`. Missing names and invalid origin or model choices exit 2. An unavailable target or failed pull exits 1. The shared HTTP helper rejects redirects. [Pull handler](../../cli.mjs#L387), [HTTP helper](../../cli.mjs#L82), [Plugin manifest](../../plugin.json)

Home reads status and models on open and after **Refresh**. **Run benchmark** and **Pull model** invoke their respective operations only after the operator uses those controls. [Home component](../../ui/home.js)

See the [owner quick start and fixture evidence](../../docs/QUICKSTART.md) and [provider and coverage architecture](../architecture/embeddings_card.md) for the fixture and detailed selection rules.
