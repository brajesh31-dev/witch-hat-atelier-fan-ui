# Ink Blend: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Native two RGB colors and ratio blend arithmetic channels rounded independently, ratio is second color fraction; summary shows complementary percentages. Calculated HEX readonly field mirrors output, no script clipboard action. No physical ink mixing, chemical recipe or actual export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#first` | `HTMLInputElement` | type=color |
| `#second` | `HTMLInputElement` | type=color |
| `#ratio` | `HTMLInputElement` | type=range, min=0, max=100 |
| `#copy` | `HTMLInputElement` | readonly=None |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#swatch` | `HTMLDivElement` |  |
| `#hex` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](ink-blend.js)
