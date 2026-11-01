# React composition examples

Run from the repository root: `pnpm --filter @dreadnought/example-react dev`.

- `/#crud`: participant directory with search, sorting, selection, create/edit dialogs and deletion confirmation.
- `/#dependent-form`: team → project request form with asynchronous validation, reset and submission.
- `/#primitives`: the original component examples.

Data stays in the mounted screen's memory; navigation to another screen resets it. Reload restores the selected fixture. The dataset selector exposes loading, empty and error states; retry restores the team fixture. Use `occupied@example.com` for an occupied email and the participant name `offline` for a save error. In the request form, `admin` is occupied and `offline` produces a submission error. Any other valid input succeeds. No backend or network request is involved.

Only public library entrypoints are imported. Application CSS arranges the screen; components retain their own styling. A deleted row returns focus to the surviving page heading. Loading and save requests are cancelled or ignored when their owner is replaced or unmounted.

Build: `pnpm --filter @dreadnought/example-react build`.

Integration checks: `pnpm exec vitest run examples/react/tests/scenarios.test.tsx --maxWorkers=1`.
