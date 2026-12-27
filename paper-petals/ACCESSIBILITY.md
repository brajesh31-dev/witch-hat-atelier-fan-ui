# Accessibility: Paper Petals

Native range and checkbox labels, text count independent colors.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=3, max=12 |
| `#length` | `HTMLInputElement` | type=range, min=30, max=100 |
| `#alternate` | `HTMLInputElement` | type=checkbox |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](paper-petals.css) · [Testing](TESTING.md)
