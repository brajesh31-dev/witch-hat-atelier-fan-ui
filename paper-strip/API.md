# Paper Strip: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native virtual sheet and strip lengths derive floor division and remainder. One span per full strip plus optional leftover, width ratios illustrative. If strip longer than sheet, zero strips and sheet remainder; exact division no leftover span. No real physical cutting/material/engineering instructions.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#length` | `HTMLInputElement` | type=range, min=20, max=100 |
| `#strip` | `HTMLInputElement` | type=range, min=5, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#strips` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](paper-strip.js)
