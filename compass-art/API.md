# Compass Art: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native circle count/radial line count/rotation rebuild purely decorative concentric circles and radial lines. Summary exact counts, rotation affects illustration only. No compass reading, targeting, navigation, real instrument or engineering.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#circles` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#lines` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#compass` | `SVGSVGElement` | aria-label=Decorative geometry |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](compass-art.js)
