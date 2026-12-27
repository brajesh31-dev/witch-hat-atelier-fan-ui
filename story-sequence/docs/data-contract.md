# Story Sequence: actual DOM state and data contract

[Implementation](../story-sequence.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: check exact goal |
| `#reset` | button; no declared attributes | click: restore initial array/verdict |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed decorative labels initial Ink,Sketch,Frame,Color. Up/Down swap adjacent positions; edge buttons disabled. Check exact goal Sketch,Ink,Color,Frame. Moves redraw but keep old verdict. Reset fixed initial and blank summary. No actual artwork production instructions.

## Edge behavior

Verdict only refreshed by Check, not swaps. Disabled native guard required; reset fixed sample. No actual publication, making process or record.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
