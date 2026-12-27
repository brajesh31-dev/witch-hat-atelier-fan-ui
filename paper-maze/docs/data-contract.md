# Paper Maze: actual DOM state and data contract

[Implementation](../paper-maze.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: attempt upward paper move |
| `#down` | button; no declared attributes | click: attempt downward paper move |
| `#left` | button; no declared attributes | click: attempt leftward paper move |
| `#right` | button; no declared attributes | click: attempt rightward paper move |
| `#reset` | button; no declared attributes | click: restore start and count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#maze` (div)
- `#moves` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed local 4×4 symbolic paper puzzle, blocked indices5,6,10. Accepted cardinal move increments count; blocked/out-of-bounds ignored. ARRIVED only at toy goal cell15, not terminal. Reset returns starting cell/count. No actual map, navigation, targeting or routing.

## Edge behavior

Blocked or out-of-bounds attempt does not increment. Goal remains editable. Reset deterministic. No pathfinding, actual directions or location records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
