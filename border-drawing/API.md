# Border Drawing: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native repeat count n, motif and ink rebuild decorative rectangular perimeter with n motifs across top/bottom, n−2 on each side; total 4n−4, no duplicated corner positions. Decorative visual only, no physical production/design specification.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#color` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#border-art` | `SVGSVGElement` | aria-label=Decorative page frame |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](border-drawing.js)
