# Shape Turn: actual DOM state and data contract

[Implementation](../shape-turn.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed turns |

No native select options.

## Declared outputs

- `#summary` (span)
- `#shapes` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six independent fixed starting turns1,2,3,1,2,3. Click increments selected index modulo4; triangle CSS rotate(turn*90deg) and accessible angle label. Summary count zero-turn aligned. Restore resets fixed pattern. No actual instrument calibration or physical rotation.

## Edge behavior

Wrap modulo4, no terminal solved state or undo. Angle in CSS preview degrees only, no real alignment or engineering.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
