# Story Sequence: native DOM API

[Source](index.html) · [Runtime](story-sequence.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: check exact goal |
| `#reset` | button; no declared attributes | click: restore initial array/verdict |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

Four fixed decorative labels initial Ink,Sketch,Frame,Color. Up/Down swap adjacent positions; edge buttons disabled. Check exact goal Sketch,Ink,Color,Frame. Moves redraw but keep old verdict. Reset fixed initial and blank summary. No actual artwork production instructions.

Verdict only refreshed by Check, not swaps. Disabled native guard required; reset fixed sample. No actual publication, making process or record.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
