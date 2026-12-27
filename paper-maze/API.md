# Paper Maze: native DOM API

[Source](index.html) · [Runtime](paper-maze.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: attempt upward paper move |
| `#down` | button; no declared attributes | click: attempt downward paper move |
| `#left` | button; no declared attributes | click: attempt leftward paper move |
| `#right` | button; no declared attributes | click: attempt rightward paper move |
| `#reset` | button; no declared attributes | click: restore start and count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#maze` (div)
- `#moves` (p)
- `#status` (p) role=status

Fixed local 4×4 symbolic paper puzzle, blocked indices5,6,10. Accepted cardinal move increments count; blocked/out-of-bounds ignored. ARRIVED only at toy goal cell15, not terminal. Reset returns starting cell/count. No actual map, navigation, targeting or routing.

Blocked or out-of-bounds attempt does not increment. Goal remains editable. Reset deterministic. No pathfinding, actual directions or location records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
