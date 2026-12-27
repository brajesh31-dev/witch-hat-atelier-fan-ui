# Lesson Cards: native DOM API

[Source](index.html) · [Runtime](lesson-cards.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed lessons |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#lessons` (div)
- `#status` (p) role=status

Four fictional lessons start incomplete in fixed order. Completion toggles per object and stays with it when moved. Up/Down swap adjacent objects, native boundary disabled. Summary counts completed regardless of order. Restore reconstructs original list/incomplete flags. No actual lessons, student records or grades.

Completion is not derived from position. Reopen changes existing object boolean; moves do not reset it. Restore clears all. No actual study records or external service.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
