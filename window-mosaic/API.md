# Window Mosaic: native DOM contract

Existing selectors, native events and observed outputs form source interface, not runtime class or SDK.

Twenty panes start cream. Every click snapshots array and writes selected ink; Mirror reflects horizontally within row, center column writes same pane only. Toggle applies future strokes, does not transform existing. Clear snapshots then empties, Undo restores previous incl Clear. No real glasswork or manufacture.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#window` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#window` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can recreate children; re-query after action. Property assignment alone does not dispatch a native handler. Keep compatible unique IDs in isolated documents.

[Exact contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](window-mosaic.js)
