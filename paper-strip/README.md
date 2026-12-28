# Paper Strip

![Existing authorized source illustration](assets/paper-strip.webp)

Calculate decorative paper-strip lengths, total used and leftover from a virtual sheet length.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native virtual sheet and strip lengths derive floor division and remainder. One span per full strip plus optional leftover, width ratios illustrative. If strip longer than sheet, zero strips and sheet remainder; exact division no leftover span. No real physical cutting/material/engineering instructions.

Decorative segmented paper strip and text remainder.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](paper-strip.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores state.

## Native selectors and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#length` | `HTMLInputElement` | type=range, min=20, max=100 |
| `#strip` | `HTMLInputElement` | type=range, min=5, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#strips` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-paper-strip@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional ornamental paper/ink models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/witch-hat-atelier-fan-ui/releases/download/paper-strip-v0.1.0/brajesh31-dev-atelier-paper-strip-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
