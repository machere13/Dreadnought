# React composition examples

Run from the repository root: `pnpm --filter @dreadnought/example-react dev`.

- `/#crud`: participant directory with search, sorting, selection, create/edit dialogs and deletion confirmation.
- `/#dependent-form`: team → project request form with asynchronous validation, reset and submission.
- `/#files`: folder tree, Breadcrumb, searchable file list, preview and contextual actions, with an adaptive Splitter.
- `/#board`: keyboard and pointer moves within/between three kanban columns, including an empty column.
- `/#analytics`: project/period filters, a 30- or 1000-point LineChart with zoom, legend, tooltips and a paged data table; empty/error/retry fixtures.
- `/#chat`: local streamed response with stop/retry, one-shot error, source dialog and a long-history scroll check.
- `/#primitives`: the original component examples.

Data stays in the mounted screen's memory; navigation to another screen resets it. Reload restores the selected fixture. The dataset selector exposes loading, empty and error states; retry restores the team fixture. Use `occupied@example.com` for an occupied email and the participant name `offline` for a save error. In the request form, `admin` is occupied and `offline` produces a submission error. Any other valid input succeeds. No backend or network request is involved.

Only public library entrypoints are imported. Application CSS arranges the screen; components retain their own styling. A deleted row returns focus to the surviving page heading. Loading and save requests are cancelled or ignored when their owner is replaced or unmounted.

Build: `pnpm --filter @dreadnought/example-react build`.

Integration checks: `pnpm exec vitest run examples/react/tests/scenarios.test.tsx --maxWorkers=1`.

P11 checks: `pnpm exec vitest run examples/react/tests/workspace.test.tsx --maxWorkers=1`.

In Files, open folders from the tree or list and return through Breadcrumb. The action button, right click and Shift+F10 open the same menu, anchored to the row's action button. Copies get unique names and remain local to the mounted screen. The separator supports pointer resizing and arrow keys; below 48rem the layout switches to vertical while retaining the folder and expanded tree state.

In Board, drag the Move button or press Enter/Space to begin, arrows/Home/End to choose a position, Enter to commit and Escape to cancel. Left/Right uses the column order even when narrow columns stack vertically. The empty Done column accepts tasks; the locked task cannot move. The refusal checkbox demonstrates a controlled owner rejecting a request. Reset cancels an active move. All drop rows stay mounted; virtualized drag is outside this example's contract.

In Analytics, project/period changes replace the deterministic fixture. Legend toggles retain the chosen range and data-table page. Charts own tooltips, range controls and table navigation; the screen adds no chart engine.

In Chat, every question receives the same recorded architecture explanation; no model, retrieval or network request is involved. Stop preserves the partial answer; Retry replaces it without adding another question. The error checkbox fails the next response once. Clear, loading the 40-message history and leaving the screen cancel pending chunks. The history follows new chunks only while at the bottom; reading older messages preserves the scroll position, with an explicit jump to the latest message. History stays mounted; virtualization is outside this fixture.

P12 checks: `pnpm exec vitest run examples/react/tests/analytics-chat.test.tsx --maxWorkers=1`.
