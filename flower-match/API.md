# Flower Match: native DOM API

[Source](index.html) · [Runtime](flower-match.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear unmatched reveals |
| `#reset` | button; no declared attributes | click: reset fixed deck |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#matches` (div)
- `#status` (p) role=status

Eight fixed paper motifs. Opening first disables it; correct pair moves both to done, mismatch disables all until Hide unmatched. Hide available after one reveal too. Restart clears shown/done, fixed order. No actual memory assessment.

No timer, shuffle or score history; Hide only clears shown, matched remain disabled. Restart clears both arrays.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
