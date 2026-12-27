# Lesson Cards: actual DOM state and data contract

[Implementation](../lesson-cards.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed lessons |

No native select options.

## Declared outputs

- `#summary` (span)
- `#lessons` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fictional lessons start incomplete in fixed order. Completion toggles per object and stays with it when moved. Up/Down swap adjacent objects, native boundary disabled. Summary counts completed regardless of order. Restore reconstructs original list/incomplete flags. No actual lessons, student records or grades.

## Edge behavior

Completion is not derived from position. Reopen changes existing object boolean; moves do not reset it. Restore clears all. No actual study records or external service.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
