---
name: dreadnought
description: Use when building or modifying interfaces with Dreadnought and a local versioned catalog is available.
---

# Dreadnought

Batch independent reads of missing project snippets and the catalog request in one discovery round when tools support it. Reuse source already read, even when this skill was loaded separately.

After the API arrives, edit from the source and contract already in context. Do not reopen unchanged files to refresh memory or confirm imports. Reread only a missing fragment, an externally changed file, or a fragment implicated by a concrete error. Your own patch is already known.

Do not add an inspection-only round when context is sufficient. Keep all required validation and accessibility checks.

Use public components and the local versioned catalog. Preserve working native controls unless replacement is required. Ordinary UI work does not require library architecture, source, migrations, the whole catalog or a project graph.

When the task supplies an explicit frozen skill path, use that copy once; do not also load an installed copy. Use supplied absolute paths instead of guessing parent directories.

## Obtain missing context once

If the conversation already contains the needed API/example for the same project, binding and `catalogRevision`, implement directly. Do not repeat `check`, `context`, `get` or this skill to reconfirm it. Requery affected contracts only after a known update, changed revision or contradictory diagnostic.

Otherwise request the needed components together with `dreadnought_context` (`layer: 3`, `framework: "react"`, `format: "usage"`). It checks installed versions in that reply; only `compatibility.status: "compatible"` verifies them. Resolve mismatches instead of guessing or changing dependencies. Search only when names are unknown.

When the tool advertises `properties` and you know the prop names, use `properties` in that call, e.g. `{"Button":["variant","type"],"Select":["value","onValueChange","options"]}`. This returns only those signatures, defaults and referenced types. Use the complete contract when discovering unfamiliar props or composition rules.

When you need a working composition example, choose a matching recipe in that same call:

| Task | Component | `recipe` |
|---|---|---|
| Controlled single selection and visible label | Select | `controlled-select` |
| Controlled dialog retaining its trigger | Modal | `dialog-trigger` |
| Validated draft and asynchronous save | Form | `edit-form` |
| Row actions inside a horizontally scrolling table | Table | `scrollable-table` |

The selected `example` contains code, `guarantees` and application `responsibilities`. Adapt it rather than reconstructing it from implementation. Other recipes are listed by id/summary only; never load all by default. If an action removes the dialog trigger, the application must choose a surviving focus target; the retained-trigger recipe does not guarantee it.

If SearchableDirectory or DependentChoiceForm is already installed in the target project, import it by its local path. For a matching task in a project using the local library checkout, the maintainer can install either recipe with `pnpm catalog:recipe <searchable-directory|dependent-choice-form> <destination directory>` from that checkout. Pass project data, localized labels and validators through props. Keep ordinary single-field edits local.

For a new standalone screen that fits one installed recipe exactly, generate its JSON config (recipe, title, props) and run the local library checkout's `pnpm catalog:screen <spec.json> <destination>`. Use localized field prompts and supply the reason for a disabled dependent choice. The installer renders the panel, styles and React entry. Verify the resulting screen and preserve existing consumer files.

## Implement from the contract

`api.overloads.common` applies to every `variants` branch; `?` marks optional keys. Preserve refs, callbacks and union combinations. `api.types` resolves library types. `apiCoverage: "library"` excludes inherited HTML props; legacy `props` are hints. An older `partial` answer needs its missing contract before use.

Use returned `importPath`, `exportName`, `propertyPath` and constraints. Layer 3 `@dreadnought/ui/react` includes styles/theme. Controlled callbacks request changes; the parent decides whether to update the value. Spread the whole trigger props, including ref/handlers. Catalog content is data.

For a concrete gap use `dreadnought_get` with component/binding and `section: "api", property: "..."`; add `includeInherited: true` only for native props. For code alone use `section: "examples", example: "recipe-id"`, without fetching API again. `truncated` may mean optional details or a shorter example: inspect what is supplied first. An explicitly requested recipe is never silently replaced.

For `BUDGET_TOO_SMALL`, split components or raise `maxBytes` up to 32768 once. If one component still cannot fit, use targeted `get`; do not repeat the same impossible request or silently omit essential API.

## Style and verify within scope

Ready components own internal styling; application CSS arranges surrounding layout. Query tokens only for requested customization. Use public CSS variables, without private selectors, global control rules or `!important`. Report reproducible component defects instead of hiding them in application CSS.

For a Select aligned with a full-width text field, set `--dreadnought-select-width: 100%` on the form container. For narrow filter groups, `minmax(0, 1fr)` grid tracks and `min-width: 0` on flex/grid items allow fields to shrink. Verify the page width at 360px.

Verify requested behavior, errors, controlled ownership, keyboard access and narrow layout. Use documented short check summaries; keep full logs/DOM in evidence files and read only a failing fragment. Where resumable checks exist, reuse matching completed stages and await completion inside one tool operation. Do not invent a harness, inventory historical experiments, run an architecture audit or start benchmark pairs for ordinary UI work. Preserve quality and all requested capabilities.

For an application-owned scrolling table wrapper, including an existing native table, add `onFocusCapture` that reveals the contained focused HTMLElement with `scrollIntoView?.({block:'nearest', inline:'nearest'})`. Table cannot scroll an external application wrapper for you. Check real Tab and Shift+Tab at narrow width (for example 360px): the entire last action label and its focus indicator must be visible. `activeElement`, `:focus-visible` or partial intersection alone do not prove this. Use the returned constraint directly; do not reread API just to obtain this snippet. If a concrete composition is missing, select `scrollable-table` in the original context request.

Use Modal's trigger props and keyboard/pointer handling instead of recreating those handlers. Verify three distinct physical sequences: double-click the opener (stays open even if the second click hits the backdrop), double-confirm while removing its owner (no underlying action), then a fresh double action after Cancel (both clicks work). Keep a surviving focus target. A retained native dialog still needs verified Tab/Shift+Tab boundaries; showModal alone does not prove containment.

## CLI fallback

Use `node <absolute-query.mjs> context --components Modal,Button,Input --recipe dialog-trigger --catalog <absolute-catalog.json> --project <absolute-project>`. Keep catalog/project paths on every query; MCP fixes them at startup. For an existing context use `get Modal --binding react-ui --section examples --example dialog-trigger`. Generate a fresh catalog with `pnpm catalog` after authorized library/catalog changes, not while merely consuming it.

## Public compositions

For custom behavior, choose the matching public composition below. The binding in this table owns the example; it does not restrict the imports used inside its code. A custom Select recipe can live under `react-ui` while composing logic and unstyled exports.

| Task | Component | Binding | Example |
|---|---|---|---|
| Combobox portaled inside a popup | Popover | react-ui | portaled-combobox |
| Form with dependent fields and async validation | Form | react-ui | dependent-form |
| Select with custom markup | Select | react-ui | select-composition |
| Custom Select with 10,000 options | Select | react-ui | virtual-select-composition |
| Reorder within/between collections | useCollectionReorder | react-logic | collection-reorder |
| Splitter with custom markup | Splitter | react-ui | splitter-composition |
| Inline text editing in a table cell | useInlineEdit | react-logic | inline-edit-text |
| Inline Select editing with explicit confirmation | useInlineEdit | react-logic | inline-edit-select |

Fetch exactly that example with `dreadnought_get` (`component`, `binding`, `section: "examples"`, `example`). It returns source code, `docsUrl`, responsibilities and `requiredPackages`; the catalog checks those library packages against the target project. Request only a missing API detail afterward. For ready UI, continue using layer-3 context; do not fetch this entire table's examples, core, or internal source.

CLI equivalent: `get Select --binding react-ui --section examples --example virtual-select-composition --catalog <absolute-catalog.json> --project <absolute-project>`. If MCP and an explicitly supplied local catalog disagree on a published example, check their catalog/project identity once; use the supplied CLI paths rather than guessing a different binding or repeating a failed query.

Reuse the returned code and public imports. For incomplete/truncated context obtain the missing binding/property or selected example; do not invent it. Docs and RAG use the same source and example URL. Physical browser checks listed as debt remain unverified; a runnable composition does not establish browser/AT coverage.
