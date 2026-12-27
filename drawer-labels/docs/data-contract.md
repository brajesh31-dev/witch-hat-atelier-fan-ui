# Drawer Labels: actual DOM state and data contract

[Implementation](../drawer-labels.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#tool` | select; no declared attributes | read selected symbolic tool on empty activation |
| `#reset` | button; no declared attributes | click: clear all slots |

- `#tool`: Brushes (`Brushes`), Quills (`Quills`), Paper (`Paper`), Stamps (`Stamps`)

## Declared outputs

- `#summary` (span)
- `#drawers` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six blank slots, selected tool from four symbolic labels. Empty click assigns only if tool absent elsewhere; occupied click clears regardless of selected tool. Summary used slots; clear empties all. No actual inventory, tool storage or workshop guidance.

## Edge behavior

Duplicate tool rejects without changing state, writes stale status; occupied slots always clear rather than replace. Four unique options limit used slots to four despite six capacity. No actual materials or tools.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
