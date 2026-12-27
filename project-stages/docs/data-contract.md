# Project Stages: actual DOM state and data contract

[Implementation](../project-stages.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: revert most recent stage change |
| `#reset` | button; no declared attributes | click: restore initial stages |

No native select options.

## Declared outputs

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed decorative craft projects have stage indices0,0,1,2. Active card click snapshots full array then increments stage, Finished cards disabled. Render three columns preserving original order within each stage; summary finished count. Undo restores latest snapshot; Restore fixed baseline. No actual work task tracking or production.

## Edge behavior

Native disabled guard is required; no independent callback validation beyond stage rendering. Undo snapshots stages, not new project creation. Restore baseline has one finished project, not zero. No actual production.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
