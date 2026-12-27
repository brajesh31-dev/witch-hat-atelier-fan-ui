# Ink Tray: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Eight fixed display slots; Add appends selected fictional color name, repeated shades allowed. Remove pops latest only, disabled empty; Add disabled at eight; Clear resets. No real chemistry, ink recipes, purchase or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](ink-tray.js)
