# Integrating Border Drawing

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-border-drawing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](border-drawing.css) and deferred [classic script](border-drawing.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motif` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=3, max=10 |
| `#color` | `HTMLSelectElement` |  |

Native repeat count n, motif and ink rebuild decorative rectangular perimeter with n motifs across top/bottom, n−2 on each side; total 4n−4, no duplicated corner positions. Decorative visual only, no physical production/design specification.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
