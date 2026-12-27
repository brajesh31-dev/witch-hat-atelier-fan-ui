# Workshop Timetable: actual DOM state and data contract

[Implementation](../workshop-timetable.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; value=Decorative paper craft; maxlength=45 | read trimmed toy title |
| `#room` | select; no declared attributes | read fictional desk category |
| `#time` | select; no declared attributes | read fictional time option |
| `#reserve` | button; no declared attributes | click: add nonconflicting local sample |

- `#room`: Window desk (`Window desk`), Garden desk (`Garden desk`)
- `#time`: 10:00 (`10:00`), 11:00 (`11:00`), 12:00 (`12:00`)

## Declared outputs

- `#summary` (span)
- `#sessions` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local list of fictional text labels, desk categories and fixed time strings. Trim nonempty name; reject duplicate desk/time pair, independent of name. Store insertion order, display sorted copy by time; remove object identity. Summary count. No actual desk reservation, timetable service, communications or booking.

## Edge behavior

Blank name ignored without status; conflict only identical desk/time. Status Desk already reserved remains after valid change. Sorting display does not mutate list; no network or durable schedule.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
