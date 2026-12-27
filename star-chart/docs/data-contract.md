# Star Chart: actual DOM state and data contract

[Implementation](../star-chart.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#from` | select; no declared attributes | read first toy dot index |
| `#to` | select; no declared attributes | read second toy dot index |
| `#connect` | button; no declared attributes | click: append unique unordered pair |
| `#undo` | button; no declared attributes | click: pop latest pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`)

## Declared outputs

- `#summary` (span)
- `#chart` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed local decorative SVG dots with numbered labels. Connect adds undirected pair canonicalized by sorting; self-loop or duplicate ignored. Undo pops most recent pair, disabled empty. Count connections and SVG line elements. No actual celestial data, navigation, network, targeting or scientific chart.

## Edge behavior

Options one-based; runtime subtracts1 and sorts pair. Duplicate/reverse and same-point ignored silently; no status. No real coordinates or positioning/targeting.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
