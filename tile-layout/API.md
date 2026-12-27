# Tile Layout: native DOM API

[Source](index.html) · [Runtime](tile-layout.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#tile` | select; no declared attributes | read selected glyph on cell activation |
| `#undo` | button; no declared attributes | click: restore board snapshot |
| `#reset` | button; no declared attributes | click: clear slots/history |

- `#tile`: ✿ (`✿`), ✦ (`✦`), ◆ (`◆`)

Declared output nodes:

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

Six local editable slots start blank, target flower/star/diamond repeated. Clicking saves snapshot and replaces selected indexed glyph with chosen token; matches count exact slot. Undo restores board not selector. Clear empties slots/history. No actual decoration production.

Repeated same-value paint still adds history; selecting token alone does not paint. Undo restores snapshots, clear discards history. No actual design export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
