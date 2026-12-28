# Flower Repeat

![Existing authorized source illustration](assets/flower-repeat.webp)

Generate a decorative repeating flower motif in a grid with adjustable rows, columns and color.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Rows and columns derive CSS grid and repeated flower symbols alternating by flat index; chosen ink all symbols. Summary rows×columns. No real botany, physical production or exports.

Repeated decorative glyph grid.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](flower-repeat.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rows` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#cols` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#color` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flowers` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-flower-repeat@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/flower-repeat-v0.1.0/brajesh31-dev-atelier-flower-repeat-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
