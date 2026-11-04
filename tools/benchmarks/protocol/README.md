# Six-scenario comparative protocol (P13)

This directory defines a study, freezes its inputs, prints worker prompts and validates reports. The optional sequential pilot adapter reuses the existing native supervisor, app-server driver and usage collector. It does not install dependencies or rebuild the library. Existing experiments and their STOP verdicts remain unchanged.

## Frozen design

A = React, CSS and native browser APIs. B = the same environment plus pinned public Dreadnought packages, MCP, catalog and skill. Both receive the same task, neutral fixtures, design reference, acceptance contract and limits. Package/lockfile differences are declared in `dependencyDifference` and archived in the starters. B's library discovery and MCP replies count in its input tokens.

`cases.mjs` contains six scenarios, each with creation and modification: CRUD, dependent form, files, kanban, analytics, source chat. Modification starts from already working, independently accepted A/B implementations of the base contract. Creation starts from equivalent empty React shells. There are three independent pairs per case: **36 final pairs / 72 fresh workers**, plus one separate pilot pair. The schedule alternates AB/BA within each case and inverts the first side for the next case. Runs are sequential to avoid machine contention. Repetitions never share conversation, cache state under agent control, workspaces or generated solutions.

No participant receives `examples/react/src/scenarios`, repository history, this development conversation, private docs, the opposite side or ready target implementations. A has no Dreadnought packages/tools/skill. B receives only the frozen release assets. Human/coordinator assistance, if any, must be recorded and equally available. Disable unlisted connectors, network and fallback models on both sides. A failed attempt is not replaced by a fresh lucky run: all repair turns/threads and assessor/coordinator costs belong to the same scheduled result. Never change tasks or limits after seeing a result.

The public `design` check fixes five dimensions (hierarchy, spacing, typography, contrast, state clarity), 0–2 each; every dimension >=1 and total >=8/10. The functional, keyboard, public-import and two viewport gates are mandatory. Visual assessment is blind to side labels and uses the same reference; code/import auditing is separate and may know the side. The frozen checks archive must include executable assertions for every case check ID, both viewport captures and a checklist for physical keyboard/pointer flows. Unsupported checks fail; a build alone is not quality acceptance.

## Preparation and freeze

Run from the repository root:

```powershell
node tools/benchmarks/protocol/cli.mjs cases
node tools/benchmarks/protocol/cli.mjs template
node --test tools/benchmarks/protocol/protocol.test.mjs
```

Save the template locally, e.g. `docs/experiments/p13/config.json`. Fill every value; there are no guessed defaults for SHA, versions, model, runtime or budgets. `temperature` and `seed` may be explicitly null when unsupported. Pin the exact model ID, effort, Node, pnpm, OS, browser and supervised backend. Record cache availability and all other model/server flags in additional `model`/`runtime` keys; these are included in the conditions hash. Use the same settings on both sides. Monetary rates are never inferred.

`assets` maps safe IDs to files relative to config.json (absolute paths also accepted). Required IDs are `packages`, `catalog`, `skill`, `mcp`, `runner`, `readiness`. Package archives include every release dependency needed offline. MCP/skill configuration must bind B to those exact archives and catalog. Freeze the actual runner, dependency locks, supervisor configuration and acceptance implementation in archives, not just a mutable filename. The `readiness` asset is the existing runner's native proof for ready A/B implementations; validate its package/runner/metadata/runtime/dependency hashes using that runner before any dispatch. A protocol hash is not a readiness grant.

For every case and pilot, `inputs[id]` references four asset IDs: `starterA`, `starterB`, `checks`, `reference`. Both starters must pass their frozen base acceptance before modification runs. The check/reference IDs are shared between sides. Package differences are allowed only as declared; do not give B an already completed target screen. A fresh reviewer must inspect functional equivalence and leakage before freezing. Preparation time is recorded separately from measured work.

```powershell
node tools/benchmarks/protocol/cli.mjs freeze docs/experiments/p13/config.json docs/experiments/p13/frozen
node tools/benchmarks/protocol/cli.mjs verify docs/experiments/p13/frozen
node tools/benchmarks/protocol/cli.mjs prompt docs/experiments/p13/frozen crud.modify A
node tools/benchmarks/protocol/cli.mjs prompt docs/experiments/p13/frozen crud.modify B
```

The output directory must be new. Inputs are copied and SHA256 checked. The manifest binds protocol code/README, tasks, fixtures, check IDs, schedule, starters, dependency archives and conditions. Frozen output is immutable. A changed input, protocol, model or limit requires a new study; never rewrite a historical report. Checksums detect changed content, not authenticity: archive the manifest hash outside worker workspaces and retain its review receipt.

## Pilot and existing stand integration

### Sequential counter pilot adapter

`freeze` accepts `scope: "pilot"` to freeze only counter inputs and schedule A then B; omitted scope retains all 36 final pairs. Pilot-only studies cannot meet the final study target.

Prepare an explicit local configuration for `sequential.mjs`: isolated A/B workspaces and Codex homes, pinned CLI/server arguments and model/effort, worker/check/preflight budgets, prompt files, complete input `files`, ready implementations, check script, canonical `readinessOutput` and `frozenDirectory`. Keep authentication outside the repository and evidence archives. The counter checker accepts only declared public imports, builds the browser artifact and checks pointer/keyboard 0→1→0 in DOM. It does not establish browser layout or blind visual quality.

```powershell
node tools/benchmarks/protocol/sequential.mjs ready <config.json> <new-readiness-output>
node tools/benchmarks/protocol/cli.mjs freeze <study-config.json> <new-frozen-directory>
node tools/benchmarks/protocol/sequential.mjs run <config.json> <new-run-output> <readiness.json>
```

Native readiness binds configuration, runtime, declared inputs and actual A/B check/preflight receipts. Preflight must not issue `turn/start`; it checks the model settings and shell→Node→child capability. It is a **transport/functional** gate, not full pilot acceptance. Dispatch verifies the frozen pilot conditions and consumes a canonical single-use claim beside the readiness proof. A worker and its checks finish before the next worker starts. Failures stop the pair; no automatic retry. All attempted actors remain in the ledger, including missing/incomplete usage.

On Windows, the isolated Codex home needs the same supported sandbox backend as the host; do not omit that setting and assume the requested mode was granted. The pilot rejects an effective sandbox other than `workspaceWrite` before `turn/start`. It retains the returned policy in the receipt and does not fall back to unrestricted execution. A successful out-of-thread child-process probe does not establish the model thread's write permissions. Keep the CLI home outside the OS temporary directory when the CLI refuses to create its helper binaries there. A failed native probe remains a failed proof; do not increase limits or weaken permissions to convert it into success.

In the default acquisition mode, `pilot-summary.json` reports worker-only accounting and `qualityAccepted: false`. This mode alone cannot publish an accepted P13 pilot, savings, or a final study result: real-browser wide/narrow checks, blind assessor usage and any model coordinator usage must also be collected and normalized through the existing report contract. Missing usage stays unknown. Keep setup, execution and assessment time separate; do not present worker duration as end-to-end verified task time. Review the prepared configuration and its complete `files` list before use; a self-consistent hash is not an independent acceptance verdict.

With `fullPilot: true`, the adapter additionally requires fixed `functionalMs`, `browserMs` and `assessorMs` stages, `browserQueue`, neutral per-side `assessorCwd`/`readyCapture` directories, and pinned assessor home/arguments/prompt. Set `checkMs` to the sum of those stages. `capture-server.mjs` serves only the built artifact on loopback; `capture-browser.mjs` runs through the supported CUA runtime in an **awaited, active tool call**, never an unattended callback outside its execution context. Re-enter the unchanged capture script in bounded steps while waiting; it skips completed receipts. Capture automation and the coordinator make no implementation decisions or model calls. Keep the parent passive after dispatch; assistance or repairs require explicit coordinator accounting.

Full native readiness includes both real viewports, pointer/keyboard cycles, surviving focus and console checks, in addition to the native transport and DOM checks. Runtime acquisition then finishes worker, functional/browser checks and one blind screenshot assessor for A before B starts. Assessors receive only the shared frozen reference and neutral screenshot names. Their model counters and all raw receipts join worker counters in `results.json`; `protocol-report.json` comes from the existing evidence-verifying reporter. The actual blind references are fingerprinted, checked against the frozen reference and archived. A complete accepted pilot sets `qualityAccepted`/`pilotReady`; a pilot-only development study still cannot claim the final study target. Failures, incomplete counters and the first attempt remain visible; no automatic best-of selection.

The full pilot also verifies the actual discovery treatment. Native preflight lists the configured tool through Codex, requires truthful local read-only annotations, and obtains a compatible Button context without a model turn. The measured B worker must independently obtain exactly one successful context from the pinned `catalogRevision`; attempted or approval-denied calls fail the `discovery` gate. A must make no Dreadnought calls. Global approval policy stays `never`; read-only tool metadata is not permission to grant write access or approve unrelated tools. Preserve failed methodological runs and their counters; publish an audit correction alongside original reports instead of rewriting raw evidence.

### Dispatch prerequisites

Before requesting a real pilot, the prepared supervised stand must have:

- A counter-task pipeline with equivalent A/B starters, executable acceptance checks and a shared visual reference. A Project Desk pipeline is not a substitute.
- Sequential A/B dispatch matching the frozen schedule, with the pinned MCP/catalog/skill available only to B and identical model settings and limits on both sides.
- A reviewed receipt normalizer that retains all worker, repair, assessor and coordinator usage, actual timestamps and cleanup evidence.
- A fresh successful native readiness proof for the exact packaged runner and dependencies. Passing unit tests, package compatibility or an old readiness signature do not grant dispatch.

If any prerequisite is missing, record a pre-dispatch blocker and stop before model calls. Report model requests separately from tokens: no dispatched workers means there is no A/B token or elapsed-time result, not a measured zero-cost comparison. Preparing the missing runner integration is a separate development task; do not bypass the gate or relabel a legacy pair as this pilot. Reconnecting a long-running MCP server after updating its code is also separate from verifying the catalog with a fresh server process.

First run only `pilot.r1.A` and `pilot.r1.B`, following the schedule and the existing stand's readiness/actor-budget/cleanup gates. Use the existing prepare/dispatch/usage collector; do not bypass a blocked readiness state or implement a second launcher here. The collaboration subagent API is appropriate for code review, **not** hard-capped benchmark workers. No command in this README authorizes a real model pair on its own.

The pilot tests complete authoritative token capture, repair/assessment accounting, source-log retention, timestamps, process cleanup and the report path. Its simple counter task is excluded from all final medians. All pilot checks and accounting must pass before issuing final tasks. A failed pilot stops the study; diagnose outside it and create a new study when ready. Do not tune on final cases. If pilot results motivate optimization, keep that study as development data and define a genuinely unseen, separately reviewed final variant before freezing a new final study. Previously exposed P10–P12 screens cannot be claimed as an unseen holdout for the developing agent.

This protocol consumes normalized receipts; it does not pretend a legacy report is compatible automatically. Export the following from the existing collector into a local results directory. Keep the original receipts/raw traces unchanged alongside the normalized record. A/B normalization must be the same deterministic operation and receive a code/hash review before real use. This task tests the normalization contract with synthetic receipts; **no real pilot or final run has been performed or admitted by P13**.

Top-level `results.json` is `{ "protocolHash": "manifest.hash", "runs": [...] }`. Each scheduled run has:

- `id` from the manifest; `protocolHash`, `conditionsHash`; `status` completed/failed/timeout.
- `startedAt` and `finishedAt` ISO UTC timestamps: task issuance through final verified result, including discovery, tools, corrections, checks and assessment. All preparation precedes `startedAt`; `setupMs` is separate. Sequential order and the frozen worker+check total budget apply. A supervisor must enforce each phase's hard cap; this reporter does not supervise processes.
- `attempts >= 1`, including failed attempts and repairs; no best-of selection. Preserve the chronological attempt ledger in evidence.
- `coordinatorMode`: `deterministic` when there were zero coordinator model calls; otherwise `agent`, with all coordinator actors included.
- `actors`: final cumulative metrics for **each unique model thread**, including worker, every repair thread, assessor and any coordinator. Use `role`, `thread`, `model`, `effort`, `backend`, `terminal`, `accountingComplete`, `input_tokens`, `output_tokens`, `total_tokens`, `cached_input_tokens`, `reasoning_output_tokens`, `source`, `sourceHash`. Collector `parseAppServerUsage`/`collectSupervisedUsage` already exposes these accounting fields; add the role and a copied relative raw-log path. Do not sum cumulative updates or per-turn snapshots from the same thread. A thread spanning multiple turns has one final cumulative record, including repairs. No thread can be reused between scheduled runs. Preserve all actor settings in raw evidence and verify they match frozen conditions.
- `quality`: `blind: true` for visual assessment, `checks` containing every frozen check ID with literal booleans, `scores` with hierarchy/spacing/typography/contrast/states, `evidence: [{file, sha256}]` including assessor verdict, check output, screenshots, attempt ledger and supervisor/cleanup receipts. A worker's self-declared pass is insufficient. Include all assessor model usage above.
- Optional `cost: {usd, evidence: {file, sha256}}` from an authoritative cost receipt. Unknown cost remains null. Do not estimate an invoice from token totals.

Input includes cached input; output includes reasoning output. Those subsets are reported separately and **never added again** to `total_tokens = input_tokens + output_tokens`. A null cache/reasoning split is explicitly unknown; full totals remain usable only when all input/output is known and authoritative. Interrupted/missing accounting stays incomplete, even if observed totals exist. Never substitute zero. Tool/MCP result tokens are already in model input and must not be added twice. Non-model preparation/tool time belongs in elapsed time, not token estimates.

## Reporting

```powershell
node tools/benchmarks/protocol/cli.mjs report docs/experiments/p13/frozen docs/experiments/p13/results.json
node tools/benchmarks/protocol/cli.mjs report docs/experiments/p13/frozen docs/experiments/p13/results.json --markdown
```

Use the CLI for real reports; direct `summarize` is a pure calculation used in tests and does not read evidence. The CLI first verifies frozen files and source/quality/cost evidence hashes; missing or changed result evidence makes the pair ineligible and remains visible. Evidence must be copied inside the results directory; escaping paths/symlinks are rejected. Duplicate/unscheduled IDs, reused cumulative threads and inconsistent counters are corrupt input and fail rather than silently deduplicate it. Receipts/settings/completeness still require independent audit: a hash does not prove an operator supplied all model calls.

Savings are `100 × (1 − B/A)`, computed per eligible pair. All 36 pairs are listed, including failures and missing runs; each case shows its three-pair median and min/max. Overall descriptive median is over the 36 pair percentages (equal three-pair representation per case). An incomplete report may show its eligible subset but cannot claim the overall target. Failed quality has no comparable saving; its measured costs, attempts and reasons remain in JSON. Negative savings are retained. Pilot costs are separate overhead and never enter final statistics.

`targetMet` requires all 36 final pairs eligible, a fully accepted pilot, full accounting, median total-token saving >=20% and positive median elapsed-time saving. `desiredTargetMet` uses >=30%. Publish every case, raw results and spread, even when the target is missed. Do not replace a bad case or retroactively reclassify final data as pilot. This is a descriptive paired study, not a population-wide statistical-significance claim.

Private configs, traces, screenshots, archives and results stay under ignored `docs/experiments`; commit only generic protocol code and tests. Unit-test numbers are synthetic and are never research results.

Study classification is mandatory at freeze: `studyKind` is `synthetic`, `development` or `holdout`. Use synthetic for transport/unit fixtures, development for exposed/tuning cases, and holdout only after independent review confirms that frozen tasks/starters were not used for optimization. `thresholdMet` is the numeric threshold calculation; only a complete holdout can set `targetMet`. Synthetic/development reports are prominently labelled and cannot claim final success.
