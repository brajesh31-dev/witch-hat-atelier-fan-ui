# Design Stamps: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Four fixed named illustrated stamp IDs, initial first plate slot occupied and second stamp selected. Place same slot no-op. Existing selected stamp moves by swapping target occupant back to its old slot; new selected stamp replaces target and displaced stamp no longer placed. Accepted moves and Clear snapshot array; Undo restores slot map only, not selected palette. Held named runtime and CSS fixed WebP. No real people or craft instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](design-stamps.js)
