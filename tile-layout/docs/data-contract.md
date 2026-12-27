# Tile Layout: actual DOM state and data contract

[Implementation](../tile-layout.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#tile` | select; no declared attributes | read selected glyph on cell activation |
| `#undo` | button; no declared attributes | click: restore board snapshot |
| `#reset` | button; no declared attributes | click: clear slots/history |

- `#tile`: ✿ (`✿`), ✦ (`✦`), ◆ (`◆`)

## Declared outputs

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six local editable slots start blank, target flower/star/diamond repeated. Clicking saves snapshot and replaces selected indexed glyph with chosen token; matches count exact slot. Undo restores board not selector. Clear empties slots/history. No actual decoration production.

## Edge behavior

Repeated same-value paint still adds history; selecting token alone does not paint. Undo restores snapshots, clear discards history. No actual design export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
