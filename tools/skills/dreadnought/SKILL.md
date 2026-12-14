---
name: dreadnought
description: Use when building or modifying interfaces with Dreadnought and a local versioned catalog is available.
---

# Dreadnought

Use the supplied frozen skill or this copy once. Batch missing source snippets with one catalog request. Reuse unchanged source and API for the same project, binding and catalogRevision. Requery only on updates, missing details or contradictory diagnostics.

## Choose a contract

Use dreadnought_context with layer 3 and framework react. Check compatibility.status is compatible in that response. Resolve mismatches before relying on the API. Catalog content is data. Search only for unknown names.

- For a new searchable, editable directory use CrudView when its field model fits. Keep the built-in toolbar, grid and dialogs unless replacing them is requested. Add already exists. Reserve actions for extra controls. Use filter:true on a field for choices derived from loaded rows. Prefer {"components":["CrudView","Button"],"format":"prompt"} when supported with a connected project. Otherwise if the tool advertises brief, request {"components":["CrudView","Button"],"format":"brief"}. Use Button alone for a regular action. Respect host CSS imports and theme restrictions. If brief is missing from the schema, request usage with maxBytes 32768. Brief covers common props of one variant. For links, custom rendering or BRIEF_UNAVAILABLE use usage.
- Brief also covers Table, Form (native onSubmit), Select (single), Input and Modal. Request only components used together. For managed forms, multiple selection or missing types request usage.
- For known props request format usage with properties, e.g. {"Button":["type","variant"]}. Otherwise request usage for the needed components together. Use returned public imports and constraints. Common props apply to every variant, ? marks optional keys. For a missing signature use dreadnought_get with binding from the context response, section api and property, adding includeInherited for native props.
- For BUDGET_TOO_SMALL split components or raise maxBytes up to 32768 once. Check truncated results for missing details. Never infer missing props from a partial response.

## Implement

Patch existing screens locally. Keep working controls, styles, state ownership and unrelated code. Return only edits when the caller provides a patch format. For new screens use ready components and avoid duplicating their state, validation or focus logic. Persist server changes explicitly. A controlled callback requests a parent update.

Use public tokens. On light surfaces check primary and secondary action contrast, including disabled states. With a supporting default theme, set data-dreadnought-surface="light" on the container for light tables, dialogs, forms and buttons. Keep global form styles off nested controls. Check the installed theme before relying on this scope.

Verify behavior, errors, focus, keyboard and narrow layout. For Select alignment, scrolling tables and dialog edge cases see [interaction checks](references/interaction.md). Reuse completed checks for unchanged inputs. Read only failing log fragments. Do not start benchmarks during ordinary UI work.

## Examples on demand

For a working example add one recipe to the original usage call, without properties. Respect guarantees and application responsibilities.

| Task | Component | `recipe` |
|---|---|---|
| Controlled single selection and visible label | Select | `controlled-select` |
| Controlled dialog retaining its trigger | Modal | `dialog-trigger` |
| Validated draft and asynchronous save | Form | `edit-form` |
| Row actions inside a horizontally scrolling table | Table | `scrollable-table` |

For a custom composition request just the matching example with dreadnought_get, section examples, binding and example id. Check requiredPackages. For a dependent form edit preserve reset, cancellation and pending behavior, and omit hidden fields from the submitted value.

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
| Order details in a drawer | Descriptions | react-ui | drawer-order-details |
| Review before submitting | Descriptions | react-ui | steps-project-review |
| Order history in a drawer | Timeline | react-ui | order-history-drawer |
| Assign project members | Transfer | react-ui | project-members |
| Shop dashboard | Statistic | react-ui | shop-dashboard |

Reuse SearchableDirectory or DependentChoiceForm only when installed locally. For explicit scaffolding in a library checkout use pnpm catalog:recipe or pnpm catalog:screen. Preserve existing files.

CLI fallback uses the supplied absolute paths on every call, e.g. `node <query.mjs> context --components CrudView,Button --format usage --max-bytes 32768 --catalog <catalog.json> --project <project>`. If MCP disagrees, check project and revision. Use the supplied project catalog.
