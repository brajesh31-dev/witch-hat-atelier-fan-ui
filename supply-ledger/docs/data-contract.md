# Supply Ledger: actual DOM state and data contract

[Implementation](../supply-ledger.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | input; value=Parchment; maxlength=40 | read trimmed mock item |
| `#points` | input; type=number; min=1; max=60; value=12 | read integer mock points |
| `#add` | button; no declared attributes | click: append if valid |
| `#undo` | button; no declared attributes | click: remove latest entry |

No native select options.

## Declared outputs

- `#summary` (span)
- `#balance` (p)
- `#ledger` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local fictional token ledger starts empty with60 abstract points. Trim nonempty item, parse whole number1–remaining, append entry and subtract total. Duplicate labels allowed; Undo pops latest. No money, prices, inventory procurement, accounting or actual transactions.

## Edge behavior

Blank numeric input becomes0 and rejects; no partial debit. Invalid status persists after subsequent success/undo. Fields remain unchanged. No actual finances, inventory or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
