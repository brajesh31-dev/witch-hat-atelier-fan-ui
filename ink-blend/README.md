# Ink Blend

![Existing authorized source illustration](assets/ink-blend.webp)

Blend two digital color values and inspect the calculated readonly hexadecimal field.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native two RGB colors and ratio blend arithmetic channels rounded independently, ratio is second color fraction; summary shows complementary percentages. Calculated HEX readonly field mirrors output, no script clipboard action. No physical ink mixing, chemical recipe or actual export.

Decorative digital color swatch and two text outputs.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](ink-blend.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#first` | `HTMLInputElement` | type=color |
| `#second` | `HTMLInputElement` | type=color |
| `#ratio` | `HTMLInputElement` | type=range, min=0, max=100 |
| `#copy` | `HTMLInputElement` | readonly=None |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#swatch` | `HTMLDivElement` |  |
| `#hex` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-ink-blend@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/ink-blend-v0.1.0/brajesh31-dev-atelier-ink-blend-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
