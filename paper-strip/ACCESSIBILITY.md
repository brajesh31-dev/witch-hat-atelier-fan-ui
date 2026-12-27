# Accessibility: Paper Strip

Native ranges and explicit count/remainder text, no need to infer widths.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#length` | `HTMLInputElement` | type=range, min=20, max=100 |
| `#strip` | `HTMLInputElement` | type=range, min=5, max=30 |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](paper-strip.css) · [Testing](TESTING.md)
