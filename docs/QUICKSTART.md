# Embeddings quick start

Audit the freshness of an existing vector index and inspect models associated with a configured embedding endpoint.

[Plugin overview](../README.md)

## Prerequisites and limits

Benchmark and pull require a supported local Ollama model. A loopback service can advertise a remotely hosted model. Check the endpoint and model locality before sending vault text. Index rebuilds belong to Total Recall.

## First workflow

```sh
total-recall embeddings --help
total-recall embeddings coverage --json
```

The first command is local discovery. Coverage examines the selected local vault/index and reports current vectors, missing or stale entries, and width mismatches. Run it from the intended brain.

## Next workflow

```sh
total-recall embeddings status --json
total-recall embeddings benchmark --count 1 --json
```

Confirm that the selected model runs locally before benchmarking. A successful benchmark embeds one fixed sample and reports timing. Pull downloads a model and changes local state, so keep it separate from this inspection.

## Local verification

Executed `node --test test/provider-coverage.test.mjs` on the Mac. Owner checkout baseline passed 15/18 (exit 1), with coverage unable to load the absent local SSSS dependency. An isolated replay of the same CLI and fixture source with its pinned SSSS 0.14.5 dependency linked from the Mac installation passed 18/18 (exit 0).

The owner fixture supplies a disposable index and a loopback Ollama protocol endpoint. Live model performance and installed endpoint readiness were outside this check.

The image shows captured CLI or test output in a local viewer. Temporary paths may be abbreviated.

![Actual Embeddings command output](evidence/quickstart-cli.png)
