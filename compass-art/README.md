# Compass Art

![Existing authorized source illustration](assets/compass-art.webp)

Draw purely decorative concentric circles and radial lines with an adjustable count and rotation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native circle count/radial line count/rotation rebuild purely decorative concentric circles and radial lines. Summary exact counts, rotation affects illustration only. No compass reading, targeting, navigation, real instrument or engineering.

Abstract ornamental SVG circles and rays.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](compass-art.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#circles` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#lines` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#compass` | `SVGSVGElement` | aria-label=Decorative geometry |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-compass-art@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/compass-art-v0.1.0/brajesh31-dev-atelier-compass-art-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
