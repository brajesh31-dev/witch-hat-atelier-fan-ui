# Accessibility: Window Mosaic

Generated Pane names index only, not current color; no explicit focus restore after redraw. Text painted count and Undo separate.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#window` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](window-mosaic.css) · [Testing](TESTING.md)
