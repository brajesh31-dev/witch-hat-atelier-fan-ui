# Shape Turn: native DOM API

[Source](index.html) · [Runtime](shape-turn.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed turns |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#shapes` (div)
- `#status` (p) role=status

Six independent fixed starting turns1,2,3,1,2,3. Click increments selected index modulo4; triangle CSS rotate(turn*90deg) and accessible angle label. Summary count zero-turn aligned. Restore resets fixed pattern. No actual instrument calibration or physical rotation.

Wrap modulo4, no terminal solved state or undo. Angle in CSS preview degrees only, no real alignment or engineering.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
