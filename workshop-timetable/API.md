# Workshop Timetable: native DOM API

[Source](index.html) · [Runtime](workshop-timetable.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; value=Decorative paper craft; maxlength=45 | read trimmed toy title |
| `#room` | select; no declared attributes | read fictional desk category |
| `#time` | select; no declared attributes | read fictional time option |
| `#reserve` | button; no declared attributes | click: add nonconflicting local sample |

- `#room`: Window desk (`Window desk`), Garden desk (`Garden desk`)
- `#time`: 10:00 (`10:00`), 11:00 (`11:00`), 12:00 (`12:00`)

Declared output nodes:

- `#summary` (span)
- `#sessions` (div)
- `#status` (p) role=status

Local list of fictional text labels, desk categories and fixed time strings. Trim nonempty name; reject duplicate desk/time pair, independent of name. Store insertion order, display sorted copy by time; remove object identity. Summary count. No actual desk reservation, timetable service, communications or booking.

Blank name ignored without status; conflict only identical desk/time. Status Desk already reserved remains after valid change. Sorting display does not mutate list; no network or durable schedule.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
