# Star Chart: native DOM API

[Source](index.html) · [Runtime](star-chart.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#from` | select; no declared attributes | read first toy dot index |
| `#to` | select; no declared attributes | read second toy dot index |
| `#connect` | button; no declared attributes | click: append unique unordered pair |
| `#undo` | button; no declared attributes | click: pop latest pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`)

Declared output nodes:

- `#summary` (span)
- `#chart` (svg)
- `#status` (p) role=status

Four fixed local decorative SVG dots with numbered labels. Connect adds undirected pair canonicalized by sorting; self-loop or duplicate ignored. Undo pops most recent pair, disabled empty. Count connections and SVG line elements. No actual celestial data, navigation, network, targeting or scientific chart.

Options one-based; runtime subtracts1 and sorts pair. Duplicate/reverse and same-point ignored silently; no status. No real coordinates or positioning/targeting.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
