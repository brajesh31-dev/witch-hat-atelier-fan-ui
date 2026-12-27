# Flower Match: actual DOM state and data contract

[Implementation](../flower-match.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear unmatched reveals |
| `#reset` | button; no declared attributes | click: reset fixed deck |

No native select options.

## Declared outputs

- `#summary` (span)
- `#matches` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed paper motifs. Opening first disables it; correct pair moves both to done, mismatch disables all until Hide unmatched. Hide available after one reveal too. Restart clears shown/done, fixed order. No actual memory assessment.

## Edge behavior

No timer, shuffle or score history; Hide only clears shown, matched remain disabled. Restart clears both arrays.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
