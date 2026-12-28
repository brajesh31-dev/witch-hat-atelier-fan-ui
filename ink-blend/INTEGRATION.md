# Integrating Ink Blend

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-ink-blend@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](ink-blend.css) and deferred [classic script](ink-blend.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#first` | `HTMLInputElement` | type=color |
| `#second` | `HTMLInputElement` | type=color |
| `#ratio` | `HTMLInputElement` | type=range, min=0, max=100 |
| `#copy` | `HTMLInputElement` | readonly=None |

Native two RGB colors and ratio blend arithmetic channels rounded independently, ratio is second color fraction; summary shows complementary percentages. Calculated HEX readonly field mirrors output, no script clipboard action. No physical ink mixing, chemical recipe or actual export.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
