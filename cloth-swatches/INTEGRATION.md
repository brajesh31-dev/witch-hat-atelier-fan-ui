# Integrating Cloth Swatches

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-cloth-swatches@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](cloth-swatches.css) and deferred [classic script](cloth-swatches.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=4, max=28 |
| `#color` | `HTMLSelectElement` |  |
| `#direction` | `HTMLSelectElement` |  |

Native width, exact color and orientation values build repeating CSS stripe gradient with equal colored/paper bands, text width independent orientation. Not physical cloth production, material chemistry or actual product.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
