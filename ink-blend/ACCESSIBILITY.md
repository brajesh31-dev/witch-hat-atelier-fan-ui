# Accessibility: Ink Blend

Native color inputs and labeled readonly HEX allow reading or manual selection; text hex and percentages supplement visual swatch.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#first` | `HTMLInputElement` | type=color |
| `#second` | `HTMLInputElement` | type=color |
| `#ratio` | `HTMLInputElement` | type=range, min=0, max=100 |
| `#copy` | `HTMLInputElement` | readonly=None |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](ink-blend.css) · [Testing](TESTING.md)
