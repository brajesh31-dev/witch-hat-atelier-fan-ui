# Integrating Star Rosette

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-star-rosette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](star-rosette.css) and deferred [classic script](star-rosette.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16 |
| `#inner` | `HTMLInputElement` | type=range, min=25, max=90 |

Native point count and inner radius rebuild ornamental SVG with twice outer point count vertices and backing circle. Inner radius changes shape not count. Pure decorative geometry, no actual star data, navigation or construction.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
