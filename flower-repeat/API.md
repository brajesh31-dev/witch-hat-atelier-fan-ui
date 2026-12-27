# Flower Repeat: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Rows and columns derive CSS grid and repeated flower symbols alternating by flat index; chosen ink all symbols. Summary rows×columns. No real botany, physical production or exports.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rows` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#cols` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#color` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flowers` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flower-repeat.js)
