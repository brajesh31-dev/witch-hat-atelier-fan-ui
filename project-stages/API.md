# Project Stages: native DOM API

[Source](index.html) · [Runtime](project-stages.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: revert most recent stage change |
| `#reset` | button; no declared attributes | click: restore initial stages |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

Four fixed decorative craft projects have stage indices0,0,1,2. Active card click snapshots full array then increments stage, Finished cards disabled. Render three columns preserving original order within each stage; summary finished count. Undo restores latest snapshot; Restore fixed baseline. No actual work task tracking or production.

Native disabled guard is required; no independent callback validation beyond stage rendering. Undo snapshots stages, not new project creation. Restore baseline has one finished project, not zero. No actual production.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
