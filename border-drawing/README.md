# Border Drawing

![Existing authorized source illustration](assets/border-drawing.webp)

Design a decorative parchment border with adjustable repeated motif, spacing and ink color.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native repeat count n, motif and ink rebuild decorative rectangular perimeter with n motifs across top/bottom, n−2 on each side; total 4n−4, no duplicated corner positions. Decorative visual only, no physical production/design specification.

Decorative framed motif arrangement.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](border-drawing.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#color` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#border-art` | `SVGSVGElement` | aria-label=Decorative page frame |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-border-drawing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/border-drawing-v0.1.0/brajesh31-dev-atelier-border-drawing-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
