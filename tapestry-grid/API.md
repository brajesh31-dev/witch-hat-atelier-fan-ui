# Tapestry Grid: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Twenty-five boolean decorative cells; click toggles one, computes each row/column total and total stitches. Clear resets, no undo or export. No actual textile, equipment or crafting procedures.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tapestry` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tapestry` | `HTMLDivElement` |  |
| `#counts` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](tapestry-grid.js)
