# Integrating Window Mosaic

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/atelier-window-mosaic@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](window-mosaic.css) and deferred [classic script](window-mosaic.js) once after nodes exist. Use independent document/iframe rather than duplicate IDs; no import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#window` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Twenty panes start cream. Every click snapshots array and writes selected ink; Mirror reflects horizontally within row, center column writes same pane only. Toggle applies future strokes, does not transform existing. Clear snapshots then empties, Undo restores previous incl Clear. No real glasswork or manufacture.

Host persistence or actual services outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
