# Integrating Compass Art

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-compass-art@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](compass-art.css) and deferred [classic script](compass-art.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#circles` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#lines` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

Native circle count/radial line count/rotation rebuild purely decorative concentric circles and radial lines. Summary exact counts, rotation affects illustration only. No compass reading, targeting, navigation, real instrument or engineering.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
