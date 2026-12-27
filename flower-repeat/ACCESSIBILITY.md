# Accessibility: Flower Repeat

Native labels and numeric text count independent glyph/ink.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rows` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#cols` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#color` | `HTMLSelectElement` |  |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](flower-repeat.css) · [Testing](TESTING.md)
