# EMBEDDINGS_CARD — PRD

> **Project Prefix**: `EMBEDDINGS_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Based on audit**: [December reassessment](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05)

---

## Product objective

Give operators one authenticated Embeddings Home and five CLI operations to inspect provider locality, see which models can serve the vault, measure index coverage and benchmark local inference. The native Home fulfills the original card redesign. See the [December reassessment](EMBEDDINGS_CARD_AUDIT.md#documentation-and-bundle-reassessment-2026-12-05) for current release acceptance gaps.

## Native Home and SSSS UI chunks

- **FR-H1 Native Home.** A non-card panel element is the manifest's `ui.home` (a string id). On open it reads `status --json` and `models --json` through `this.host.run` and renders the parsed result. With no host, or when a read fails, it shows an explicit unavailable state with the error and never substitutes values.
- **FR-H2 Provider vs credentials.** Provider state (provider, endpoint, locality, selected model, width, attempts, reason) appears in its own section. Credential handling is shown separately: hosted fallback keys are held by the Auth owner, and this plugin neither reads nor displays them. The section shows the reported `hosted_fallback` value as-is.
- **FR-H3 Coverage.** Show usable vectors as a percentage and as `embedded / vault_nodes`. Show stale, wrong-width, missing and orphaned counts plus parse errors for a readable index. Show the explicit state and reason when coverage is unavailable.
- **FR-H4 Models.** Every model on the endpoint, with width, embedding capability, vault compatibility, upstream flag and the selected marker.
- **FR-H5 Operator actions.** Refresh reads provider and models again. Benchmark takes 1–20 samples and displays the measured per-vector latency and backend. Pull requires a named model and reports success or failure. Benchmark and pull run on explicit operator action.
- **FR-H6 Portable blocks.** One `ui/chunks/<operation>.md` per declared operation, in the exact `ui-chunk:chunk` format. The `data` paths are verified CLI output paths (at most 24). The raw HTML body is scriptless and formless, contains no fake bindings, and names `home` as its panel.
- **FR-H7 Design and package.** A root `DESIGN.md` with YAML frontmatter tokens is the manifest's `ui.design_tokens`. CSS uses token variables with fallbacks, and recipes are marked with `data-design-component`. Verify token injection on the host and check 44px control targets, reduced motion and horizontal overflow at 360, 768 and 1280 px. The package ships the design and `ui/`.
- **FR-H8 Auth declaration.** `auth: {"plugin":"auth","methods":["passkey","google-oauth2"],"session_verification":true}`.

## Runtime acceptance

- **EMB-B1.** Report selected provider, endpoint, locality and fallback state. A remote endpoint or upstream model is remote. Hosted fallback availability is unknown to this plugin. Verify the mirrored selection rules against the target core release.
- **EMB-B2.** Reconcile active vault nodes against current, correct-width vectors. Test stale, mismatched, missing, orphaned and unreadable index cases. Core owns the rebuild command and database lifecycle.
- **EMB-B3.** Pull requires an explicit model and the first configured origin must be loopback. An unreachable target fails without a second request to another endpoint. Benchmark uses neutral input and validates the returned vectors. A real pull requires permission for the target and model.

## Release and bundle acceptance

- **REL-1.** Owner package, manifest and shipped skill carry one version. Confirm the package includes the CLI, Home, root design, five operation blocks and skill, with the correct production dependency.
- **REL-2.** Core's pinned scaffold comparison reports zero drift for Embeddings, including the runtime lockfile, skill and pin. The core refresh strips owner development dependencies when writing the scaffold manifest.
- **REL-3.** In a disposable home using a staged core artifact, install `embeddings` through the core CLI and verify the installed origin, matching artifacts, five documented operations and failure states. Record source, host, commands and exits alongside the full owner gate results.
- **REL-4.** Verify a fresh bundled consumer from the released core artifact and a permitted real model pull. Preserve existing authorization for release and publication.

## DOCS-QS-01 — Quick-start acceptance

Link the owner explanation to a repeatable first workflow and a useful next workflow. Describe prerequisites, output, and the boundary between local reads, writes, and provider use. The evidence must say which behavior was actually exercised. See [Quick start and screenshot](../../../QUICKSTART.md#local-verification).
