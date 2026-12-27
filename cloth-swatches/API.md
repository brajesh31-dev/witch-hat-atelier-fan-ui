# Cloth Swatches: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native width, exact color and orientation values build repeating CSS stripe gradient with equal colored/paper bands, text width independent orientation. Not physical cloth production, material chemistry or actual product.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=4, max=28 |
| `#color` | `HTMLSelectElement` |  |
| `#direction` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#cloth` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](cloth-swatches.js)
