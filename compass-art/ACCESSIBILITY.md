# Accessibility: Compass Art

Labelled sliders and text count; decoration not measurement source.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#circles` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#lines` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

Native keyboard behavior applies; summary separate from status and may not automatically announce. Review focus, textual feedback, 930/390/320 CSS pixels with zoom and reduced motion. These are review requirements, not a certification.

[Markup](index.html) · [Styles](compass-art.css) · [Testing](TESTING.md)
