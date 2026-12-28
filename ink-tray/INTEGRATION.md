# Integrating Ink Tray

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-ink-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](ink-tray.css) and deferred [classic script](ink-tray.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Eight fixed display slots; Add appends selected fictional color name, repeated shades allowed. Remove pops latest only, disabled empty; Add disabled at eight; Clear resets. No real chemistry, ink recipes, purchase or export.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
