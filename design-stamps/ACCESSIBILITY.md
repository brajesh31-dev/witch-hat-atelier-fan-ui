# Accessibility: Design Stamps

Generated palette buttons expose aria-pressed and selection/placement restores focus; positional fixture avoids fixed names.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLDivElement` |  |
| `#page` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](design-stamps.css) · [Testing](TESTING.md)
