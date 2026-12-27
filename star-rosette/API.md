# Star Rosette: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native point count and inner radius rebuild ornamental SVG with twice outer point count vertices and backing circle. Inner radius changes shape not count. Pure decorative geometry, no actual star data, navigation or construction.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16 |
| `#inner` | `HTMLInputElement` | type=range, min=25, max=90 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rosette` | `SVGSVGElement` | aria-label=Decorative rosette |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](star-rosette.js)
