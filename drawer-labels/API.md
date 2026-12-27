# Drawer Labels: native DOM API

[Source](index.html) · [Runtime](drawer-labels.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#tool` | select; no declared attributes | read selected symbolic tool on empty activation |
| `#reset` | button; no declared attributes | click: clear all slots |

- `#tool`: Brushes (`Brushes`), Quills (`Quills`), Paper (`Paper`), Stamps (`Stamps`)

Declared output nodes:

- `#summary` (span)
- `#drawers` (div)
- `#status` (p) role=status

Six blank slots, selected tool from four symbolic labels. Empty click assigns only if tool absent elsewhere; occupied click clears regardless of selected tool. Summary used slots; clear empties all. No actual inventory, tool storage or workshop guidance.

Duplicate tool rejects without changing state, writes stale status; occupied slots always clear rather than replace. Four unique options limit used slots to four despite six capacity. No actual materials or tools.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
