# Supply Ledger: native DOM API

[Source](index.html) · [Runtime](supply-ledger.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | input; value=Parchment; maxlength=40 | read trimmed mock item |
| `#points` | input; type=number; min=1; max=60; value=12 | read integer mock points |
| `#add` | button; no declared attributes | click: append if valid |
| `#undo` | button; no declared attributes | click: remove latest entry |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#balance` (p)
- `#ledger` (div)
- `#status` (p) role=status

Local fictional token ledger starts empty with60 abstract points. Trim nonempty item, parse whole number1–remaining, append entry and subtract total. Duplicate labels allowed; Undo pops latest. No money, prices, inventory procurement, accounting or actual transactions.

Blank numeric input becomes0 and rejects; no partial debit. Invalid status persists after subsequent success/undo. Fields remain unchanged. No actual finances, inventory or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
