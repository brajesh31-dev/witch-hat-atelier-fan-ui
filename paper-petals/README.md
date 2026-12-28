# Paper Petals

![Existing authorized source illustration](assets/paper-petals.webp)

Construct a purely decorative fold pattern from adjustable petal count and size.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native petal count/length and alternate checkbox rebuild decorative paths plus center circle, alt color parity only. Summary petal count, not center. No actual botanical identification, paper-folding procedure, equipment or export.

Decorative stylized petals and fixed center.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](paper-petals.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=3, max=12 |
| `#length` | `HTMLInputElement` | type=range, min=30, max=100 |
| `#alternate` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#petals` | `SVGSVGElement` | aria-label=Decorative paper petals |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-paper-petals@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/paper-petals-v0.1.0/brajesh31-dev-atelier-paper-petals-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
